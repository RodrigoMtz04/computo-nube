# AWS Web App

Aplicación web simple que integra **AWS RDS MySQL** para la base de datos y **AWS S3** para almacenamiento de imágenes.

## Características

✅ Crear, listar y eliminar productos  
✅ Subir imágenes a AWS S3  
✅ Base de datos MySQL en AWS RDS  
✅ Interfaz web moderna y responsiva  
✅ API REST con Node.js/Express  

## Requisitos Previos

- Node.js v14 o superior
- npm o yarn
- Cuenta de AWS con:
  - **RDS MySQL** configurado
  - **S3 Bucket** creado
  - **Credenciales IAM** con permisos para RDS y S3

## Instalación

1. **Clonar o descargar el proyecto**

2. **Instalar dependencias**
```bash
npm install
```

3. **Configurar variables de entorno**
   - Copiar `.env.example` a `.env`
   - Editar `.env` con tus datos de AWS y RDS:

```env
# Base de datos MySQL en AWS RDS
DB_HOST=your-rds-endpoint.us-east-1.rds.amazonaws.com
DB_USER=admin
DB_PASSWORD=your_password_here
DB_NAME=webappdb
DB_PORT=3306

# AWS Credenciales
AWS_ACCESS_KEY_ID=your_access_key
AWS_SECRET_ACCESS_KEY=your_secret_key
AWS_REGION=us-east-1

# S3 Bucket
AWS_S3_BUCKET=your-bucket-name

# Puerto del servidor
PORT=3000
```

## Configuración AWS

### 1. RDS MySQL

1. Crear instancia RDS MySQL desde AWS Console
2. Anotar el **endpoint** (dominio)
3. Crear usuario y contraseña
4. Crear base de datos `webappdb`
5. Configurar Security Group para permitir conexiones (puerto 3306)

### 2. S3 Bucket

1. Crear un bucket S3 con un nombre único
2. Configurar permisos públicos:
   - Desactivar "Block Public Access"
   - Permitir acceso público en la política del bucket

3. Crear política de bucket (ejemplo):
```json
{
    "Version": "2012-10-17",
    "Statement": [
        {
            "Sid": "PublicReadGetObject",
            "Effect": "Allow",
            "Principal": "*",
            "Action": "s3:GetObject",
            "Resource": "arn:aws:s3:::your-bucket-name/*"
        }
    ]
}
```

### 3. Credenciales IAM

Crear usuario IAM con políticas para:
- `AmazonRDSFullAccess` (o acceso específico a RDS)
- `AmazonS3FullAccess` (o acceso específico al bucket)

## Uso

### Desarrollo

```bash
npm run dev
```

Ejecuta el servidor con **nodemon** (recarga automática).

### Producción

```bash
npm start
```

## API Endpoints

### GET `/api/productos`
Obtener todos los productos

**Respuesta:**
```json
[
  {
    "id": 1,
    "nombre": "Laptop",
    "descripcion": "Laptop de alta gama",
    "precio": "1200.00",
    "imagen_url": "https://bucket.s3.amazonaws.com/...",
    "created_at": "2024-01-01T10:00:00Z"
  }
]
```

### GET `/api/productos/:id`
Obtener un producto específico

### POST `/api/productos`
Crear nuevo producto

**Body (multipart/form-data):**
- `nombre` (string, requerido)
- `descripcion` (string, opcional)
- `precio` (number, requerido)
- `imagen` (file, opcional)

### PUT `/api/productos/:id`
Actualizar producto (con opción de nueva imagen)

### DELETE `/api/productos/:id`
Eliminar producto

### GET `/api/health`
Verificar estado del servidor

## Estructura de Carpetas

```
computo-nube1/
├── server.js           # Servidor Express principal
├── package.json        # Dependencias
├── .env               # Variables de entorno (no subir a git)
├── .env.example       # Ejemplo de variables
└── public/
    ├── index.html     # Página principal
    ├── app.js         # JavaScript del cliente
    └── styles.css     # Estilos CSS
```

## Tecnologías Usadas

- **Backend:** Node.js, Express.js
- **Base de datos:** MySQL (AWS RDS)
- **Almacenamiento:** AWS S3
- **Frontend:** HTML5, CSS3, JavaScript vanilla
- **Librerías:**
  - `aws-sdk` - Cliente de AWS
  - `mysql2` - Driver MySQL con promises
  - `multer` - Manejo de uploads
  - `dotenv` - Variables de entorno
  - `cors` - Cross-Origin Resource Sharing
  - `express` - Framework web

## Solución de Problemas

### Error: "Access denied for user"
- Verificar credenciales RDS en `.env`
- Confirmar que el usuario tiene permisos

### Error: "NoSuchBucket"
- Verificar que el nombre del bucket en `.env` es correcto
- Verificar que el bucket existe en la región correcta

### Error: "ECONNREFUSED"
- Verificar que el endpoint RDS en `.env` es correcto
- Confirmar que el Security Group del RDS permite conexiones

### Las imágenes no suben a S3
- Verificar credenciales AWS en `.env`
- Confirmar que el usuario IAM tiene permisos S3
- Verificar que el bucket tiene política de acceso público

## Despliegue

Para desplegar en producción:

1. **AWS EC2 / Lightsail:**
   - Crear instancia Linux
   - Instalar Node.js
   - Clonar proyecto y configurar `.env`
   - Usar PM2 para mantener servidor activo

2. **AWS Elastic Beanstalk:**
   - Crear aplicación Beanstalk
   - Desplegar directamente desde Git

3. **Docker:**
   - Crear `Dockerfile` personalizado
   - Usar ECR y ECS para orquestación

## Licencia

MIT

## Autor

Proyecto creado como ejemplo de integración con AWS.

