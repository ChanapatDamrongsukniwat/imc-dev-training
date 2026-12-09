#!/usr/bin/env bash
# อัปเดตแอปบน server หลัง merge PR:  bash scripts/deploy.sh
set -euo pipefail

STUDENT=$(grep -E '^STUDENT=' .env | cut -d= -f2)

git pull origin main
npm install
npm run db:migrate
npm run build
pm2 restart "imc-dev-training-${STUDENT}"

echo "✓ deploy เสร็จ — ดู log: pm2 logs imc-dev-training-${STUDENT} --lines 50 --nostream"
