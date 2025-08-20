#!/bin/sh
set -e

echo "Starting Task Board API..."

# Check if required environment variables are set
if [ -z "$DB_HOST" ] || [ -z "$DB_USERNAME" ] || [ -z "$DB_PASSWORD" ] || [ -z "$DB_DATABASE" ]; then
  echo "Error: Required environment variables not set!"
  echo "Please ensure DB_HOST, DB_USERNAME, DB_PASSWORD, and DB_DATABASE are configured"
  exit 1
fi

# Wait for PostgreSQL to be ready
echo "Waiting for PostgreSQL to be ready..."
until node -e "
const net = require('net');
const client = net.createConnection({ port: ${DB_PORT:-5432}, host: '$DB_HOST' }, () => {
  console.log('PostgreSQL is ready!');
  client.end();
  process.exit(0);
});
client.on('error', () => {
  console.log('PostgreSQL not ready yet, waiting...');
  process.exit(1);
});
" 2>/dev/null; do
  sleep 2
done

# Wait a bit more for PostgreSQL to fully initialize
sleep 3

echo "Starting the application..."
npm run start:prod