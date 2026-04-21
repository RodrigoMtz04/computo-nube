# 🔧 Solucionar Error ETIMEDOUT en RDS

## El Problema
```
Error: connect ETIMEDOUT
```

Esto significa que el servidor NO puede conectarse al RDS MySQL.

---

## ✅ Solución Paso a Paso

### PASO 1: Verificar que el RDS está corriendo

1. Ir a [AWS RDS Console](https://console.aws.amazon.com/rds)
2. Click en "Databases"
3. Buscar tu instancia (`database-1`)
4. Verificar que está en estado **"Available"** (verde)

Si está **"Creating"** o **"Deleting"**, espera a que termine.

---

### PASO 2: Actualizar el Security Group del RDS ⭐ IMPORTANTE

Esto es probablemente el problema:

1. En la consola RDS, click en tu instancia
2. Scroll a "Connectivity & security"
3. En "Security groups", click en el nombre del grupo (ej: `rds-launch-wizard-1`)

4. Se abrirá la consola de Security Groups
5. Click en "Edit inbound rules"

6. **Agregar nueva regla:**
   - Type: `MySQL/Aurora`
   - Port: `3306`
   - Source: `0.0.0.0/0` (SOLO PARA DESARROLLO)
   
   ⚠️ En producción, reemplaza `0.0.0.0/0` con tu IP específica

7. Click "Save rules"

8. **IMPORTANTE:** Espera 1-2 minutos a que se aplique la regla

---

### PASO 3: Verificar la configuración .env

Verifica que tienes esto en tu `.env`:

```bash
DB_HOST=database-1.cjaiskccik2h.us-east-2.rds.amazonaws.com
DB_USER=admin
DB_PASSWORD=tu-contraseña-rds
DB_NAME=webappdb    ← DEBE SER webappdb, NO mysql
DB_PORT=3306

AWS_REGION=us-east-2  ← IMPORTANTE: debe ser us-east-2 igual al RDS
AWS_S3_BUCKET=m1a2t-b
```

⚠️ Nota: Veo que tu `AWS_REGION=us-east-1` pero tu RDS está en `us-east-2`
Esto puede causar problemas. Asegúrate que sea `us-east-2`.

---

### PASO 4: Intentar conexión directa (opcional)

Para verificar que la conexión funciona, puedes usar:

```bash
# Si tienes mysql client instalado
mysql -h database-1.cjaiskccik2h.us-east-2.rds.amazonaws.com \
       -u admin \
       -p \
       -D webappdb

# Luego ingresa tu contraseña
```

Si funciona, verás el prompt de MySQL:
```
mysql>
```

---

### PASO 5: Reintentar la aplicación

Después de actualizar el Security Group (espera 1-2 min):

```bash
npm run dev
```

---

## 🆘 Si Aún No Funciona

### Error sigue siendo ETIMEDOUT

Esto significa que el tráfico sigue bloqueado. Verifica:

1. ¿Actualizaste el Security Group? (debe tomar efecto en 1-2 minutos)
2. ¿Está el RDS en estado "Available"?
3. ¿Es el endpoint correcto?
4. ¿Está el puerto 3306 permitido?

### Prueba crear el Security Group desde cero

1. Ve a EC2 > Security Groups
2. Crea uno nuevo con el nombre `mysql-access`
3. Agrega rule:
   - Type: MySQL/Aurora
   - Port: 3306
   - Source: 0.0.0.0/0
4. Asigna ese grupo al RDS

---

## ℹ️ Verificación Visual en AWS

Deberías ver esto en Security Group:

```
Inbound Rules
─────────────
Type           Protocol  Port   Source
MySQL/Aurora   TCP       3306   0.0.0.0/0
```

Si no ves MySQL/Aurora, ese es el problema.

---

## 📝 Checklist

- [ ] RDS está en estado "Available"
- [ ] Security Group tiene regla MySQL/Aurora en 3306
- [ ] Esperé 1-2 minutos después de cambiar Security Group
- [ ] DB_NAME es `webappdb` (no `mysql`)
- [ ] AWS_REGION es `us-east-2` (o la región de tu RDS)
- [ ] DB_HOST es correcto

Después del checklist, ejecuta:
```bash
npm run dev
```

---

## 🎯 Si aún hay problemas

Ejecuta esto para diagnosticar:

```bash
# Ver qué IP tienes
curl ifconfig.me

# Probar conexión (si tienes nc)
nc -zv database-1.cjaiskccik2h.us-east-2.rds.amazonaws.com 3306
```

Y comparte:
1. ¿Qué error exacto ves?
2. ¿El RDS está "Available"?
3. ¿Agregaste la regla al Security Group?
4. ¿Cuánto tiempo esperaste después?

Esto es **99% un problema de Security Group**, así que verifica eso primero.

