#!/bin/bash

# Script de ejemplo para probar la API
# Uso: bash test-api.sh

API_URL="http://localhost:3000/api"

echo "🧪 Pruebas de API REST"
echo "======================"
echo ""

# Color codes
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# 1. Health Check
echo -e "${YELLOW}1. Probando health check...${NC}"
curl -s "$API_URL/health" | jq .
echo ""

# 2. Obtener productos (debería estar vacío)
echo -e "${YELLOW}2. Obteniendo productos iniciales...${NC}"
curl -s "$API_URL/productos" | jq .
echo ""

# 3. Crear primer producto (sin imagen)
echo -e "${YELLOW}3. Creando primer producto...${NC}"
RESPONSE1=$(curl -s -X POST "$API_URL/productos" \
  -H "Content-Type: application/x-www-form-urlencoded" \
  -d "nombre=Laptop&descripcion=Laptop de alta gama&precio=1200.50")
echo "$RESPONSE1" | jq .
PRODUCT_ID=$(echo "$RESPONSE1" | jq -r '.id')
echo "ID del producto creado: $PRODUCT_ID"
echo ""

# 4. Crear segundo producto
echo -e "${YELLOW}4. Creando segundo producto...${NC}"
RESPONSE2=$(curl -s -X POST "$API_URL/productos" \
  -H "Content-Type: application/x-www-form-urlencoded" \
  -d "nombre=Mouse&descripcion=Mouse inalámbrico&precio=25.99")
echo "$RESPONSE2" | jq .
PRODUCT_ID2=$(echo "$RESPONSE2" | jq -r '.id')
echo ""

# 5. Obtener todos los productos
echo -e "${YELLOW}5. Obteniendo todos los productos...${NC}"
curl -s "$API_URL/productos" | jq .
echo ""

# 6. Obtener producto específico
echo -e "${YELLOW}6. Obteniendo producto específico (ID: $PRODUCT_ID)...${NC}"
curl -s "$API_URL/productos/$PRODUCT_ID" | jq .
echo ""

# 7. Actualizar producto
echo -e "${YELLOW}7. Actualizando producto...${NC}"
curl -s -X PUT "$API_URL/productos/$PRODUCT_ID" \
  -H "Content-Type: application/x-www-form-urlencoded" \
  -d "nombre=Laptop Gamer&precio=1500.00&descripcion=Laptop gaming de última generación" | jq .
echo ""

# 8. Verificar actualización
echo -e "${YELLOW}8. Verificando actualización...${NC}"
curl -s "$API_URL/productos/$PRODUCT_ID" | jq .
echo ""

# 9. Eliminar producto
echo -e "${YELLOW}9. Eliminando producto (ID: $PRODUCT_ID2)...${NC}"
curl -s -X DELETE "$API_URL/productos/$PRODUCT_ID2" | jq .
echo ""

# 10. Verificar eliminación
echo -e "${YELLOW}10. Verificando que solo queda 1 producto...${NC}"
curl -s "$API_URL/productos" | jq .
echo ""

echo -e "${GREEN}✅ Pruebas completadas${NC}"

