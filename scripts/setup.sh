#!/usr/bin/env bash
set -euo pipefail

cp .env.example .env || true
npm install
npx prisma generate
npx prisma migrate dev --name init
npm run prisma:seed
npm run dev
