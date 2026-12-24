# square3ang

Nuxt 4로 만든 개인 포트폴리오입니다.

## 로컬 실행

Node.js 24.15.0 이상(24.x LTS)과 npm을 사용합니다.

```sh
npm ci
npm run dev
```

기본 주소는 http://localhost:3000 입니다.

## 배포

- Cloudflare Pages: `master` 브랜치에서 `npm run generate`로 만든 `.output/public`을 배포합니다.
- Node.js 서버: `npm run build` 후 `node .output/server/index.mjs`로 실행합니다.
