# Documentación API REST

## Base URL
```
http://localhost:3000/api
```

## Autenticación
Actualmente la API no tiene autenticación. Para producción, se recomienda agregar JWT.

---

## Endpoints

### 1. Health Check

**GET** `/health`

Verificar que el servidor está funcionando.

**Respuesta (200 OK):**
```json
{
  "status": "OK",
  "message": "Servidor funcionando correctamente"
}
```

**Ejemplo cURL:**
```bash
curl http://localhost:3000/api/health
```

---

### 2. Obtener Todos los Productos

**GET** `/productos`

Obtiene la lista completa de productos ordenados por fecha de creación descendente.

**Respuesta (200 OK):**
```json
[
  {
    "id": 1,
    "nombre": "Laptop",
    "descripcion": "Laptop de alta gama con procesador Intel",
    "precio": "1200.50",
    "imagen_url": "https://bucket.s3.amazonaws.com/productos/1234567890-laptop.jpg",
    "created_at": "2024-01-15T10:30:00.000Z",
    "updated_at": "2024-01-15T10:30:00.000Z"
  },
  {
    "id": 2,
    "nombre": "Mouse",
    "descripcion": "Mouse inalámbrico",
    "precio": "25.99",
    "imagen_url": "https://bucket.s3.amazonaws.com/productos/1234567891-mouse.jpg",
    "created_at": "2024-01-14T15:20:00.000Z",
    "updated_at": "2024-01-14T15:20:00.000Z"
  }
]
```

**Ejemplo cURL:**
```bash
curl http://localhost:3000/api/productos
```

**Ejemplo JavaScript:**
```javascript
fetch('/api/productos')
  .then(response => response.json())
  .then(data => console.log(data))
  .catch(error => console.error('Error:', error));
```

---

### 3. Obtener Producto por ID

**GET** `/productos/:id`

Obtiene un producto específico por su ID.

**Parámetros:**
- `id` (integer, requerido): ID del producto

**Respuesta (200 OK):**
```json
{
  "id": 1,
  "nombre": "Laptop",
  "descripcion": "Laptop de alta gama",
  "precio": "1200.50",
  "imagen_url": "https://bucket.s3.amazonaws.com/productos/1234567890-laptop.jpg",
  "created_at": "2024-01-15T10:30:00.000Z",
  "updated_at": "2024-01-15T10:30:00.000Z"
}
```

**Respuesta (404 Not Found):**
```json
{
  "error": "Producto no encontrado"
}
```

**Ejemplo cURL:**
```bash
curl http://localhost:3000/api/productos/1
```

**Ejemplo JavaScript:**
```javascript
fetch('/api/productos/1')
  .then(response => response.json())
  .then(data => console.log(data))
  .catch(error => console.error('Error:', error));
```

---

### 4. Crear Producto

**POST** `/productos`

Crea un nuevo producto. Soporta carga de imagen a S3.

**Content-Type:** `multipart/form-data`

**Parámetros (Form Data):**
- `nombre` (string, requerido): Nombre del producto (max 255 caracteres)
- `descripcion` (string, opcional): Descripción del producto
- `precio` (number, requerido): Precio del producto (formato: 123.45)
- `imagen` (file, opcional): Imagen del producto (jpg, png, webp, etc.)

**Respuesta (201 Created):**
```json
{
  "id": 3,
  "nombre": "Teclado Mecánico",
  "descripcion": "Teclado RGB con switches mecánicos",
  "precio": "150.00",
  "imagen_url": "https://bucket.s3.amazonaws.com/productos/1234567892-teclado.jpg"
}
```

**Respuesta (500 Error):**
```json
{
  "error": "Error al crear producto"
}
```

**Ejemplo cURL (sin imagen):**
```bash
curl -X POST http://localhost:3000/api/productos \
  -H "Content-Type: application/x-www-form-urlencoded" \
  -d "nombre=Monitor&descripcion=Monitor 4K&precio=350.50"
```

**Ejemplo cURL (con imagen):**
```bash
curl -X POST http://localhost:3000/api/productos \
  -F "nombre=Monitor" \
  -F "descripcion=Monitor 4K 27 pulgadas" \
  -F "precio=350.50" \
  -F "imagen=@/path/to/monitor.jpg"
```

**Ejemplo JavaScript:**
```javascript
const formData = new FormData();
formData.append('nombre', 'Monitor');
formData.append('descripcion', 'Monitor 4K 27 pulgadas');
formData.append('precio', 350.50);
formData.append('imagen', fileInput.files[0]);

fetch('/api/productos', {
  method: 'POST',
  body: formData
})
.then(response => response.json())
.then(data => console.log('Producto creado:', data))
.catch(error => console.error('Error:', error));
```

---

### 5. Actualizar Producto

