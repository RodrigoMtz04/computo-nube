const express = require('express');
const cors = require('cors');
const multer = require('multer');
require('dotenv').config();
const mysql = require('mysql2/promise');
const AWS = require('aws-sdk');

const app = express();
const upload = multer({ storage: multer.memoryStorage() });

// Configuración CORS y Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Configuración de AWS
AWS.config.update({
  accessKeyId: process.env.AWS_ACCESS_KEY_ID,
  secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
  region: process.env.AWS_REGION
});

const s3 = new AWS.S3();

// Pool de conexión MySQL (sin base de datos especificada inicialmente)
const poolInitial = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  port: process.env.DB_PORT,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

let pool; // Se asignará después de crear la BD

// Inicializar base de datos
async function initDatabase() {
  try {
    // Primero, conectarse sin BD especificada para crear la BD
    const connection = await poolInitial.getConnection();

    // Crear la base de datos si no existe
    const dbName = process.env.DB_NAME;
    await connection.execute(`CREATE DATABASE IF NOT EXISTS ${dbName}`);
    console.log(`✅ Base de datos '${dbName}' creada o ya existía`);

    connection.release();

    // Ahora crear el pool con la BD especificada
    pool = mysql.createPool({
      host: process.env.DB_HOST,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
      port: process.env.DB_PORT,
      waitForConnections: true,
      connectionLimit: 10,
      queueLimit: 0
    });

    // Conectarse a la BD y crear tabla
    const conn = await pool.getConnection();

    // Crear tabla de productos si no existe
    await conn.execute(`
      CREATE TABLE IF NOT EXISTS productos (
        id INT AUTO_INCREMENT PRIMARY KEY,
        nombre VARCHAR(255) NOT NULL,
        descripcion TEXT,
        imagen_url VARCHAR(255),
        precio DECIMAL(10, 2),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      )
    `);

    conn.release();
    console.log('✅ Base de datos inicializada correctamente');
  } catch (error) {
    console.error('❌ Error al inicializar la base de datos:', error.message);
    process.exit(1);
  }
}

// Rutas API

// Obtener todos los productos
app.get('/api/productos', async (req, res) => {
  try {
    const connection = await pool.getConnection();
    const [rows] = await connection.execute('SELECT * FROM productos ORDER BY created_at DESC');
    connection.release();
    res.json(rows);
  } catch (error) {
    console.error('Error al obtener productos:', error);
    res.status(500).json({ error: 'Error al obtener productos' });
  }
});

// Obtener un producto por ID
app.get('/api/productos/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const connection = await pool.getConnection();
    const [rows] = await connection.execute('SELECT * FROM productos WHERE id = ?', [id]);
    connection.release();

    if (rows.length === 0) {
      return res.status(404).json({ error: 'Producto no encontrado' });
    }

    res.json(rows[0]);
  } catch (error) {
    console.error('Error al obtener producto:', error);
    res.status(500).json({ error: 'Error al obtener producto' });
  }
});

// Crear producto
app.post('/api/productos', upload.single('imagen'), async (req, res) => {
  try {
    const { nombre, descripcion, precio } = req.body;
    let imagen_url = null;

    console.log('📝 Creando producto:', { nombre, descripcion, precio, tieneImagen: !!req.file });

    // Si hay imagen, subirla a S3
    if (req.file) {
      try {
        const fileName = `productos/${Date.now()}-${req.file.originalname}`;
        const params = {
          Bucket: process.env.AWS_S3_BUCKET,
          Key: fileName,
          Body: req.file.buffer,
          ContentType: req.file.mimetype,
          ACL: 'public-read'
        };

        console.log('📤 Subiendo imagen a S3:', fileName);
        await s3.putObject(params).promise();
        imagen_url = `https://${process.env.AWS_S3_BUCKET}.s3.${process.env.AWS_REGION}.amazonaws.com/${fileName}`;
        console.log('✅ Imagen subida:', imagen_url);
      } catch (s3Error) {
        console.error('❌ Error al subir a S3:', s3Error.message);
        return res.status(500).json({ error: `Error al subir imagen: ${s3Error.message}` });
      }
    }

    const connection = await pool.getConnection();
    const [result] = await connection.execute(
      'INSERT INTO productos (nombre, descripcion, precio, imagen_url) VALUES (?, ?, ?, ?)',
      [nombre, descripcion, precio, imagen_url]
    );
    connection.release();

    console.log('✅ Producto creado con ID:', result.insertId);

    res.status(201).json({
      id: result.insertId,
      nombre,
      descripcion,
      precio,
      imagen_url
    });
  } catch (error) {
    console.error('❌ Error al crear producto:', error.message);
    res.status(500).json({ error: `Error al crear producto: ${error.message}` });
  }
});

// Actualizar producto
app.put('/api/productos/:id', upload.single('imagen'), async (req, res) => {
  try {
    const { id } = req.params;
    const { nombre, descripcion, precio } = req.body;
    let imagen_url = null;

    // Si hay nueva imagen, subirla a S3
    if (req.file) {
      const fileName = `productos/${Date.now()}-${req.file.originalname}`;
      const params = {
        Bucket: process.env.AWS_S3_BUCKET,
        Key: fileName,
        Body: req.file.buffer,
        ContentType: req.file.mimetype,
        ACL: 'public-read'
      };

      await s3.putObject(params).promise();
      imagen_url = `https://${process.env.AWS_S3_BUCKET}.s3.${process.env.AWS_REGION}.amazonaws.com/${fileName}`;
    }

    const connection = await pool.getConnection();

    if (imagen_url) {
      await connection.execute(
        'UPDATE productos SET nombre = ?, descripcion = ?, precio = ?, imagen_url = ? WHERE id = ?',
        [nombre, descripcion, precio, imagen_url, id]
      );
    } else {
      await connection.execute(
        'UPDATE productos SET nombre = ?, descripcion = ?, precio = ? WHERE id = ?',
        [nombre, descripcion, precio, id]
      );
    }

    connection.release();

    res.json({ message: 'Producto actualizado correctamente' });
  } catch (error) {
    console.error('Error al actualizar producto:', error);
    res.status(500).json({ error: 'Error al actualizar producto' });
  }
});

// Eliminar producto
app.delete('/api/productos/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const connection = await pool.getConnection();
    await connection.execute('DELETE FROM productos WHERE id = ?', [id]);
    connection.release();

    res.json({ message: 'Producto eliminado correctamente' });
  } catch (error) {
    console.error('Error al eliminar producto:', error);
    res.status(500).json({ error: 'Error al eliminar producto' });
  }
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Servidor funcionando correctamente' });
});

// Iniciar servidor
const PORT = process.env.PORT || 3000;

async function startServer() {
  await initDatabase();
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Servidor ejecutándose en http://0.0.0.0:${PORT}`);
    console.log(`Acceso local: http://localhost:${PORT}`);
    console.log(`Acceso remoto: http://3.14.150.191:${PORT}`);
  });
}

startServer().catch(error => {
  console.error('Error al iniciar servidor:', error);
  process.exit(1);
});

