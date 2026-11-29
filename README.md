# Portafolio · Jesús Antonio Aguilar Corrales

Portafolio personal en español e inglés. Sitio estático con HTML, CSS y JavaScript, sin frameworks ni paso de compilación.

Publicado en GitHub Pages: https://jesusantonioaguilardev.github.io/portafolio/

## Estructura

```
index.html        contenido en español (el texto base del sitio)
css/styles.css    estilos, colores y tamaños en variables de :root
js/main.js        traducción al inglés, menú en celular y barra superior
img/              capturas de los proyectos (WebP) y favicon
conceptos/        sitios de muestra para negocios ficticios (Raíz, Brisa y Mezquite)
```

El cielo estrellado del inicio y del contacto se dibuja en `js/main.js` sobre los `<canvas class="sky">`;
respeta la preferencia de movimiento reducido del sistema.

## Cómo editar

- **Texto en español:** directamente en `index.html`.
- **Texto en inglés:** en el objeto `EN` de `js/main.js`. Cada clave corresponde a un atributo `data-i18n` del HTML
  (o `data-i18n-alt` para el texto alternativo de las imágenes).
- **Agregar un proyecto:** copia un bloque `<article class="project">` en `index.html`, agrega la captura en `img/`
  y sus textos en inglés en `js/main.js`.
- El idioma se puede abrir directo con `?lang=en`; la elección se recuerda en el navegador.
- **Después de cambiar `css/styles.css` o `js/main.js`**, sube el número de `?v=` en sus enlaces de `index.html`
  para que los navegadores descarguen la versión nueva y no usen la guardada.

## Ver en local

```
python -m http.server 8790
```

y abre http://localhost:8790.