**PUT** `/productos/:id`

Actualiza un producto existente. Puede actualizar imagen.

**Content-Type:** `multipart/form-data`

**Parámetros URL:**
- `id` (integer, requerido): ID del producto a actualizar

**Parámetros (Form Data):**
- `nombre` (string): Nombre del producto
- `descripcion` (string): Descripción del producto
- `precio` (number): Precio del producto
- `imagen` (file, opcional): Nueva imagen del producto

**Respuesta (200 OK):**
```json
{
  "message": "Producto actualizado correctamente"
}
```

**Respuesta (500 Error):**
```json
{
  "error": "Error al actualizar producto"
}
```

**Ejemplo cURL:**
```bash
curl -X PUT http://localhost:3000/api/productos/1 \
  -F "nombre=Laptop Actualizada" \
  -F "precio=1100.00" \
  -F "imagen=@/path/to/new-image.jpg"
```

**Ejemplo JavaScript:**
```javascript
const formData = new FormData();
formData.append('nombre', 'Laptop Actualizada');
formData.append('precio', 1100.00);

fetch('/api/productos/1', {
  method: 'PUT',
  body: formData
})
.then(response => response.json())
.then(data => console.log('Producto actualizado'))
.catch(error => console.error('Error:', error));
```

---

### 6. Eliminar Producto

**DELETE** `/productos/:id`

Elimina un producto de la base de datos.

**Parámetros URL:**
- `id` (integer, requerido): ID del producto a eliminar

**Respuesta (200 OK):**
```json
{
  "message": "Producto eliminado correctamente"
}
```

**Respuesta (500 Error):**
```json
{
  "error": "Error al eliminar producto"
}
```

**Ejemplo cURL:**
```bash
curl -X DELETE http://localhost:3000/api/productos/1
```

**Ejemplo JavaScript:**
```javascript
fetch('/api/productos/1', {
  method: 'DELETE'
})
.then(response => response.json())
.then(data => console.log('Producto eliminado'))
.catch(error => console.error('Error:', error));
```

---

## Códigos de Respuesta HTTP

| Código | Descripción |
|--------|------------|
| 200 | OK - Solicitud exitosa |
| 201 | Created - Recurso creado exitosamente |
| 400 | Bad Request - Parámetros inválidos |
| 404 | Not Found - Recurso no encontrado |
| 500 | Internal Server Error - Error del servidor |

---

## Ejemplos de Uso Completo

### Crear un catálogo de productos

```javascript
// 1. Crear producto sin imagen
const crearProducto = async () => {
  const response = await fetch('/api/productos', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: 'nombre=Monitor&descripcion=Monitor 4K&precio=350.50'
  });
  return await response.json();
};

// 2. Obtener todos los productos
const obtenerProductos = async () => {
  const response = await fetch('/api/productos');
  return await response.json();
};

// 3. Buscar producto específico
const obtenerProducto = async (id) => {
  const response = await fetch(`/api/productos/${id}`);
  return await response.json();
};

// 4. Actualizar producto
const actualizarProducto = async (id, nombre, precio) => {
  const formData = new FormData();
  formData.append('nombre', nombre);
  formData.append('precio', precio);
  
  const response = await fetch(`/api/productos/${id}`, {
    method: 'PUT',
    body: formData
  });
  return await response.json();
};

// 5. Eliminar producto
const eliminarProducto = async (id) => {
  const response = await fetch(`/api/productos/${id}`, {
    method: 'DELETE'
  });
  return await response.json();
};
```

---

## Rate Limiting

Actualmente la API no tiene rate limiting. Para producción, se recomienda usar middleware como `express-rate-limit`.

---

## Validación de Datos

| Campo | Reglas |
|-------|--------|
| nombre | Requerido, máx 255 caracteres |
| descripcion | Opcional, máx 65535 caracteres |
| precio | Requerido, número positivo |
| imagen | Opcional, formatos: jpg, png, webp, gif |

---

## Errors Comunes

**Error: "Error al crear producto"**
- Verificar que `nombre` y `precio` están presentes
- Verificar que la imagen (si se envía) es un archivo válido
- Verificar conexión a S3 (si se envía imagen)

**Error: "Producto no encontrado"**
- Verificar que el ID existe
- El producto puede haber sido eliminado

**Error: "ECONNREFUSED"**
- Verificar que el servidor está ejecutándose
- Verificar URL base correcta

---

## Despliegue en Producción

Para producción, se recomienda:
1. Agregar autenticación (JWT)
2. Implementar rate limiting
3. Agregar validación de entrada más estricta
4. Usar HTTPS
5. Implementar logging detallado
6. Agregar monitoreo de errores (Sentry)

---

## Soporte

Para reportar bugs o sugerencias, crear un issue en el repositorio.

