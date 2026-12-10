# ComponentsLibrary

A reusable React UI component library and interactive showcase built with React 19 and Vite by Mokshit Kumar Verma.

## Tech Stack

- **React 19** (`react`, `react-dom`)
- **Vite 8** with `@vitejs/plugin-react`, `@rolldown/plugin-babel`, and `babel-plugin-react-compiler`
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
│   ├── neutral.png
│   └── pfp.jpg
├── App.jsx
├── App.css
├── index.css
└── main.jsx
```

## Components

The root application ([src/App.jsx](src/App.jsx)) renders an interactive showcase for every component below.

### `Badges` (`src/assets/badges/Badges.jsx`)

Compact status tags with configurable shape and color themes.

- **Props:**
  - `children`: Badge label content
  - `shape` (default `"square"`): `"square"` | `"pill"`
  - `color` (default `"grey"`): `"grey"` | `"red"` | `"yellow"` | `"green"` (square) | `"blue"` | `"indigo"` | `"purple"` | `"pink"`

```jsx
import Badges from "./assets/badges/Badges"

<Badges shape="pill" color="blue">Badge</Badges>
```

### `Banners` (`src/assets/banners/Banners.jsx`)

Contextual callout banner with a status icon, heading, and optional description.

- **Props:**
  - `variant` (default `"success"`): `"success"` | `"warning"` | `"error"` | `"neutral"`
  - `children` (optional): Description rendered inside `<p>`

```jsx
import Banners from "./assets/banners/Banners"

<Banners variant="success">
  Your changes have been saved and published to production.
</Banners>
```

### `Cards` (`src/assets/cards/Cards.jsx`)

Feature card with an elevated top icon badge, heading, and body copy.

- **Props:**
  - `title` (default `"no title"`): Card heading
  - `children` (default `"no description"`): Card body content

```jsx
import Cards from "./assets/cards/Cards"

<Cards title="Easy Deployment">
  Ac tincidunt sapien vehicula erat auctor pellentesque rhoncus.
</Cards>
```

### `Tertimonial` (`src/assets/tertimonials/Tertimonial.jsx`)

Customer testimonial section supporting both a portrait-image layout and a brand-only layout when `imgSrc` is omitted or `null`.

- **Props:**
  - `children`: Testimonial quote text (used when `imgSrc` is provided)
  - `campanyName`: Company or brand name
  - `imgSrc` (default `null`): Imported image or image URL
  - `authDes`: Object `{ name, role }` displayed when `imgSrc` is provided

```jsx
import Tertimonial from "./assets/tertimonials/Tertimonial"
import pfp from "./image/pfp.jpg"

<Tertimonial
  imgSrc={pfp}
  campanyName="Workcation"
  authDes={{ name: "May Andersons", role: "CTO" }}
>
  Customer quote goes here.
</Tertimonial>
```

### `Tooltip` (`src/assets/tooltip/Tooltip.jsx`)

Click-to-toggle popover tooltip with dynamic arrow positioning and `dark` / `light` color themes.

- **Props:**
  - `children` (default `"no title"`): Trigger label and tooltip heading
  - `description` (default `"no description"`): Tooltip body text
  - `type` (default `"dark"`): `"dark"` | `"light"`
  - `color` (default `null`): `null` | `"blue"` | `"pink"` | `"green"`

```jsx
import Tooltip from "./assets/tooltip/Tooltip"

<Tooltip type="dark" color="blue" description="Helpful tooltip details.">
  Dark Blue
</Tooltip>
```

### `Toast` (`src/assets/toast/Toast.jsx`)

Fixed-position notification alert that slides in at the top of the viewport and auto-dismisses after 3 seconds.

- **Props:**
  - `variant` (default `"success"`): `"success"` | `"warning"` | `"error"` | `"neutral"`
  - `children` (default `null`): Optional alert message

```jsx
import Toast from "./assets/toast/Toast"

<Toast variant="success">Your work has been saved.</Toast>
```
