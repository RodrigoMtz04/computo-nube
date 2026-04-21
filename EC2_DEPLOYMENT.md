# 🚀 Despliegue en EC2 - Guía de Acceso

## 🌐 Tu IP Pública:
```
3.14.150.191
```

---

## 📱 Accede a tu Aplicación:

### URL Principal:
```
http://3.14.150.191:3000
```

### API Health Check:
```
http://3.14.150.191:3000/api/health
```

---

## ⚠️ Si NO Carga:

### 1️⃣ Verificar Security Group de EC2

1. Ve a **AWS Console → EC2 → Security Groups**
2. Encuentra el grupo asociado a tu instancia
3. Haz clic en **Edit inbound rules**
4. **DEBE EXISTIR esta regla:**
   ```
   Type: Custom TCP
   Port Range: 3000
   Source: 0.0.0.0/0
   ```

5. Si NO existe, agrégala:
   - Click **Add rule**
   - Type: **Custom TCP**
   - Port Range: **3000**
   - Source: **0.0.0.0/0**
   - Click **Save rules**

---

### 2️⃣ Verificar que el servidor está corriendo en EC2

Conecta a tu EC2 y ejecuta:

```bash
# Verificar si Node está corriendo
ps aux | grep npm

# Verificar si puerto 3000 está abierto
lsof -i :3000

# Si no está, inicia:
cd /home/rodrigomtz/IdeaProjects/computo-nube1
npm run dev
```

---

### 3️⃣ Ejecutar en Background (Recomendado)

Para que siga corriendo aunque cierres SSH:

```bash
# Instalar PM2
npm install -g pm2

# Iniciar la app
pm2 start "npm run dev" --name "webapp"

# Ver estado
pm2 status

# Ver logs
pm2 logs webapp

# Reiniciar si necesitas cambios
pm2 restart webapp
```

---

## ✅ Checklist:

- [ ] IP pública obtenida: `3.14.150.191`
- [ ] Security Group permite puerto 3000
- [ ] Servidor ejecutándose en EC2
- [ ] Puedo acceder a `http://3.14.150.191:3000`
- [ ] Veo la página de productos

---

## 🎯 Pruebas:

1. **Health Check:**
   ```
   http://3.14.150.191:3000/api/health
   ```
   Debería devolver: `{"status":"OK","message":"Servidor funcionando correctamente"}`

2. **Crear Producto:**
   - Accede a la página
   - Completa el formulario
   - La imagen debería subirse a S3
   - El producto debe aparecer en la lista

3. **Base de Datos:**
   - Los datos se guardan en RDS MySQL
   - Las imágenes se guardan en S3

---

## 🆘 Si Aún No Funciona:

Ejecuta esto en tu EC2:

```bash
# Ver si hay errores
npm run dev

# Deberías ver:
# ✅ Base de datos 'webappdb' creada o ya existía
# ✅ Base de datos inicializada correctamente
# Servidor ejecutándose en puerto 3000
```

Si hay error, cópialo completo y comparte.

---

## 📊 Estado del Proyecto:

| Componente | Estado | Ubicación |
|------------|--------|-----------|
| Backend API | ✅ | EC2: 3.14.150.191:3000 |
| Base de Datos | ✅ | AWS RDS MySQL |
| Almacenamiento | ✅ | AWS S3 (m1a2t-b) |
| Frontend | ✅ | EC2: /public/ |

---

## 🎉 ¡Casi Listo!

Solo falta verificar que el puerto 3000 esté abierto en el Security Group.

Intenta acceder a: **http://3.14.150.191:3000**

