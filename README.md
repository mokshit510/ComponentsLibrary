# ComponentsLibrary

A reusable React UI component library built with React 19 and Vite.

## Tech Stack

- **React 19** (`react`, `react-dom`)
- **Vite 8** with `@vitejs/plugin-react` and `babel-plugin-react-compiler`
- **ESLint 10** (`eslint`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`)

## Getting Started

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

## Available Scripts

| Script | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server with HMR |
| `npm run build` | Build the production bundle into `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint across the workspace |

## Project Structure

```text
src/
├── assets/
│   ├── badges/
│   │   ├── Badges.jsx
│   │   └── Badges.css
│   ├── banners/
│   │   ├── Banners.jsx
│   │   └── Banners.css
│   ├── cards/
│   │   ├── Cards.jsx
│   │   └── Cards.css
│   ├── tertimonials/
│   │   ├── Tertimonial.jsx
│   │   └── Tertimonial.css
│   ├── toast/
│   │   ├── Toast.jsx
│   │   └── Toast.css
│   └── tooltip/
│       ├── Tooltip.jsx
│       └── Tooltip.css
├── image/
│   ├── success.png
│   ├── error.png
│   ├── warning.png
│   └── neutral.png
├── App.jsx
├── App.css
├── index.css
└── main.jsx
```

## Components

### `Badges` (`src/assets/badges/Badges.jsx`)

Renders a styled badge label.

- **Props:**
  - `children`: Badge text/content
  - `shape` (default `"square"`): `"square"` | `"pill"`
  - `color` (default `"grey"`): `"grey"` | `"red"` | `"yellow"` | `"green"` | `"blue"` | `"indigo"` | `"purple"` | `"pink"`

```jsx
import Badges from "./assets/badges/Badges"

<Badges shape="pill" color="blue">Badge</Badges>
```

### `Banners` (`src/assets/banners/Banners.jsx`)

Renders a notification banner with a status icon, heading, and optional body text.

- **Props:**
  - `variant` (default `"success"`): `"success"` | `"error"` | `"warning"` | `"neutral"`
  - `children` (optional): Additional description rendered inside `<p>`

```jsx
import Banners from "./assets/banners/Banners"

<Banners variant="success">
  Your changes have been saved.
</Banners>
```

### In Progress / Scaffolded

The following component files are currently scaffolded under `src/assets/` and awaiting implementation:

- `Cards` (`src/assets/cards/Cards.jsx`)
- `Tertimonial` (`src/assets/tertimonials/Tertimonial.jsx`)
- `Toast` (`src/assets/toast/Toast.jsx`)
- `Tooltip` (`src/assets/tooltip/Tooltip.jsx`)
