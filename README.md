# ¿Puedes construir una App de Quiz completa en solo 3 horas?

**El desafío comienza ahora.**

## Descripción corta

Taller intensivo de 3 horas donde los estudiantes construirán desde cero una aplicación de quiz interactiva completa utilizando únicamente **HTML, CSS y JavaScript vanilla**.

**Objetivo:** Desarrollar habilidades de construcción de aplicaciones web al implementar manejo de estado, manipulación del DOM, eventos, feedback visual, temporizadores y pantallas dinámicas en una app funcional.

---

## 🎯 Qué vas a construir

Una aplicación de quiz que:

- Muestra una pantalla de inicio con descripción y botón "Comenzar"
- Presenta preguntas de opción múltiple en formato de tarjeta
- Colorea las respuestas en verde/rojo según si son correctas o incorrectas
- Muestra la respuesta correcta después de seleccionar
- Lleva un puntaje (+1 por correcta)
- Tiene un temporizador de 60 segundos por pregunta (si se acaba el tiempo, se pasa a la siguiente y se resta 1 punto)
- Al final muestra el puntaje total y un resumen de todas las respuestas
- Permite reiniciar el quiz

## 📁 Archivos iniciales

Este repositorio contiene solo los archivos vacíos para que **tú los construyas**:

- `index.html` — Estructura básica
- `style.css` — Estilos (empieza con un reset opcional)
- `script.js` — Lógica de la aplicación

## ⏱️ Estructura sugerida del taller (3 horas)

| Tiempo     | Actividad                          | Meta |
|------------|------------------------------------|------|
| 0:00 - 0:30 | Introducción + estructura HTML     | Pantalla de inicio |
| 0:30 - 1:15 | Lógica básica del quiz             | Mostrar preguntas y respuestas |
| 1:15 - 2:00 | Feedback visual + puntaje          | Colores verde/rojo + score |
| 2:00 - 2:30 | Temporizador + resultados          | Timer + pantalla final |
| 2:30 - 3:00 | Pulido + pruebas + extras          | Estilos y mejoras |

## 📋 Requisitos mínimos

1. Pantalla inicial con botón de inicio
2. Preguntas como tarjetas con botones de respuesta
3. Feedback visual inmediato (verde = correcta, rojo = incorrecta)
4. Mostrar cuál era la respuesta correcta
5. Sistema de puntaje
6. Pantalla de resultados con resumen
7. (Opcional pero recomendado) Temporizador de 60 segundos por pregunta

## 💡 Consejos para el taller

- Empieza por la estructura HTML y las pantallas estáticas
- Usa un array de objetos para las preguntas
- Controla el estado con variables (pregunta actual, puntaje, respuestas)
- Usa `innerHTML` o `createElement` para renderizar dinámicamente
- No tengas miedo de experimentar — el objetivo es **construir**

## 🎨 Referencia visual

Puedes inspirarte en estos diseños (o crear el tuyo):

![Pantalla de inicio](assets/inicio.jpg)

![Pantalla de pregunta](assets/pregunta.jpg)

![Pantalla de feedback](assets/feedback.jpg)

![Pantalla de resultados](assets/resultados.jpg)

## 🚀 Cómo empezar

1. Clona o descarga este repositorio
2. Abre `index.html` en tu navegador
3. ¡Empieza a construir!

```bash
# Si usas Live Server en VS Code o similar, ábrelo directamente
```

## 📝 Preguntas de ejemplo (puedes usarlas o crear las tuyas)

```javascript
const quizData = [
  {
    question: "¿Qué significa HTML?",
    options: ["Hyper Text Markup Language", "High Text Machine Language", "Hyperlinks Text Markup Language", "Home Tool Markup Language"],
    correct: 0
  },
  {
    question: "¿Cuál es el lenguaje principal para dar estilo a las páginas web?",
    options: ["JavaScript", "CSS", "HTML", "Python"],
    correct: 1
  }
  // Agrega más...
];
```

---

**¿Lo lograrás? El reloj corre. Construye, prueba y mejora tu Quiz App.**

Creado para taller de estudiantes.