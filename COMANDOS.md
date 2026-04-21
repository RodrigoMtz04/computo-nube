# 🔧 Referencia Rápida de Comandos

## Comandos Principales

### Instalación
```bash
# Instalar dependencias
npm install

# Instalar una dependencia específica
npm install nombre-paquete

# Actualizar dependencias
npm update
```

### Desarrollo
```bash
# Ejecutar en modo desarrollo (con auto-recarga)
npm run dev

# Ejecutar en modo producción
npm start

# Instalar nodemon para desarrollo
npm install -D nodemon
```

### Testing
```bash
# Probar endpoints (requiere curl y jq)
bash test-api.sh

# Verificar configuración de AWS
bash verify-aws.sh
```

### Docker
```bash
# Construir y ejecutar con Docker Compose
docker-compose up --build

# Ejecutar en background
docker-compose up -d

# Ver logs
docker-compose logs -f

# Detener servicios
docker-compose down

# Construir imagen manualmente
docker build -t aws-app .

# Ejecutar imagen
docker run -p 3000:3000 --env-file .env aws-app
```

### Git
```bash
# Ver estado
git status

# Agregar cambios
git add .

# Crear commit
git commit -m "Mensaje del commit"

# Push a repositorio
git push origin main

# Ver historial
git log
```

---

## Variables de Entorno

### Template .env
```bash
DB_HOST=mydb.xxxxx.us-east-1.rds.amazonaws.com
DB_USER=admin
DB_PASSWORD=password123
DB_NAME=webappdb
DB_PORT=3306

AWS_ACCESS_KEY_ID=AKIA...
AWS_SECRET_ACCESS_KEY=xxx...
AWS_REGION=us-east-1

AWS_S3_BUCKET=my-bucket-name

PORT=3000
```

### Cargar variables
```bash
# En Linux/Mac
source .env

# En Windows PowerShell
Get-Content .env | ForEach-Object { if ($_ -match '^([^=]+)=(.*)$') { [System.Environment]::SetEnvironmentVariable($matches[1], $matches[2]) } }
```

---

## Comandos cURL (API Testing)

### Health Check
```bash
curl http://localhost:3000/api/health
```

### Obtener Productos
```bash
curl http://localhost:3000/api/productos
```

### Obtener Producto por ID
```bash
curl http://localhost:3000/api/productos/1
```

### Crear Producto (sin imagen)
```bash
curl -X POST http://localhost:3000/api/productos \
  -H "Content-Type: application/x-www-form-urlencoded" \
  -d "nombre=Monitor&descripcion=Monitor 4K&precio=350.50"
```

### Crear Producto (con imagen)
```bash
curl -X POST http://localhost:3000/api/productos \
  -F "nombre=Laptop" \
  -F "descripcion=Laptop Gaming" \
  -F "precio=1200" \
  -F "imagen=@/path/to/image.jpg"
```

### Actualizar Producto
```bash
curl -X PUT http://localhost:3000/api/productos/1 \
  -H "Content-Type: application/x-www-form-urlencoded" \
  -d "nombre=Monitor 4K&precio=400"
```

### Eliminar Producto
```bash
curl -X DELETE http://localhost:3000/api/productos/1
```

---

## Comandos AWS CLI

### Configurar AWS CLI
```bash
aws configure
```

### RDS
```bash
# Listar instancias RDS
aws rds describe-db-instances

# Ver detalles de una instancia
aws rds describe-db-instances --db-instance-identifier mydb

# Crear snapshot
aws rds create-db-snapshot --db-instance-identifier mydb --db-snapshot-identifier mydb-backup
```

### S3
```bash
# Listar buckets
aws s3 ls

# Listar contenido de bucket
aws s3 ls s3://my-bucket/

# Subir archivo
aws s3 cp file.txt s3://my-bucket/

# Descargar archivo
aws s3 cp s3://my-bucket/file.txt .

# Sincronizar carpeta
aws s3 sync ./local/ s3://my-bucket/
```

### IAM
```bash
# Listar usuarios
aws iam list-users

# Ver credenciales de acceso
aws iam list-access-keys --user-name myuser

# Crear access key
aws iam create-access-key --user-name myuser
```

---

## Comandos MySQL

