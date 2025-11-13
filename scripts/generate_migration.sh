#!/bin/bash

NAME=$1

if [ -z "$NAME" ]; then
  echo "❌ Migration name is required."
  echo "Usage: npm run migration:generate <migration-name>"
  exit 1
fi

echo "🚀 Creating TypeORM migration: $NAME"

npx typeorm-ts-node-commonjs migration:create ./migrations/$NAME
