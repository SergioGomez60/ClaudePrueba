# Proyecto Fullstack - Angular + Node.js/Express

Proyecto fullstack con Angular en el frontend y Node.js/Express en el backend.

## Características

- **Frontend**: Angular 19+ con modo oscuro
- **Backend**: Node.js con Express y CORS
- **Funcionalidad**:
  - Botón para cambiar entre modo claro y oscuro
  - Conexión con el backend para verificar comunicación

## Estructura del Proyecto

```
.
├── backend/           # Servidor Node.js/Express
│   ├── server.js     # Archivo principal del servidor
│   └── package.json  # Dependencias del backend
└── frontend/         # Aplicación Angular
    ├── src/          # Código fuente
    └── package.json  # Dependencias del frontend
```

## Requisitos Previos

- Node.js (v18 o superior)
- npm (v9 o superior)
- Angular CLI (`npm install -g @angular/cli`)

## Instalación

Las dependencias ya están instaladas. Si necesitas reinstalarlas:

### Backend
```bash
cd backend
npm install
```

### Frontend
```bash
cd frontend
npm install
```

## Ejecución

### 1. Iniciar el Backend

Abre una terminal y ejecuta:

```bash
cd backend
npm start
```

El servidor estará corriendo en `http://localhost:3000`

### 2. Iniciar el Frontend

Abre otra terminal y ejecuta:

```bash
cd frontend
ng serve
```

La aplicación estará disponible en `http://localhost:4200`

## Uso

1. Abre el navegador en `http://localhost:4200`
2. Haz clic en el botón "🌙 Modo Oscuro" para cambiar el tema
3. Haz clic en "Probar Conexión" para verificar la comunicación con el backend

## Endpoints del Backend

- `GET /api/connection` - Devuelve un mensaje de "Conexión exitosa"

## Tecnologías Utilizadas

### Frontend
- Angular 19+
- TypeScript
- RxJS
- HttpClient

### Backend
- Node.js
- Express
- CORS

## Notas

- El backend debe estar corriendo antes de probar la conexión desde el frontend
- El CORS está habilitado para permitir peticiones desde el frontend
- Los puertos por defecto son 3000 (backend) y 4200 (frontend)
