# Sistema de Monitoreo de Estudiantes# [AdminLTE - Bootstrap 5 Admin Dashboard](https://adminlte.io)



Sistema web educativo desarrollado sobre AdminLTE v4 para el seguimiento y gestión de notas académicas de estudiantes.[![npm version](https://img.shields.io/npm/v/admin-lte/latest.svg)](https://www.npmjs.com/package/admin-lte)

[![Packagist](https://img.shields.io/packagist/v/almasaeed2010/adminlte.svg)](https://packagist.org/packages/almasaeed2010/adminlte)

## Descripción[![cdn version](https://data.jsdelivr.com/v1/package/npm/admin-lte/badge)](https://www.jsdelivr.com/package/npm/admin-lte)

[![Discord Invite](https://img.shields.io/badge/discord-join%20now-green)](https://discord.gg/jfdvjwFqfz)

Este proyecto es un sistema de gestión educativa que permite:[![Netlify Status](https://api.netlify.com/api/v1/badges/1277b36b-08f3-43fa-826a-4b4d24614b3c/deploy-status)](https://app.netlify.com/sites/adminlte-v4/deploys)



- **Dashboard Principal**: Vista general de estadísticas estudiantiles**AdminLTE** is a fully responsive administration template. Based on **[Bootstrap 5](https://getbootstrap.com/)** framework and also the JavaScript plugins.

- **Gestión de Estudiantes**: Lista completa de estudiantes con fotos e informaciónHighly customizable and easy to use. Fits many screen resolutions from small mobile devices to large desktops.

- **Sistema de Notas**: Ingreso y análisis de calificaciones

- **Gestión de Períodos**: Seguimiento de cuatro períodos académicos## What's New in v4.0.0-rc5

- **Análisis Académico**: Dashboards con gráficos y estadísticas

**Latest Release with Major Dependency Updates & Security Fixes** - Fresh improvements for better development experience:

## Estructura del Proyecto

- **Major Dependency Updates** - 17+ npm packages updated to latest versions

```- **Security Enhancements** - Fixed 2 critical vulnerabilities (axios DoS, form-data random function)

dist/- **Latest Tooling** - Updated to TypeScript 5.9.3, ESLint 9.37.0, Astro 5.14.4, and more

├── index.html                 # Dashboard principal- **Bootstrap 5.3.8** - Updated to the latest stable Bootstrap release

├── estudiantes/- **ESLint 9.x Compatibility** - Removed deprecated `.eslintignore` file

│   └── lista.html            # Gestión de estudiantes- **Zero Vulnerabilities** - All security issues resolved

├── notas/

│   ├── dashboard.html        # Análisis de notas**Key Improvements:**

│   └── ingreso.html          # CRUD de calificaciones- ✅ All dependencies updated to their absolute latest versions

├── periodos/- ✅ Two major version bumps: cross-env 10.x and eslint-config-xo-typescript 9.x

│   ├── primero.html          # Primer período- ✅ Enhanced security with vulnerability fixes

│   ├── segundo.html          # Segundo período- ✅ Cleaner linting without deprecation warnings

│   ├── tercero.html          # Tercer período- ✅ Production-ready with enhanced stability

│   └── cuarto.html           # Cuarto período- ✅ Faster builds with latest Rollup, Sass, and Terser

├── assets/

│   └── img/                  # Imágenes de estudiantes y logos**Install the latest:**

├── css/```bash

│   └── adminlte.css          # Estilos principalesnpm install admin-lte@4.0.0-rc5

└── js/```

    └── adminlte.js           # Funcionalidad JavaScript

```See the [CHANGELOG.md](CHANGELOG.md) for complete details.



## Características Técnicas## Looking for Premium Templates?



- **Framework**: AdminLTE v4 con Bootstrap 5AdminLTE.io just opened a new premium templates page. Hand picked to ensure the best quality and the most affordable

- **Gráficos**: Chart.js para visualizacionesprices. Visit <https://adminlte.io/premium> for more information.

- **Iconos**: Bootstrap Icons

- **Fuentes**: Source Sans 3!["AdminLTE Presentation"](https://adminlte.io/AdminLTE3.png "AdminLTE Presentation")

- **Responsive**: Adaptable a dispositivos móviles

**AdminLTE** has been carefully coded with clear comments in all of its JS, SCSS and HTML files.

## FuncionalidadesSCSS has been used to increase code customizability.



### Dashboard Principal## Quick start

- Estadísticas de estudiantes activos

- Promedio general de notas### Development

- Gráficos de rendimiento académico

- Acceso rápido a todas las seccionesTo start developing with AdminLTE:



### Gestión de Estudiantes1. **Install dependencies:** `npm install`

- Lista completa con fotos2. **Start development server:** `npm start` *(opens browser at http://localhost:3000)*

- Filtros de búsqueda3. **Start coding!** Files auto-compile and refresh on changes

- Información académica individual

- Modal para agregar nuevos estudiantes### Production Build



### Sistema de NotasTo build for production:

- Ingreso de calificaciones por materia

- Análisis estadístico de rendimiento1. **Full production build:** `npm run production` *(includes linting and optimization)*

- Identificación de estudiantes en riesgo2. **Quick build:** `npm run build` *(faster for development/testing)*

- Dashboard con métricas educativas

### Available Scripts

### Períodos Académicos

- Seguimiento por trimestres- `npm start` - Start development server with file watching

- Estados: Completado, En progreso, Planificado- `npm run build` - Build all assets for development

- Cronogramas y progreso por materia- `npm run production` - Full production build with linting and bundlewatch

- `npm run lint` - Run all linters (JS, CSS, docs, lockfile)

## Instalación- `npm run css` - Build CSS only

- `npm run js` - Build JavaScript only

1. Descargar o clonar el proyecto

2. Servir desde un servidor web local## Browser Support

3. Abrir `dist/index.html` en el navegador

AdminLTE supports all modern browsers with the latest Bootstrap 5.3.7:

## Uso- Chrome (latest)

- Firefox (latest)

El sistema funciona completamente del lado del cliente con datos simulados. Para implementar funcionalidad real, integrar con:- Safari (latest)

- Edge (latest)

- Base de datos para persistencia

- API backend para operaciones CRUD## Platform Support

- Sistema de autenticación

- Módulo de reportes en PDFAdminLTE v4 build scripts work cross-platform:

- **Windows** - Command Prompt, PowerShell, Git Bash

## Créditos- **macOS** - Terminal, iTerm2

- **Linux** - Bash, Zsh, and other Unix shells

- Base: AdminLTE v4 por [AdminLTE.io](https://adminlte.io)

- Adaptación educativa: Sistema personalizado para gestión académicaAll npm scripts use cross-platform utilities to ensure consistent behavior across different operating systems.

## Security & Production Deployment

### Important Security Notice

AdminLTE is a **UI template** - when deploying to production, follow these critical guidelines:

**What to Deploy:**
- Only compiled production assets: `dist/js/adminlte.min.js` and `dist/css/adminlte.min.css`
- Your application-specific files

**What NOT to Deploy:**
- `node_modules/` directory
- Demo/example HTML files (index.html, index2.html, index3.html, etc.)
- Source files (`src/` directory)
- Development configuration files

**CVE-2021-36471 Notice:**
This CVE is **disputed** and does not represent a vulnerability in AdminLTE. It refers to demo pages being accessible when developers incorrectly deploy example files to production. AdminLTE v4 has a clear separation between development demos and production assets. See [SECURITY.md](SECURITY.md) for complete details.

**Production Build:**
```bash
npm run production  # Builds optimized assets in dist/
```

For detailed security guidelines, authentication requirements, and best practices, see [SECURITY.md](SECURITY.md).

## Sponsorship

Support AdminLTE development by becoming a sponsor or donor.

<p align="center">
  <a href="https://github.com/sponsors/danny007in">
    <img src="https://img.shields.io/static/v1?label=Sponsor&message=%E2%9D%A4&logo=GitHub&color=%23fe8e86" alt="Sponsor on GitHub" />
  </a>
  &nbsp;&nbsp;
  <a href="https://www.paypal.me/daniel007in">
    <img src="https://img.shields.io/static/v1?label=Donate&message=%E2%9D%A4&logo=PayPal&color=%2300457C" alt="Donate via PayPal" />
  </a>
</p>

## Our Sponsors

<p align="center">
  <a href="https://github.com/spizzo14"><img src="https://unavatar.io/github/spizzo14?fallback=https%3A%2F%2Fraw.githubusercontent.com%2FJamesIves%2Fgithub-sponsors-readme-action%2Fdev%2F.github%2Fassets%2Fplaceholder.png" width="50" height="50" alt="User avatar: spizzo14" loading="lazy" /></a>&nbsp;&nbsp;
  <a href="https://github.com/tomhappyblock"><img src="https://unavatar.io/github/tomhappyblock?fallback=https%3A%2F%2Fraw.githubusercontent.com%2FJamesIves%2Fgithub-sponsors-readme-action%2Fdev%2F.github%2Fassets%2Fplaceholder.png" width="50" height="50" alt="User avatar: tomhappyblock" loading="lazy" /></a>&nbsp;&nbsp;
  <a href="https://github.com/stefanmorderca"><img src="https://unavatar.io/github/stefanmorderca?fallback=https%3A%2F%2Fraw.githubusercontent.com%2FJamesIves%2Fgithub-sponsors-readme-action%2Fdev%2F.github%2Fassets%2Fplaceholder.png" width="50" height="50" alt="User avatar: stefanmorderca" loading="lazy" /></a>&nbsp;&nbsp;
  <a href="https://github.com/tito10047"><img src="https://unavatar.io/github/tito10047?fallback=https%3A%2F%2Fraw.githubusercontent.com%2FJamesIves%2Fgithub-sponsors-readme-action%2Fdev%2F.github%2Fassets%2Fplaceholder.png" width="50" height="50" alt="User avatar: tito10047" loading="lazy" /></a>&nbsp;&nbsp;
  <a href="https://github.com/sitchi"><img src="https://unavatar.io/github/sitchi?fallback=https%3A%2F%2Fraw.githubusercontent.com%2FJamesIves%2Fgithub-sponsors-readme-action%2Fdev%2F.github%2Fassets%2Fplaceholder.png" width="50" height="50" alt="User avatar: sitchi" loading="lazy" /></a>&nbsp;&nbsp;
  <a href="https://github.com/npreee"><img src="https://unavatar.io/github/npreee?fallback=https%3A%2F%2Fraw.githubusercontent.com%2FJamesIves%2Fgithub-sponsors-readme-action%2Fdev%2F.github%2Fassets%2Fplaceholder.png" width="50" height="50" alt="User avatar: npreee" loading="lazy" /></a>&nbsp;&nbsp;
  <a href="https://github.com/isaacmorais"><img src="https://unavatar.io/github/isaacmorais?fallback=https%3A%2F%2Fraw.githubusercontent.com%2FJamesIves%2Fgithub-sponsors-readme-action%2Fdev%2F.github%2Fassets%2Fplaceholder.png" width="50" height="50" alt="User avatar: isaacmorais" loading="lazy" /></a>&nbsp;&nbsp;
</p>

<p align="center">
  <a href="https://github.com/sponsors/danny007in">Your avatar here? Become a sponsor</a>
</p>

## Contributing

- Highly welcome.
- For your extra reference check [AdminLTE v4 Contribution Guide](https://github.com/ColorlibHQ/AdminLTE#contributing)
- First thing first, you should have bit knowledge about NodeJS.
- Github Knowledge.
- Install NodeJS LTS version.
- Clone this Repository to your machine and change to `master` branch.
- Go to Cloned Folder.
- In cli/bash run `npm install` it will install dependency from `package.json`.
- After installation completes, run `npm start`
- Cool, Send your changes in PR to `master` branch.


## License

AdminLTE is an open source project by [AdminLTE.io](https://adminlte.io) that is licensed under [MIT](https://opensource.org/licenses/MIT).
AdminLTE.io reserves the right to change the license of future releases.

## Image Credits

- [Pixeden](http://www.pixeden.com/psd-web-elements/flat-responsive-showcase-psd)
- [Graphicsfuel](https://www.graphicsfuel.com/2013/02/13-high-resolution-blur-backgrounds/)
- [Pickaface](https://pickaface.net/)
- [Unsplash](https://unsplash.com/)
- [Uifaces](http://uifaces.com/)
- [Unavatar](https://unavatar.io/)