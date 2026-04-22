# Cronómetro & Cuenta Regresiva

Aplicación web de una sola página con dos modos accesibles mediante pestañas.

## Funcionalidades

### Cronómetro
- Formato `HH:MM:SS.ms` con precisión de milisegundos.
- Botón **Start** inicia y cambia a **Stop** para pausar.
- Botón **Clear** reinicia a cero.

### Cuenta Regresiva
- Ingresa horas, minutos y segundos antes de iniciar.
- Botón **Start** → **Pause** → **Resume** para controlar.
- **Reset** vuelve a los inputs.
- Al llegar a cero: alerta visual parpadeante + sonido de alarma (Web Audio API, sin archivos externos).

## Uso

Abre `index.html` en cualquier navegador moderno (Chrome, Firefox, Safari, Edge).
No requiere servidor ni instalación.

## Estructura

```
stopwatch-JS/
├── index.html   — Estructura semántica con roles ARIA
├── style.css    — Diseño oscuro responsivo, Space Mono para dígitos
├── script.js    — Lógica vanilla JS con requestAnimationFrame
└── README.md
```

## Tecnologías

- HTML5 semántico
- CSS3 (custom properties, flexbox, animaciones)
- JavaScript ES6+ (sin frameworks)
- Google Fonts: Space Mono, Inter
- Web Audio API para la alarma
