# 🚨 ACCIÓN INMEDIATA: Solucionar ETIMEDOUT

## Lo que ya hice automáticamente:

✅ Cambié `DB_NAME=mysql` → `DB_NAME=webappdb`
✅ Cambié `AWS_REGION=us-east-1` → `AWS_REGION=us-east-2`
✅ Removí el `AWS_SESSION_TOKEN` (causaba problemas)

## Ahora TÚ necesitas hacer esto:

### 🔑 PASO 1: Actualizar Security Group de RDS (CRÍTICO)

El problema es que el RDS no permite conexiones en puerto 3306.

1. Ve a: https://console.aws.amazon.com/rds/
2. Haz clic en "Databases"
3. Busca tu instancia: `database-1`
4. Haz clic en ella
5. Scroll a **"Connectivity & security"**
6. En "Security groups", haz clic en el nombre del grupo

**Esto te llevará a EC2 Security Groups:**

7. Busca la regla de entrada (Inbound rules)
8. Si NO ves una regla para MySQL/Aurora en puerto 3306:
   - Haz clic en "Edit inbound rules"
   - Haz clic en "Add rule"
   - Selecciona:
     * Type: **MySQL/Aurora**
     * Port: **3306**
     * Source: **0.0.0.0/0** (por desarrollo)
   - Haz clic en "Save rules"

9. **ESPERA 1-2 MINUTOS** para que se aplique

### ✅ PASO 2: Verificar que RDS está en estado "Available"

En la consola de RDS, el estado de `database-1` debe ser:
- 🟢 **Available** (verde)

Si es "Creating" o algo más, espera a que termine.

### 🧪 PASO 3: Probar de nuevo

Después de actualizar el Security Group y esperar 1-2 minutos:

```bash
npm run dev
```

Deberías ver:
```
✅ Base de datos inicializada correctamente
Servidor ejecutándose en puerto 3000
```

---

## Si AÚN no funciona:

### Opción 1: Crear nuevo Security Group

1. Ve a: https://console.aws.amazon.com/ec2/
2. Ve a **Security Groups** (en el panel izquierdo)
3. Haz clic en **"Create security group"**
4. Nombre: `mysql-access`
5. Descripción: `Permite acceso a MySQL`
6. VPC: Selecciona la default
7. **Inbound rules:**
   - Add rule
   - Type: MySQL/Aurora
   - Port: 3306
   - Source: 0.0.0.0/0
8. Haz clic en "Create security group"

**Luego asigna este grupo al RDS:**
1. Ve a RDS > database-1
2. Haz clic en "Modify"
3. En "Connectivity" > "Security group", selecciona el nuevo grupo
4. Haz clic en "Continue"
5. Haz clic en "Apply immediately"
6. ESPERA 2-3 minutos

### Opción 2: Verificar credenciales

Abre tu `.env` y verifica:
```bash
DB_HOST=database-1.cjaiskccik2h.us-east-2.rds.amazonaws.com
DB_USER=admin
DB_PASSWORD=ramc19sep
DB_NAME=webappdb
DB_PORT=3306
AWS_REGION=us-east-2
```

Todos deben estar correctos.

---

## ⏱️ Resumen Rápido:

| Paso | Qué hacer | Tiempo |
|------|-----------|--------|
| 1 | Actualizar Security Group | 5 min |
| 2 | Esperar a que se aplique | 1-2 min |
| 3 | Ejecutar `npm run dev` | 1 min |
| **Total** | | **7-8 min** |

---

## 🆘 Verificación Final:

Ejecuta esto para ver si todo está bien:

```bash
bash verify-aws.sh
```

Deberías ver:
```
✅ DB_HOST = database-1.cjaiskccik2h.us-east-2.rds.amazonaws.com
✅ DB_USER = admin
✅ DB_PASSWORD está configurada
✅ DB_NAME = webappdb
✅ AWS_ACCESS_KEY_ID está configurada
✅ AWS_SECRET_ACCESS_KEY está configurada
✅ AWS_REGION = us-east-2
✅ AWS_S3_BUCKET = m1a2t-b
```

---

## 💡 Ayuda Extra:

**¿Dónde está el Security Group?**
1. RDS Console
2. Haz clic en tu instancia
3. Scroll a "Connectivity & security"
4. Busca "Security groups" y haz clic en el nombre

**¿Cómo sé que se aplicó?**
- Espera 2 minutos después de guardar
- Intenta conectar: `npm run dev`

**¿Qué puerto es?**
- Puerto 3306 (es para MySQL)

---

## 📞 Si Necesitas Ayuda:

Comparte esto cuando contactes:
1. ¿Qué error exacto ves?
2. ¿El RDS está "Available"?
3. ¿Agregaste la regla al Security Group?
4. ¿Cuánto tiempo esperaste?

**Esto es 99% un problema de Security Group**, así que asegúrate de seguir ese paso.

