# Guía Completa: Configuración de AWS para la Aplicación Web

## Índice
1. [Crear Base de Datos RDS MySQL](#crear-rds-mysql)
2. [Crear Bucket S3](#crear-bucket-s3)
3. [Configurar Credenciales IAM](#configurar-iam)
4. [Conectar la Aplicación](#conectar-aplicación)

---

## 1. Crear RDS MySQL

### Paso 1: Acceder a RDS Dashboard
1. Ir a [AWS Console](https://console.aws.amazon.com)
2. Buscar "RDS" y seleccionar el servicio
3. Click en "Create database"

### Paso 2: Configuración Básica
1. **Engine:** Seleccionar "MySQL"
2. **Version:** MySQL 8.0.28 (o la más reciente)
3. **DB instance class:** db.t3.micro (gratis en tier free)
4. **Storage:** 20 GB (gratis en tier free)

### Paso 3: Configuración de Credenciales
```
Master username: admin
Master password: [Crear contraseña fuerte]
Confirm password: [Repetir contraseña]
```
⚠️ **GUARDAR ESTA CONTRASEÑA - LA NECESITARÁS LUEGO**

### Paso 4: Configuración de Red
1. **Virtual Private Cloud (VPC):** Seleccionar default
2. **Subnet group:** default
3. **Publicly accessible:** YES (para pruebas)
4. **Security group:** 
   - Crear nuevo o usar existente
   - **Inbound rules:** 
     - Type: MySQL/Aurora
     - Port: 3306
     - Source: 0.0.0.0/0 (SOLO PARA DESARROLLO)

### Paso 5: Configuración Adicional
1. **Database name:** webappdb
2. **Backup retention:** 0 days (para desarrollo)
3. **Encryption:** Desactivado (para desarrollo)

### Paso 6: Crear Base de Datos
- Click en "Create database"
- Esperar 5-15 minutos a que se cree

### Obtener el Endpoint
Una vez creado:
1. Ir a "Databases" en RDS
2. Seleccionar la base de datos
3. Copiar el **Endpoint** (algo como: `mydb.xxxxx.us-east-1.rds.amazonaws.com`)

---

## 2. Crear Bucket S3

### Paso 1: Acceder a S3
1. Ir a [AWS Console](https://console.aws.amazon.com)
2. Buscar "S3" y seleccionar el servicio
3. Click en "Create bucket"

### Paso 2: Configuración Básica
```
Bucket name: mi-app-bucket-[números-aleatorios]
Region: us-east-1 (o tu región preferida)
```
⚠️ **El nombre debe ser único globalmente**

### Paso 3: Configuración de Acceso
1. **Block Public Access:** DESACTIVAR todos los checkboxes
   - [ ] Block all public access
   - [ ] Block public ACLs
   - [ ] Ignore ACLs
   - [ ] Block public bucket policies
   - [ ] Restrict public bucket policies

2. Reconocer que esto hace el bucket público: ✅ Confirmar

### Paso 4: Crear Bucket
- Click en "Create bucket"

### Paso 5: Configurar Política Pública
1. Seleccionar el bucket creado
2. Ir a la pestaña "Permissions"
3. Scroll a "Bucket policy"
4. Click en "Edit"
5. Pegar la siguiente política (reemplazar `tu-bucket-name`):

```json
{
    "Version": "2012-10-17",
    "Statement": [
        {
            "Sid": "PublicReadGetObject",
            "Effect": "Allow",
            "Principal": "*",
            "Action": "s3:GetObject",
            "Resource": "arn:aws:s3:::tu-bucket-name/*"
        },
        {
            "Sid": "PublicListBucket",
            "Effect": "Allow",
            "Principal": "*",
            "Action": "s3:ListBucket",
            "Resource": "arn:aws:s3:::tu-bucket-name"
        }
    ]
}
```

6. Click en "Save changes"

---

## 3. Configurar Credenciales IAM

### Paso 1: Crear Usuario IAM
1. Ir a [IAM Console](https://console.aws.amazon.com/iam)
2. Click en "Users" → "Create user"
3. **User name:** webapp-user

### Paso 2: Configurar Permisos
1. Click en "Next: Permissions"
2. Seleccionar "Attach policies directly"
3. Buscar y seleccionar:
   - `AmazonRDSFullAccess`
   - `AmazonS3FullAccess`
4. Click en "Next: Review"
5. Click en "Create user"

### Paso 3: Crear Access Keys
1. Seleccionar el usuario creado
2. Ir a "Security credentials"
3. Scroll a "Access keys"
4. Click en "Create access key"
5. Seleccionar: "Application running outside AWS"
6. Click en "Next"
7. **GUARDAR:**
   - Access Key ID
   - Secret Access Key

⚠️ **ESTA ES LA ÚNICA VEZ QUE VERÁS ESTAS CREDENCIALES**

---

## 4. Conectar la Aplicación

### Paso 1: Configurar Archivo `.env`

Crear un archivo `.env` en la raíz del proyecto con:

```env
# Base de datos MySQL en AWS RDS
DB_HOST=mydb.xxxxx.us-east-1.rds.amazonaws.com
DB_USER=admin
DB_PASSWORD=tu-contraseña-rds
DB_NAME=webappdb
DB_PORT=3306

# AWS Credenciales
AWS_ACCESS_KEY_ID=AKIAIOSFODNN7EXAMPLE
AWS_SECRET_ACCESS_KEY=wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY
AWS_REGION=us-east-1

# S3 Bucket
AWS_S3_BUCKET=mi-app-bucket-xxxxx

# Puerto del servidor
PORT=3000
```

### Paso 2: Instalar Dependencias
```bash
npm install
```

### Paso 3: Ejecutar la Aplicación
```bash
npm run dev
```

La aplicación estará disponible en: `http://localhost:3000`

---

## Pruebas

### Test de Conexión a RDS
Desde terminal:
```bash
mysql -h mydb.xxxxx.us-east-1.rds.amazonaws.com -u admin -p -D webappdb
```

Luego ejecutar:
```sql
SHOW TABLES;
SELECT * FROM productos;
```

### Test de S3
1. Abrir la aplicación web
2. Crear un producto con imagen
3. Verificar en AWS S3 que aparece el archivo

---

## Seguridad (Importante para Producción)

### ⚠️ NUNCA:
- ❌ Subir `.env` a Git
- ❌ Compartir Access Keys
- ❌ Dejar puertos abiertos a `0.0.0.0/0` en producción
- ❌ Usar credenciales root en aplicación

### ✅ SIEMPRE:
- ✅ Usar `.env` y `.gitignore`
- ✅ Rotar Access Keys cada 3-6 meses
- ✅ Usar VPN/Security Groups en producción
- ✅ Activar CloudTrail para auditoría
- ✅ Usar SSL/TLS en conexiones

---

## Costos Estimados (AWS Free Tier)

| Servicio | Gratis por | Nota |
|----------|-----------|------|
| RDS MySQL | 750 horas/mes | db.t3.micro |
| S3 | 5 GB almacenamiento | + transferencia |
| EC2 | 750 horas/mes | t3.micro |

**Costo total durante Free Tier: $0 (si no excedes límites)**

---

## Troubleshooting

### Error: "getaddrinfo ENOTFOUND mydb.xxxxx.rds.amazonaws.com"
**Causa:** Endpoint incorrecto o RDS no está creado
**Solución:** Verificar endpoint en AWS Console

### Error: "Access denied for user 'admin'@'192.168.1.1'"
**Causa:** Contraseña incorrecta o usuario no existe
**Solución:** Verificar credenciales en `.env`

### Error: "NoSuchBucket"
**Causa:** Nombre del bucket incorrecto
**Solución:** Verificar nombre exacto en AWS S3 Console

### Las imágenes se ven como "🔒 Acceso Denegado"
**Causa:** Bucket no tiene política pública
**Solución:** Aplicar la política JSON del Paso 5 (Crear Bucket)

---

## Próximos Pasos

1. **Desplegar en EC2/Elastic Beanstalk**
2. **Configurar CloudFront para caché**
3. **Añadir autenticación de usuarios**
4. **Implementar paginación en productos**
5. **Agregar búsqueda y filtros**
6. **Configurar backups automáticos en RDS**

¡Tu aplicación está lista para usar AWS! 🚀