### Conectar a RDS
```bash
mysql -h mydb.xxxxx.us-east-1.rds.amazonaws.com \
       -u admin \
       -p \
       -D webappdb
```

### Queries útiles
```sql
-- Ver tablas
SHOW TABLES;

-- Ver estructura de tabla
DESCRIBE productos;

-- Ver todos los productos
SELECT * FROM productos;

-- Contar productos
SELECT COUNT(*) FROM productos;

-- Ver producto específico
SELECT * FROM productos WHERE id = 1;

-- Ver productos ordenados
SELECT * FROM productos ORDER BY created_at DESC;

-- Eliminar todos los productos
TRUNCATE TABLE productos;

-- Salir
EXIT;
```

---

## Comandos Node.js

### Ejecutar archivo JavaScript
```bash
node archivo.js

# Con argumentos
node archivo.js arg1 arg2

# Con debugging
node --inspect archivo.js
```

### REPL (Consola interactiva)
```bash
node

# Dentro de REPL
> 2 + 2
4
> process.env.PORT
'3000'
> .exit
```

### NPM Globals
```bash
# Ver paquetes globales
npm list -g

# Instalar globalmente
npm install -g paquete

# Desinstalar globalmente
npm uninstall -g paquete
```

---

## Comandos de Sistema

### Linux/Mac
```bash
# Ver procesos escuchando puerto
lsof -i :3000

# Matar proceso en puerto
kill -9 $(lsof -t -i :3000)

# Ver logs en tiempo real
tail -f archivo.log

# Buscar en archivo
grep "error" archivo.log

# Ver archivos ocultos
ls -la

# Cambiar permisos
chmod +x script.sh

# Ejecutar script
./script.sh
```

### Windows PowerShell
```powershell
# Ver procesos en puerto
netstat -ano | findstr :3000

# Matar proceso
taskkill /PID pid-number /F

# Ver archivo
Get-Content archivo.log

# Buscar en archivo
Select-String "error" archivo.log

# Ejecutar script
.\script.ps1
```

---

## Debugging

### Con console.log
```javascript
console.log('Variable:', variable);
console.error('Error:', error);
console.table(arrayDatos);
```

### Con debugger de Node.js
```bash
node --inspect server.js
# Abre chrome://inspect en navegador
```

### Logging con bibliotecas
```bash
npm install winston  # Logging avanzado
npm install debug    # Debug selectivo
```

---

## Performance

### Medir tiempo de ejecución
```bash
time npm start

time curl http://localhost:3000/api/productos
```

### Ver consumo de memoria
```bash
node --expose-gc server.js

# Dentro del código
console.log(process.memoryUsage());
```

---

## Seguridad

### Verificar vulnerabilidades
```bash
npm audit

npm audit fix

npm audit fix --force
```

### Ver dependencias
```bash
npm list

npm list --depth=0

npm list --outdated
```

---

## Troubleshooting Rápido

### Puerto ya en uso
```bash
# Cambiar puerto en .env
PORT=3001

# O matar proceso
kill -9 $(lsof -t -i :3000)
```

### Módulo no encontrado
```bash
# Reinstalar dependencias
rm -rf node_modules package-lock.json
npm install
```

### Caché de npm
```bash
npm cache clean --force
npm install
```

### Resetear todo
```bash
rm -rf node_modules package-lock.json .env
npm install
cp .env.example .env
```

---

## Alias Útiles (Linux/Mac)

Agregar a `~/.bashrc` o `~/.zshrc`:

```bash
alias npmstart='npm start'
alias npmdev='npm run dev'
alias npmtest='bash test-api.sh'
alias awsverify='bash verify-aws.sh'
alias mysqlconnect='mysql -h $DB_HOST -u $DB_USER -p'
```

---

## Cheatsheet Rápido

| Comando | Propósito |
|---------|-----------|
| `npm run dev` | Desarrollo |
| `npm start` | Producción |
| `bash test-api.sh` | Pruebas |
| `docker-compose up` | Docker |
| `curl localhost:3000/api/health` | Verificar |
| `aws s3 ls` | Ver S3 |
| `mysql -h HOST -u USER -p` | Conectar BD |

---

Actualizado: 2026-04-21

