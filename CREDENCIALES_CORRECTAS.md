# 🔑 Generar Credenciales AWS Correctas

## ⚠️ El Problema:

Tenías credenciales **temporales** (prefijo `ASIA`) con `AWS_SESSION_TOKEN` que **han expirado**.

Necesitas credenciales de **acceso permanente** (sin `AWS_SESSION_TOKEN`).

---

## ✅ Solución: Generar Nuevas Credenciales

### Opción 1: Usar AWS CLI (RECOMENDADO)

Si tienes AWS CLI instalado:

```bash
aws configure
```

Ingresa:
- **AWS Access Key ID**: Tu clave de acceso
- **AWS Secret Access Key**: Tu clave secreta
- **Default region name**: us-east-2
- **Default output format**: json

Las credenciales se guardarán en `~/.aws/credentials` y AWS SDK las usará automáticamente.

---

### Opción 2: Crear desde AWS Console (Si no tienes AWS CLI)

#### Paso 1: Ve a IAM Console
https://console.aws.amazon.com/iam/

#### Paso 2: Haz clic en tu nombre de usuario (arriba a la derecha)
Selecciona **Security credentials**

#### Paso 3: Scroll a "Access keys"

#### Paso 4: Crea una nueva Access Key
1. Click en **Create access key**
2. Selecciona: **Application running outside AWS**
3. Click en **Next**
4. Click en **Create access key**

#### Paso 5: COPIA las credenciales
- **Access Key ID** → Cópialo
- **Secret Access Key** → Cópialo

⚠️ **IMPORTANTE**: Solo puedes ver la Secret Access Key una sola vez. Cópiala ahora.

---

## 🔧 Actualizar tu `.env`

```bash
AWS_ACCESS_KEY_ID="AKIAIOSFODNN7EXAMPLE"
AWS_SECRET_ACCESS_KEY="wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY"
```

**IMPORTANTE:**
- ❌ NO incluyas `AWS_SESSION_TOKEN`
- ❌ NO incluyas comillas alrededor de las claves (opcional, pero mejor sin)
- ✅ Asegúrate que son credenciales de **acceso permanente** (comienzan con `AKIA`, no `ASIA`)

---

## 📝 Tu `.env` debería verse así:

```env
# Base de datos MySQL en AWS RDS
DB_HOST=database-1.cjaiskccik2h.us-east-2.rds.amazonaws.com
DB_USER=admin
DB_PASSWORD=ramc19sep
DB_NAME=webappdb
DB_PORT=3306

# AWS Credenciales
AWS_REGION=us-east-2
AWS_ACCESS_KEY_ID=AKIAIOSFODNN7EXAMPLE
AWS_SECRET_ACCESS_KEY=wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY

# S3 Bucket
AWS_S3_BUCKET=m1a2t-b

# Puerto del servidor
PORT=3000
```

---

## 🚀 Después de Actualizar `.env`:

1. **Reinicia el servidor:**
   ```bash
   # Presiona Ctrl + C
   npm run dev
   ```

2. **Intenta crear un producto nuevamente**

3. **Si aún no funciona, verifica:**
   - ¿Las credenciales comienzan con `AKIA` (permanentes) o `ASIA` (temporales)?
   - ¿El usuario IAM tiene permiso `AmazonS3FullAccess`?
   - ¿El bucket S3 existe? (`m1a2t-b`)

---

## 🔐 Consejos de Seguridad:

- ✅ Guarda credenciales en `.env` (ya en `.gitignore`)
- ✅ Nunca compartas credenciales
- ✅ Rotifica credenciales cada 3-6 meses
- ✅ Desactiva credenciales antiguas
- ✅ Usa AWS Vault o 1Password para guardar credenciales

---

## ❌ Diferencia: Temporal vs Permanente

| Tipo | Formato | Duración | Uso |
|------|---------|----------|-----|
| **Permanente** | Comienza con `AKIA` | Indefinido | Aplicaciones |
| **Temporal** | Comienza con `ASIA` | Horas/Días | Asunciones de rol |

Necesitas **permanente** para tu aplicación.

---

## ✨ Próximo Paso:

1. Genera nuevas credenciales de **acceso permanente**
2. Actualiza tu `.env`
3. Reinicia el servidor
4. Intenta crear un producto

¡Debería funcionar! 🎉

