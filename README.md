# Web personal de Jorge Pérez Garralda

Web estática de una sola página con mi CV, pensada como portfolio profesional de perfil cloud y desarrollo.

**Web en producción:** https://jorge-perez-garralda.surge.sh

## Qué incluye

- Cabecera a pantalla completa con presentación y accesos directos a contacto, LinkedIn y GitHub.
- Secciones de experiencia laboral, educación (con línea de tiempo), tecnologías, competencias e idiomas.
- Escena 3D de fondo hecha con Three.js: un núcleo en wireframe, anillos orbitales y una red de nodos que se inclina con el ratón y gira con el scroll.
- Formulario de contacto que abre el cliente de correo del visitante con el mensaje ya preparado.
- Modo claro y oscuro automático según la configuración del dispositivo.
- Diseño adaptable a móvil y respeto de la preferencia de reducir movimiento: sin animación continua, y la escena 3D se omite si el dispositivo no soporta WebGL.

## Tecnologías

- HTML, CSS y JavaScript sin frameworks ni proceso de compilación.
- [Three.js](https://threejs.org/) r128, cargado desde cdnjs.
- Tipografías Sora e IBM Plex Sans, cargadas desde Google Fonts.
- Alojada en [Surge](https://surge.sh).

## Estructura

```
.
├── index.html   # Estructura y contenido
├── style.css    # Estilos, temas claro y oscuro, diseño adaptable
├── app.js       # Escena 3D y formulario de contacto
├── CNAME        # Dominio de Surge (lo escribe la propia herramienta)
└── .gitignore
```

El PDF del CV (`CV_Jorge_Perez_Garralda.pdf`) no está en el repositorio, porque contiene datos de contacto personales y se excluye con `.gitignore`. El botón "Descargar CV (PDF)" enlaza a ese archivo por nombre, así que debe estar en la misma carpeta que `index.html` al desplegar.

## Ejecutar en local

No hace falta instalar nada. Basta con abrir `index.html` en el navegador. Se necesita conexión a internet, porque Three.js y las tipografías se cargan desde CDN.

Si se prefiere un servidor local, desde la carpeta del proyecto:

```
python -m http.server 8000
```

y abrir http://localhost:8000.

## Despliegue

Requiere [Node.js](https://nodejs.org/) 18 o superior y la herramienta de Surge:

```
npm install --global surge
```

Primera publicación, indicando la carpeta y el dominio:

```
surge . jorge-perez-garralda.surge.sh
```

Surge guarda el dominio en el archivo `CNAME`, por lo que las siguientes publicaciones se hacen con:

```
surge . publish
```

## Limitaciones conocidas

- Al ser una web estática sin servidor, el formulario de contacto no envía el mensaje por sí mismo: abre el correo del visitante. Si no tiene un cliente de correo configurado, no ocurre nada.
- Three.js y las tipografías dependen de servicios externos, por lo que sin conexión la escena 3D y el tipo de letra no se cargan.

## Contacto

- LinkedIn: https://www.linkedin.com/in/jorge-perez-garralda
- GitHub: https://github.com/jpgarralda-sudo