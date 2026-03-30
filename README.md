# Primer Proyecto Node.js

![NodeJS](https://img.shields.io/badge/Node.js-43853D?style=for-the-badge&logo=node.js&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-404D59?style=for-the-badge)
![EJS](https://img.shields.io/badge/EJS-A91E50?style=for-the-badge&logo=ejs&logoColor=white)
![Bootstrap](https://img.shields.io/badge/Bootstrap-563D7C?style=for-the-badge&logo=bootstrap&logoColor=white)

Una aplicación web base construida con **Node.js** y **Express**, utilizando **EJS** (Embedded JavaScript) como motor de plantillas. Este proyecto sirve como una plataforma introductoria para crear sitios web dinámicos renderizados del lado del servidor utilizando un conjunto de tecnologías modernas.

## 🚀 Características

- **Servidor Express**: Framework web rápido, flexible y minimalista para configurar enrutamiento y middleware.
- **Motor de Plantillas EJS**: Motor de vistas para generar etiquetado HTML con JavaScript puro, soportando inyección de contenido dinámico y componentes de UI reutilizables (partials).
- **Servicio de Archivos Estáticos**: Estructura organizada para archivos públicos como estilos CSS personalizados e imágenes.
- **Integración con Bootstrap**: Utiliza Bootstrap 5 (vía CDN) para la creación rápida de diseños responsivos y componentes de interfaz de usuario.
- **Registro de Solicitudes HTTP**: Configurado con `morgan` para estandarizar el registro de peticiones de manera directa.
- **Entorno de Desarrollo**: Configuración sencilla del flujo de desarrollo con `nodemon` para reinicios automáticos del servidor ante modificaciones de archivos.
- **Módulos ES**: Utiliza la sintaxis nativa de `import`/`export` de ES6 (`"type": "module"`).

## 📁 Estructura del Proyecto

```text
📂 NODEJS-FIRST-PROJECT
├── 📄 package.json          # Metadatos del proyecto y dependencias
├── 📄 package-lock.json
├── 📄 .gitignore            
├── 📂 node_modules/         # Paquetes de dependencias npm
└── 📂 src/                  # Directorio de código fuente
    ├── 📄 index.js          # Punto de entrada de la aplicación y configuración del servidor
    ├── 📂 routes/           # Lógica de enrutamiento de la aplicación
    │   └── 📄 index.js      # Definición de las rutas principales (/, /about, /contact)
    ├── 📂 views/            # Archivos de plantillas renderizables
    │   ├── 📄 index.ejs     # Vista de la página de inicio
    │   ├── 📄 about.ejs     # Vista de la página 'Acerca de'
    │   ├── 📄 contact.ejs   # Vista de la página de contacto
    │   └── 📂 partials/     # Componentes EJS reutilizables (head, navigation, footer)
    └── 📂 public/           # Archivos estáticos disponibles públicamente
        ├── 📂 css/          # Hojas de estilo personalizadas (main.css)
        └── 📂 img/          # Recursos de imágenes
```

## 🛠️ Tecnologías y Dependencias

**Núcleo**
- [Node.js](https://nodejs.org/) - Entorno de ejecución para JavaScript.
- [Express](https://expressjs.com/) - Framework web para manejar rutas y peticiones HTTP.
- [EJS](https://ejs.co/) - Motor de plantillas para renderizar HTML del lado del servidor.

**Frontend / UI**
- [Bootstrap 5](https://getbootstrap.com/) - Framework CSS para diseño responsivo.
- CSS Personalizado (`main.css`)

**Herramientas de Desarrollo**
- [Nodemon](https://nodemon.io/) - Utilidad de desarrollo para reiniciar automáticamente el servidor.
- [Morgan](https://www.npmjs.com/package/morgan) - Middleware registrador de solicitudes HTTP para Node.js.

## 🏁 Empezando

Para ejecutar este proyecto de manera local, sigue los siguientes pasos:

### Requisitos Previos

Asegúrate de tener instalados **Node.js** y **npm** en tu computadora.

### Instalación

1. **Clona el repositorio** (si aplica) o navega hasta el directorio del proyecto:
   ```bash
   cd NODEJS-FIRST-PROJECT
   ```

2. **Instala las dependencias del proyecto:**
   ```bash
   npm install
   ```
   Esto instalará todos los paquetes necesarios definidos en `package.json`.

### Ejecutando la Aplicación

Para iniciar el servidor en modo desarrollo (con recarga automática habilitada por nodemon), ejecuta:

```bash
npm run dev
```

El servidor comenzará a funcionar y podrás ver la salida de registros en tu terminal. Deberías ver un mensaje similar a:
`Server is running on port 3000`

### Visualizando la App

Abre tu navegador y dirígete a:
[http://localhost:3000](http://localhost:3000)

Puedes acceder a las distintas rutas configuradas en la aplicación:
- **Inicio:** `http://localhost:3000/`
- **Acerca de:** `http://localhost:3000/about`
- **Contacto:** `http://localhost:3000/contact`

## 📝 Licencia

Este proyecto se distribuye bajo la [Licencia ISC](https://opensource.org/licenses/ISC).
