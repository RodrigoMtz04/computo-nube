# 🚀 Proyecto AWS Web App - Guía Rápida de Inicio

## 📋 Resumen del Proyecto

Has creado una **aplicación web moderna** que integra:
- ✅ **Backend Node.js/Express** - API REST
- ✅ **Base de datos AWS RDS MySQL** - Para almacenar productos
- ✅ **Almacenamiento AWS S3** - Para imágenes de productos
- ✅ **Frontend HTML/CSS/JS** - Interfaz moderna y responsiva

---

## 🏗️ Estructura del Proyecto

```
computo-nube1/
├── server.js              ← Backend (Express)
├── package.json           ← Dependencias del proyecto
├── Dockerfile             ← Para containerizar la app
├── docker-compose.yml     ← Para ejecutar con Docker
├── .env.example           ← Plantilla de variables de entorno
├── verify-aws.sh          ← Script para verificar configuración
├── public/                ← Archivos del frontend
│   ├── index.html         ← Página principal
│   ├── app.js             ← JavaScript del cliente
│   └── styles.css         ← Estilos CSS
├── README.md              ← Documentación principal
├── API_DOCS.md            ← Documentación detallada de la API
└── AWS_SETUP.md           ← Guía paso a paso de AWS
```

---

## ⚡ Inicio Rápido

### 1️⃣ Configurar Variables de Entorno

```bash
# Copiar el archivo de ejemplo
cp .env.example .env

# Editar .env con tus credenciales de AWS
nano .env
```

Llenar con:
```
DB_HOST=tu-rds-endpoint.rds.amazonaws.com
DB_USER=admin
DB_PASSWORD=tu-contraseña
DB_NAME=webappdb
AWS_ACCESS_KEY_ID=tu-key
AWS_SECRET_ACCESS_KEY=tu-secret
AWS_S3_BUCKET=tu-bucket-name
```

### 2️⃣ Instalar Dependencias

```bash
npm install
```

### 3️⃣ Ejecutar en Desarrollo

```bash
npm run dev
```

Accede a: **http://localhost:3000**

### 4️⃣ Ejecutar en Producción

```bash
npm start
```

---

## 🔧 Características Principales

### ✨ API REST Completa

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/api/productos` | Obtener todos los productos |
| GET | `/api/productos/:id` | Obtener un producto |
| POST | `/api/productos` | Crear producto (con imagen S3) |
| PUT | `/api/productos/:id` | Actualizar producto |
| DELETE | `/api/productos/:id` | Eliminar producto |
| GET | `/api/health` | Verificar servidor |

### 🎨 Frontend Moderno

- Interfaz responsiva (funciona en móvil y desktop)
- Formulario para crear productos
- Vista en grid de productos
- Carga de imágenes directamente a S3
- Diseño gradiente moderno

### 🗄️ Base de Datos RDS

- Tabla `productos` con campos:
  - `id` - ID único
  - `nombre` - Nombre del producto
  - `descripcion` - Descripción
  - `precio` - Precio
  - `imagen_url` - URL de imagen en S3
  - `created_at` - Fecha de creación
  - `updated_at` - Fecha de actualización

### 📦 Almacenamiento S3

- Las imágenes se suben a S3 automáticamente
- URLs públicas generadas automáticamente
- Organización en carpeta `/productos`

---

## 🛠️ Configuración AWS Paso a Paso

### Para RDS MySQL:

1. Ir a AWS RDS Console
2. Crear Base de Datos > MySQL
3. Instancia: `db.t3.micro` (Free Tier)
4. Anotar el **endpoint**
5. Crear usuario y contraseña
6. Security Group: Permitir puerto 3306

### Para S3:

1. Ir a AWS S3 Console
2. Crear Bucket
3. Desactivar "Block Public Access"
4. Aplicar Política de Acceso Público
5. Anotar el **nombre del bucket**

### Para IAM:

1. Crear Usuario IAM
2. Adjuntar políticas:
   - `AmazonRDSFullAccess`
   - `AmazonS3FullAccess`
3. Crear Access Keys
4. Anotar **Key ID** y **Secret Key**

Ver detalles completos en: **AWS_SETUP.md**

---

## 📚 Documentación Adicional

- **README.md** - Guía completa del proyecto
- **AWS_SETUP.md** - Configuración detallada de AWS (IMPORTANTE)
- **API_DOCS.md** - Documentación de endpoints con ejemplos

---

## 🚀 Despliegue

### Con Docker:

```bash
docker-compose up --build
```

### En AWS EC2:

```bash
ssh ec2-user@tu-instancia
git clone <tu-repo>
cd computo-nube1
npm install
npm start
```

### En Elastic Beanstalk:

```bash
eb init
eb create
eb deploy
```

---

## ⚠️ Consideraciones de Seguridad

1. **NUNCA** subas `.env` a Git
2. Usa contraseñas fuertes en RDS
3. Rotifica credenciales AWS cada 3-6 meses
4. En producción: usa HTTPS
5. Implementa autenticación (JWT)

---

## 🐛 Troubleshooting

### Error: "Cannot find module 'express'"
```bash
npm install
```

### Error: "Connection refused" a RDS
- Verificar endpoint en `.env`
- Verificar Security Group del RDS
- Verificar credenciales

### Error: "NoSuchBucket" en S3
- Verificar nombre exacto del bucket
- Verificar región correcta
- Verificar permisos IAM

---

## 📊 Costos Estimados

Durante **AWS Free Tier** (12 meses):
- ✅ RDS MySQL: 750 horas/mes (GRATIS)
- ✅ S3: 5 GB almacenamiento (GRATIS)
- ✅ EC2: 750 horas/mes (GRATIS para t3.micro)
- **Total: $0 USD**

---

## 🎓 Próximos Pasos

1. ✅ Configurar AWS (seguir AWS_SETUP.md)
2. ✅ Ejecutar localmente
3. ✅ Probar la API
4. ⬜ Agregar autenticación de usuarios
5. ⬜ Implementar búsqueda y filtros
6. ⬜ Desplegar a producción
7. ⬜ Configurar dominio personalizado

---

## 📞 Ayuda

- **Documentación Node.js:** https://nodejs.org/docs/
- **AWS RDS Docs:** https://docs.aws.amazon.com/rds/
- **AWS S3 Docs:** https://docs.aws.amazon.com/s3/
- **Express.js:** https://expressjs.com/

---

## 📄 Licencia

MIT - Libre para usar y modificar

---

**¡Tu aplicación está lista para conectarse a AWS!** 🎉

Sigue los pasos en **AWS_SETUP.md** para configurar los servicios.

