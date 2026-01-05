# 1단계: Build 단계 (Node.js 환경)
FROM node:18-alpine AS builder

# 작업 디렉토리 설정
WORKDIR /app

# 의존성 파일 복사 및 설치 (캐싱 활용)
COPY package.json ./
RUN npm install

# 소스 코드 복사 및 빌드
COPY . .
RUN npm run build

# 2단계: Serve 단계 (Nginx 환경)
FROM nginx:alpine

# Nginx 기본 설정을 덮어쓰기 위한 설정 파일 복사 (선택 사항, 2번 단계 참조)
# COPY nginx.conf /etc/nginx/conf.d/default.conf

# 빌드된 결과물을 Nginx가 서빙할 경로로 복사
# Vite를 쓴 경우: /app/dist
# CRA를 쓴 경우: /app/build 로 변경해야 함!
COPY --from=builder /app/dist /usr/share/nginx/html

# 80번 포트 노출
EXPOSE 80

# Nginx 실행
CMD ["nginx", "-g", "daemon off;"]