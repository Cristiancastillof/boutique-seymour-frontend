# Boutique Seymour Frontend

Aplicación React/Vite para el marketplace Boutique Seymour.

## Desarrollo local

1. Copia `.env.example` como `.env`.
2. Configura:

```env
VITE_API_URL=http://localhost:3000/api
```

3. Instala y ejecuta:

```bash
npm install
npm run dev
```

## Producción

En Vercel configura:

```env
VITE_API_URL=https://TU-BACKEND.onrender.com/api
```

El archivo `vercel.json` permite recargar rutas internas de React Router.
