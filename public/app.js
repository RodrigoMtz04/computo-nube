const API_URL = '/api';

// Cargar productos al iniciar
document.addEventListener('DOMContentLoaded', loadProducts);

// Evento para enviar formulario
document.getElementById('productForm').addEventListener('submit', handleAddProduct);

/**
 * Cargar todos los productos desde la API
 */
async function loadProducts() {
    try {
        const response = await fetch(`${API_URL}/productos`);
        const productos = await response.json();

        const productsList = document.getElementById('productsList');

        if (productos.length === 0) {
            productsList.innerHTML = '<p class="no-products">No hay productos disponibles. ¡Crea el primero!</p>';
            return;
        }

        productsList.innerHTML = productos.map(producto => `
            <div class="product-card">
                <div class="product-image">
                    ${producto.imagen_url 
                        ? `<img src="${producto.imagen_url}" alt="${producto.nombre}">` 
                        : '📦'
                    }
                </div>
                <div class="product-info">
                    <h3>${producto.nombre}</h3>
                    <p>${producto.descripcion || 'Sin descripción'}</p>
                    <div class="product-price">$${parseFloat(producto.precio).toFixed(2)}</div>
                    <div class="product-actions">
                        <button class="btn btn-danger" onclick="deleteProduct(${producto.id})">Eliminar</button>
                    </div>
                </div>
            </div>
        `).join('');
    } catch (error) {
        console.error('Error al cargar productos:', error);
        document.getElementById('productsList').innerHTML = '<p class="no-products">Error al cargar productos</p>';
    }
}

/**
 * Agregar nuevo producto
 */
async function handleAddProduct(e) {
    e.preventDefault();

    const formData = new FormData(document.getElementById('productForm'));

    // Validar que al menos tengamos nombre y precio
    if (!formData.get('nombre') || !formData.get('precio')) {
        showAlert('Por favor completa los campos requeridos', 'error');
        return;
    }

    try {
        const response = await fetch(`${API_URL}/productos`, {
            method: 'POST',
            body: formData
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.error || `Error HTTP ${response.status}`);
        }

        const data = await response.json();
        showAlert('¡Producto agregado correctamente!', 'success');
        document.getElementById('productForm').reset();
        loadProducts();
    } catch (error) {
        console.error('Error:', error);
        showAlert('Error al agregar producto: ' + error.message, 'error');
    }
}

/**
 * Eliminar producto
 */
async function deleteProduct(id) {
    if (!confirm('¿Estás seguro de que quieres eliminar este producto?')) {
        return;
    }

    try {
        const response = await fetch(`${API_URL}/productos/${id}`, {
            method: 'DELETE'
        });

        if (!response.ok) {
            throw new Error('Error al eliminar producto');
        }

        showAlert('Producto eliminado correctamente', 'success');
        loadProducts();
    } catch (error) {
        console.error('Error:', error);
        showAlert('Error al eliminar producto: ' + error.message, 'error');
    }
}

/**
 * Mostrar alertas
 */
function showAlert(message, type) {
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${type}`;
    alertDiv.textContent = message;

    const header = document.querySelector('header');
    header.parentElement.insertBefore(alertDiv, header.nextSibling);

    setTimeout(() => {
        alertDiv.remove();
    }, 4000);
}

