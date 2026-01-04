# 🚀 Frontend CI/CD Demo

Una aplicación de React + Tailwind CSS diseñada para demostrar la integración continua (CI) y despliegue continuo (CD) con GitHub Actions y Vercel.

## 📋 Descripción

Este proyecto es una demo interactiva que incluye:
- **Contador**: Botones para incrementar, decrementar y reiniciar
- **Calculadora**: Operaciones de suma, resta y multiplicación
- **Navegador de páginas**: Navegación adelante/atrás entre páginas
- **Toggle**: Botones que cambian de estado

## 🛠️ Tecnologías

- ⚛️ React 19
- 🎨 Tailwind CSS
- ⚡ Vite
- 🧪 Jest + Testing Library
- 🔄 GitHub Actions
- ▲ Vercel

## 🚀 Inicio Rápido

### Instalación

```bash
npm install
```

### Desarrollo

```bash
npm run dev
```

### Ejecutar Tests

```bash
npm test
```

### Ejecutar Tests con Cobertura

```bash
npm run test:coverage
```

### Build de Producción

```bash
npm run build
```

## 📁 Estructura del Proyecto

```
├── .github/
│   └── workflows/
│       ├── ci.yml          # Workflow de CI (tests en PR)
│       └── deploy.yml      # Workflow de deploy a producción
├── src/
│   ├── components/
│   │   ├── Calculator.jsx  # Calculadora simple
│   │   ├── Counter.jsx     # Contador con botones
│   │   ├── Navigator.jsx   # Navegación entre páginas
│   │   └── Toggle.jsx      # Botones toggle
│   ├── App.jsx            # Componente principal
│   ├── main.jsx           # Entry point
│   └── index.css          # Estilos con Tailwind
├── test/
│   ├── __mocks__/
│   │   └── fileMock.js
│   ├── App.test.jsx
│   ├── Calculator.test.jsx
│   ├── Counter.test.jsx
│   ├── Navigator.test.jsx
│   ├── Toggle.test.jsx
│   └── setupTests.js
└── ...
```

## 🔄 Flujo de CI/CD

### Flujo de Trabajo

1. **Desarrollo**: Trabaja en la rama `developer`
2. **Push**: Al hacer push a `developer`, se ejecutan los tests
3. **Pull Request**: Crea un PR de `developer` a `main`
4. **Verificación**: GitHub Actions ejecuta:
   - ✅ Tests unitarios con Jest
   - ✅ Linting con ESLint
   - ✅ Build de la aplicación
   - ✅ Deploy Preview en Vercel
5. **Merge**: Si todo pasa, puedes mergear a `main`
6. **Producción**: Al mergear, se despliega automáticamente a producción

### Configuración de GitHub Actions

Los workflows están en `.github/workflows/`:
- `ci.yml`: Se ejecuta en push a `developer` y PRs a `main`
- `deploy.yml`: Se ejecuta cuando se mergea a `main`

## ⚙️ Configuración de Vercel

### Paso 1: Crear Proyecto en Vercel

1. Ve a [vercel.com](https://vercel.com) e inicia sesión
2. Importa tu repositorio de GitHub
3. Vercel detectará automáticamente que es un proyecto Vite

### Paso 2: Obtener Tokens

1. **VERCEL_TOKEN**: Ve a Settings > Tokens y crea uno nuevo
2. **VERCEL_ORG_ID**: Está en Settings > General (Team ID o User ID)
3. **VERCEL_PROJECT_ID**: Está en Project Settings > General

### Paso 3: Configurar Secrets en GitHub

Ve a tu repositorio en GitHub:
1. Settings > Secrets and variables > Actions
2. Añade los siguientes secrets:
   - `VERCEL_TOKEN`
   - `VERCEL_ORG_ID`
   - `VERCEL_PROJECT_ID`

## 🧪 Tests

Los tests cubren:
- Renderizado correcto de componentes
- Interacciones de usuario (clicks, inputs)
- Estados de la aplicación
- Funciones puras (suma, resta, multiplicación)

### Ejecutar tests específicos

```bash
# Solo tests del contador
npm test -- Counter

# Solo tests de la calculadora
npm test -- Calculator
```

## 📝 Scripts Disponibles

| Comando | Descripción |
|---------|-------------|
| `npm run dev` | Inicia servidor de desarrollo |
| `npm run build` | Genera build de producción |
| `npm run preview` | Preview del build local |
| `npm run lint` | Ejecuta ESLint |
| `npm test` | Ejecuta tests con Jest |
| `npm run test:coverage` | Tests con reporte de cobertura |
| `npm run test:ci` | Tests para CI (sin watch) |

## 🔗 Links

- [Documentación de Vite](https://vite.dev/)
- [Documentación de React](https://react.dev/)
- [Documentación de Tailwind CSS](https://tailwindcss.com/)
- [Documentación de Jest](https://jestjs.io/)
- [GitHub Actions](https://docs.github.com/en/actions)
- [Vercel](https://vercel.com/docs)

## 📄 Licencia

MIT
