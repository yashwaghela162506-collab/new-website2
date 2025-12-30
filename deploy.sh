#!/bin/bash
set -e

echo "=== Asia Grace Limited - One-VM Deployment Script ==="
echo ""

# Check for required environment variables
if [ -z "$DATABASE_URL" ]; then
    echo "Error: DATABASE_URL environment variable is required"
    exit 1
fi

if [ -z "$SESSION_SECRET" ]; then
    echo "Error: SESSION_SECRET environment variable is required"
    exit 1
fi

echo "1. Installing dependencies..."
npm ci

echo "2. Building application..."
npm run build

echo "3. Running database migrations..."
npm run db:push

echo "4. Starting application..."
npm start

echo ""
echo "=== Deployment Complete ==="
echo "Application running at http://localhost:5000"
