# 🔥 BRASA — Burgers & Smoke

Landing page de una hamburguesería premium **ficticia** de Villa Crespo, Buenos Aires:
hamburguesas smash, brisket ahumado 14 horas y pulled pork.

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38BDF8?logo=tailwindcss&logoColor=white)
![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)

## ✨ Funcionalidades

- **Pedido online**: los botones "Pedir ahora" y "+" suman productos a un panel lateral donde se cambian
  cantidades y se elige envío o retiro. El pedido se guarda en `localStorage` y se envía armado por **WhatsApp**.
- **Menú por categorías**: pestañas navegables con las flechas del teclado.
- **Ahumados**: selector de cortes con tiempo de cocción, temperatura y leña de cada uno.
- **Reloj del ahumador**: en el hero, cuenta en vivo las horas desde que se prendió "La Negra" a las 5:30.
- **Horarios**: indica si el local está abierto ahora y resalta el día de hoy.
- **Reservas**: formulario validado (los lunes está cerrado) que abre WhatsApp con la reserva.
- **Newsletter**: formulario con mensaje de confirmación.
- **Accesibilidad**: link "Saltar al contenido", HTML semántico y navegación por teclado.

## 🛠️ Stack

| Herramienta | Uso |
| --- | --- |
| [React 19](https://react.dev) | UI y estado (Context API para el pedido) |
| [Vite 8](https://vite.dev) | Dev server y build |
| [Tailwind CSS v4](https://tailwindcss.com) | Estilos, vía `@tailwindcss/vite` |
| [Lucide React](https://lucide.dev) | Íconos |

## 🚀 Cómo correrlo

Requisito: [Node.js](https://nodejs.org) (versión LTS reciente) y npm.

```bash
git clone <url-del-repo>
cd brasa-burguer

npm install
npm run dev       # http://localhost:5173
npm run build     # build de producción en /dist
npm run preview   # sirve el build localmente
```

## 📁 Estructura

```
brasa-burguer/
├── LICENSE
├── README.md
├── index.html                   # HTML base, fuentes y meta tags
├── package.json
├── vite.config.js               # Plugins de React y Tailwind
├── public/favicon.svg
└── src/
    ├── data/brasa.js            # Todo el contenido: productos, cortes, reseñas, horarios, promos
    ├── context/OrderContext.jsx # Estado del pedido (persistido en localStorage)
    ├── components/
    │   ├── ui/                  # Button, Photo, AddButton, SectionHeading, Stars, Logo, Toast, BrandIcons
    │   └── sections/            # Navbar, Hero, PromoStrip, Featured, MenuSection, Story,
    │                            # Smokehouse, Reviews, Visit, Footer, OrderDrawer
    ├── App.jsx                  # Arma la página con las secciones
    ├── main.jsx                 # Punto de entrada
    └── index.css                # Import de Tailwind + tokens de diseño (@theme)
```

## 🎨 Diseño

Todos los estilos están escritos con clases de Tailwind. `index.css` solo define los tokens de diseño:

**Paleta**

| Token | Color | |
| --- | --- | --- |
| `hollin` | `#16110E` | Fondo principal |
| `carbon` | `#211A16` | Superficies |
| `tizon` | `#2E2520` | Superficies elevadas / bordes |
| `brasa` | `#C4511C` | Color de acento |
| `llama` | `#EA8A3E` | Acento secundario / brillos |
| `crema` | `#F1E4CB` | Texto principal |
| `ceniza` | `#8E8174` | Texto secundario |

**Tipografías**: [Big Shoulders Display](https://fonts.google.com/specimen/Big+Shoulders+Display) para títulos
y [Schibsted Grotesk](https://fonts.google.com/specimen/Schibsted+Grotesk) para el texto.

**Animaciones**: `rise`, `plate`, `marquee`, `ember` y `bump`, disponibles como utilidades `animate-*`.

## ✏️ Personalizar el contenido

Productos, precios, cortes ahumados, reseñas, horarios y promos están centralizados en
[`src/data/brasa.js`](./src/data/brasa.js). Para adaptar la landing a otro
local alcanza con editar ese archivo.

## 📸 Créditos

- Fotos de [Unsplash](https://unsplash.com).
- BRASA es un negocio ficticio: teléfono, WhatsApp, dirección y redes sociales no son reales.

## 📄 Licencia

Distribuido bajo la licencia MIT. Ver [`LICENSE`](./LICENSE).

Hecho por **Cristian Andrada**.
