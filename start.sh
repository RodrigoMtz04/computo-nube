#!/bin/bash

# Script para iniciar rápidamente el proyecto
# Uso: bash start.sh

echo "🚀 Iniciando AWS Web App..."
echo ""

# Verificar que npm está instalado
if ! command -v npm &> /dev/null; then
    echo "❌ npm no está instalado"
    exit 1
fi

# Verificar que existe .env
if [ ! -f .env ]; then
    echo "❌ Archivo .env no encontrado"
    echo "➡️  Copia .env.example a .env y configura tus variables"
    echo ""
    echo "   cp .env.example .env"
    exit 1
fi

# Instalar dependencias si no existen
if [ ! -d node_modules ]; then
    echo "📦 Instalando dependencias..."
    npm install
fi

# Verificar configuración
echo "🔍 Verificando configuración..."
bash verify-aws.sh

# Iniciar servidor
echo ""
echo "✅ Todo listo. Iniciando servidor..."
echo "🌐 Accede a http://localhost:3000"
echo ""

npm run dev

