#!/bin/bash

# Script para verificar la configuración de AWS
# Uso: bash verify-aws.sh

echo "🔍 Verificando configuración de AWS..."
echo ""

# Verificar archivo .env
echo "1. Verificando archivo .env..."
if [ ! -f .env ]; then
    echo "   ❌ Archivo .env no encontrado"
    echo "   → Crear archivo .env basado en .env.example"
    exit 1
else
    echo "   ✅ Archivo .env encontrado"
fi

echo ""
echo "2. Verificando variables de entorno..."

# Función para verificar variable
check_env() {
    local var_name=$1
    local value=$(grep "^${var_name}=" .env | cut -d= -f2-)
    if [ -z "$value" ]; then
        echo "   ❌ ${var_name} no está configurada"
        return 1
    else
        if [[ "$var_name" == *"PASSWORD"* ]] || [[ "$var_name" == *"KEY"* ]]; then
            echo "   ✅ ${var_name} está configurada"
        else
            echo "   ✅ ${var_name} = $value"
        fi
        return 0
    fi
}

check_env "DB_HOST"
check_env "DB_USER"
check_env "DB_PASSWORD"
check_env "DB_NAME"
check_env "AWS_ACCESS_KEY_ID"
check_env "AWS_SECRET_ACCESS_KEY"
check_env "AWS_REGION"
check_env "AWS_S3_BUCKET"

echo ""
echo "3. Verificando dependencias..."

if ! command -v node &> /dev/null; then
    echo "   ❌ Node.js no está instalado"
    exit 1
else
    echo "   ✅ Node.js $(node --version)"
fi

if ! command -v npm &> /dev/null; then
    echo "   ❌ npm no está instalado"
    exit 1
else
    echo "   ✅ npm $(npm --version)"
fi

if [ ! -d node_modules ]; then
    echo "   ⚠️  node_modules no encontrado"
    echo "   → Ejecutar: npm install"
else
    echo "   ✅ node_modules encontrado"
fi

echo ""
echo "4. Verificando conectividad..."

# Verificar RDS (opcional - requiere mysql client)
if command -v mysql &> /dev/null; then
    echo "   Intentando conectar a RDS..."
    DB_HOST=$(grep "^DB_HOST=" .env | cut -d= -f2-)
    DB_USER=$(grep "^DB_USER=" .env | cut -d= -f2-)
    DB_PASSWORD=$(grep "^DB_PASSWORD=" .env | cut -d= -f2-)

    if mysql -h "$DB_HOST" -u "$DB_USER" -p"$DB_PASSWORD" -e "SELECT 1" > /dev/null 2>&1; then
        echo "   ✅ Conexión a RDS exitosa"
    else
        echo "   ⚠️  No se pudo conectar a RDS"
        echo "   → Verificar credenciales y security group"
    fi
else
    echo "   ⚠️  mysql client no instalado (opcional)"
fi

echo ""
echo "✅ Verificación completada"
echo ""
echo "Para iniciar la aplicación:"
echo "  npm run dev"

