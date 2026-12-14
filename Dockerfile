# ---------- Stage 1: ติดตั้ง + build ----------
FROM docker.io/library/node:24-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
# STANDALONE=1 → Next สร้าง .next/standalone/server.js พร้อม node_modules เท่าที่จำเป็น
ENV STANDALONE=1 NEXT_TELEMETRY_DISABLED=1
RUN npm run build

# ---------- Stage 2: image สำหรับรันจริง (เล็ก มีแค่ที่ต้องใช้) ----------
FROM docker.io/library/node:24-alpine
ENV NODE_ENV=production NEXT_TELEMETRY_DISABLED=1 PORT=3000 HOSTNAME=0.0.0.0
WORKDIR /app
COPY --from=build --chown=node:node /app/.next/standalone ./
COPY --from=build --chown=node:node /app/.next/static ./.next/static

USER node
EXPOSE 3000
# DATABASE_URL ส่งเข้ามาตอน docker run (--env-file .env) ไม่ฝังใน image
HEALTHCHECK --interval=30s --timeout=5s CMD wget -qO- http://localhost:3000/api/health || exit 1
# .env ของ PM2 มี PORT=41xx ติดเข้ามากับ --env-file → บังคับให้ในกล่องฟัง 3000 เสมอ (ตรงกับ -p <พอร์ต-docker>:3000)
CMD ["sh", "-c", "PORT=3000 exec node server.js"]
