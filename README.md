# 📦 SIT Marketplace · Admin

## 📝 Descripción  
Panel de administración de **SIT Marketplace**, desarrollado en **React**.
Utiliza **React 19**, **Vite 8**, **Tailwind CSS 4**, **TypeScript 7**, **Redux Toolkit 2**, y otras tecnologías modernas.

### 🔧 Requisitos previos
Asegúrate de tener instalado:
- Node.js 26 (ver `.nvmrc`)
- npm o yarn

## 📂 Repositorio
Este código está alojado en **Bitbucket**.

### 📥 Clonar el repositorio
```sh
git clone git@bitbucket.org:yoikorean/marketplace-fe.git
cd marketplace-fe
```

### ⚙️ Configuración
🛠 Variables de entorno
Crea un archivo .env en la raíz con las siguientes variables:
```sh
VITE_API_URL=https://api.ejemplo.com
```

### Usar la API Flask local
Crea un archivo `.env.local` (no se sube al repo) para apuntar a Flask en tu máquina:
```sh
VITE_API_URL=http://127.0.0.1:8000
VITE_API_PATH=
```
`VITE_API_PATH` vacío porque Flask en local no usa el prefijo `/api` (en el servidor lo quita nginx).

Firebase (notificaciones push) se configura con las variables `VITE_FIREBASE_*` (ver `.env`). En `.env.local` puedes poner las del proyecto de SIT, o dejar `VITE_FIREBASE_API_KEY=` vacío para desactivar las notificaciones.

## 🚀 Instalación y configuración
Con el archivo .nvmrc sabras la version de node que utliza
```sh
nvm use
npm i
npm run build
```

### ▶️ Iniciar el servidor en desarrollo
```sh
npm run start
```