# PulseX Stock App

Aplicación web responsiva para consultar acciones, ver gráficos simulados, revisar métricas clave, leer noticias recientes y guardar empresas en un portafolio personal.

## Ejecutar en local

```bash
npm install
npm start
```

Luego abre:

```text
http://localhost:4173
```

## Despliegue en Railway

Railway detecta `package.json` y ejecuta:

```bash
npm start
```

La app usa `process.env.PORT`, así que Railway puede asignar el puerto automáticamente.

## Archivos principales

- `index.html`: estructura de la aplicación.
- `styles.css`: sistema visual oscuro con acentos neón.
- `data.js`: datos simulados de acciones.
- `app.js`: interacción, búsqueda, gráficos y portafolio local.
- `server.js`: servidor Express para despliegue.
# PulseX-talent-portafolio
