#!/bin/bash

echo "🚀 Running TypeORM migrations..."

npx typeorm-ts-node-commonjs migration:run -d src/database/typeorm-config.ts

STATUS=$?

if [ $STATUS -eq 0 ]; then
  echo "✅ Migrations successfully executed."
else
  echo "❌ Migration run failed with exit code $STATUS."
fi

exit $STATUS
