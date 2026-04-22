
# Prompts utilizados

## Prompt 1 (prompt basico, sin estructura)
Quiero crear un cronómetro y cuenta regresiva con HTML, CSS y JavaScript.
Funcionalidades:

Cronómetro: start, stop, reset
Cuenta regresiva: ingresar tiempo y comenzar

Diseño: sencillo, centrado y fácil de usar (referencia: online-stopwatch.com y res/stopwatch.png).
Estructura en carpeta stopwatch-JS:

index.html
script.js
style.css

Debe ser responsivo.

## Prompt 2 (prompt estructurado tomado del prompt1)
# Contexto del proyecto
Crear una página web con un cronómetro y una cuenta regresiva usando HTML, CSS y JavaScript puro. El diseño debe guiarse por la página de referencia https://www.online-stopwatch.com/ y por la imagen `res/stopwatch.png`.

# Tarea a realizar
1. **Cronómetro:** botones Start, Stop y Reset. Mostrar tiempo en formato `HH:MM:SS`.
2. **Cuenta regresiva:** inputs para minutos y segundos, botones Start y Reset. Reproducir un sonido al llegar a cero.

# Criterios de aceptación
- Ambas funciones trabajan correctamente.
- Diseño centrado, limpio y responsivo, inspirado en la página y la imagen de referencia.
- Botones con efecto hover.
- Aviso visual y sonoro al terminar la cuenta regresiva.

# Restricciones
Solo HTML, CSS y JavaScript vanilla. Sin frameworks ni librerías externas.

# Archivos relevantes
Carpeta `stopwatch-JS/`:
- `index.html`
- `style.css`
- `script.js`

# Formato de entrega
Carpeta `stopwatch-JS/` lista para abrir desde `index.html` en el navegador.


## Promt Final

# Contexto del proyecto
Crea un proyecto web con cronómetro y cuenta regresiva usando HTML5, CSS3 y JavaScript vanilla. El diseño debe inspirarse en https://www.online-stopwatch.com/ y en la imagen de referencia `res/stopwatch.png`. La interfaz debe ser sencilla, centrada, atractiva, responsiva y fácil de usar.

# Tarea a realizar
Implementar dos funcionalidades en una misma página (visibles juntas o alternables mediante pestañas):

1. **Cronómetro:** botones Start, Stop y Reset. Mostrar el tiempo en formato `HH:MM:SS.ms`.
2. **Cuenta regresiva:** inputs para horas, minutos y segundos. Botones Start, Pause y Reset. Al llegar a cero, reproducir un sonido de alarma y mostrar un aviso visual.

# Criterios de aceptación
- Ambas funciones trabajan correctamente y con precisión.
- La cuenta regresiva valida los valores ingresados y notifica visual y sonoramente al finalizar.
- Layout centrado, tipografía grande y monoespaciada para los dígitos.
- Botones con estados hover/active y transiciones suaves.
- Diseño responsivo (móvil, tablet y escritorio).
- HTML semántico y código comentado de forma clara.

# Restricciones
No utilices ningún framework ni librería externa (ni React, Vue, Bootstrap, jQuery, etc.). Solo HTML, CSS y JavaScript puro. Se permite importar fuentes desde Google Fonts.

# Archivos relevantes
Todo el proyecto debe estar dentro de la carpeta `stopwatch-JS/`:
- `index.html`
- `style.css`
- `script.js`
- `sounds/` (opcional, para la alarma)

# Formato de entrega
- Carpeta `stopwatch-JS/` completa y funcional, lista para abrirse desde `index.html` en cualquier navegador moderno.
- Incluir un `README.md` con descripción breve e instrucciones de uso.
- Verificar manualmente que ambas funciones trabajen antes de la entrega.


## Chatbot utilizado
- **Nombre:** Claude
- **Modelo:** Claude Sonnet 4.6
- **Fecha:** 21 de abril de 2026

## Reflexión breve
El Prompt 1 funcionaba pero dejaba mucho a interpretación. El Prompt 2 ganó claridad al estructurarse en secciones. El Prompt Final añadió precisión técnica (formato de tiempo, validaciones, entrega).
