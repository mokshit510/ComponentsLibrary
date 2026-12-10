import { useState } from "react"
import Badges from "./assets/badges/Badges"
import Banners from "./assets/banners/Banners"
import Cards from "./assets/cards/Cards"
import Tertimonial from "./assets/tertimonials/Tertimonial"
import Toast from "./assets/toast/Toast"
import Tooltip from "./assets/tooltip/Tooltip"
import pfp from "./image/pfp.jpg"
import "./App.css"

const SQUARE_BADGE_COLORS = ["grey", "red", "yellow", "green", "blue", "indigo", "purple", "pink"]
const PILL_BADGE_COLORS = ["grey", "red", "yellow", "blue", "indigo", "purple", "pink"]

const BANNER_ITEMS = [
  {
    variant: "success",
    message: "Your changes have been saved and published to production.",
  },
  {
    variant: "warning",
    message: "Your current plan is approaching its monthly request limit.",
  },
  {
    variant: "error",
    message: "Unable to connect to the server. Please review your credentials and try again.",
  },
  {
    variant: "neutral",
    message: "A new version of the component library is ready to install.",
  },
]

const TOAST_OPTIONS = [
  { variant: "success", label: "Show Success Toast", message: "Your work has been saved." },
  { variant: "warning", label: "Show Warning Toast", message: "Unsaved changes will expire soon." },
  { variant: "error", label: "Show Error Toast", message: "Something went wrong. Please retry." },
  { variant: "neutral", label: "Show Info Toast", message: "A new software update is available." },
]

export default function App() {
  const [activeToast, setActiveToast] = useState(null)

  const triggerToast = (variant, message) => {
    setActiveToast((prev) => ({ id: (prev?.id ?? 0) + 1, variant, message }))
  }

  return (
    <div className="app-shell">
      {activeToast && (
        <Toast key={activeToast.id} variant={activeToast.variant}>
          {activeToast.message}
        </Toast>
      )}

      <header className="topbar">
        <div className="topbar-inner">
          <a href="#top" className="brand-mark">
            <span className="brand-dot" aria-hidden="true" />
            <span>ComponentsLibrary</span>
          </a>

          <nav className="nav-links" aria-label="Component sections">
            <a href="#badges">Badges</a>
            <a href="#banners">Banners</a>
            <a href="#cards">Cards</a>
            <a href="#testimonials">Testimonials</a>
            <a href="#tooltips">Tooltips</a>
            <a href="#toast">Toast</a>
          </nav>
        </div>
      </header>

      <main id="top" className="showcase-main">
        <section className="hero">
          <span className="hero-eyebrow">React 19 + Vite Component Library</span>
          <h1>Reusable UI Components Showcase</h1>
          <p>
            Interactive preview of all reusable components located in{" "}
            <code>src/assets/</code>, covering status indicators, feedback banners,
            feature cards, testimonials, tooltips, and auto-dismissing toast alerts.
          </p>
        </section>

        <section id="badges" className="showcase-section">
          <div className="section-header">
            <div>
              <h2>Badges</h2>
              <p>Compact status pills and square tags configured via <code>shape</code> and <code>color</code> props.</p>
            </div>
            <span className="section-path">src/assets/badges/Badges.jsx</span>
          </div>

          <div className="variant-group">
            <h3 className="group-label">Square</h3>
            <div className="badge-row">
              {SQUARE_BADGE_COLORS.map((color) => (
                <Badges key={`square-${color}`} shape="square" color={color}>
                  Badge
                </Badges>
              ))}
            </div>
          </div>

          <div className="variant-group">
            <h3 className="group-label">Pill</h3>
            <div className="badge-row">
              {PILL_BADGE_COLORS.map((color) => (
                <Badges key={`pill-${color}`} shape="pill" color={color}>
                  Badge
                </Badges>
              ))}
            </div>
          </div>
        </section>

        <section id="banners" className="showcase-section">
          <div className="section-header">
            <div>
              <h2>Banners</h2>
              <p>Contextual callout banners supporting <code>success</code>, <code>warning</code>, <code>error</code>, and <code>neutral</code> variants.</p>
            </div>
            <span className="section-path">src/assets/banners/Banners.jsx</span>
          </div>

          <div className="banner-stack">
            {BANNER_ITEMS.map(({ variant, message }) => (
              <Banners key={variant} variant={variant}>
                {message}
              </Banners>
            ))}
          </div>
        </section>

        <section id="cards" className="showcase-section">
          <div className="section-header">
            <div>
              <h2>Cards</h2>
              <p>Elevated feature cards with an overlapping top icon badge, <code>title</code>, and body <code>children</code>.</p>
            </div>
            <span className="section-path">src/assets/cards/Cards.jsx</span>
          </div>

          <div className="cards-grid">
            <Cards title="Easy Deployment">
              Ac tincidunt sapien vehicula erat auctor pellentesque rhoncus. Et magna sit morbi lobortis.
            </Cards>
            <Cards title="Composable Primitives">
              Consistent props and clean CSS modules make every component straightforward to drop into any React view.
            </Cards>
          </div>
        </section>

        <section id="testimonials" className="showcase-section">
          <div className="section-header">
            <div>
              <h2>Testimonials</h2>
              <p>Customer quote layouts with optional portrait image (<code>imgSrc</code>), company name, and author metadata.</p>
            </div>
            <span className="section-path">src/assets/tertimonials/Tertimonial.jsx</span>
          </div>

          <div className="testimonials-stack">
            <div>
              <h3 className="group-label">With Portrait Image</h3>
              <Tertimonial
                imgSrc={pfp}
                campanyName="Workcation"
                authDes={{ name: "May Andersons", role: "CTO" }}
              >
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Nemo expedita voluptas culpa sapiente alias molestiae.
                Numquam corrupti in laborum sed rerum et corporis.
              </Tertimonial>
            </div>

            <div>
              <h3 className="group-label">Brand Only (No Image)</h3>
              <Tertimonial campanyName="Workcation" />
            </div>
          </div>
        </section>

        <section id="tooltips" className="showcase-section">
          <div className="section-header">
            <div>
              <h2>Tooltips</h2>
              <p>Click any trigger below to toggle its popover tooltip across <code>dark</code> and <code>light</code> themes.</p>
            </div>
            <span className="section-path">src/assets/tooltip/Tooltip.jsx</span>
          </div>

          <div className="tooltip-groups">
            <div>
              <h3 className="group-label">Dark Variants</h3>
              <div className="tooltip-row">
                <Tooltip type="dark" description="One-line overview of the default dark tooltip.">
                  Dark Default
                </Tooltip>
                <Tooltip type="dark" color="blue" description="Blue accent styling for informational hints.">
                  Dark Blue
                </Tooltip>
                <Tooltip type="dark" color="pink" description="Pink accent styling for highlights and tips.">
                  Dark Pink
                </Tooltip>
                <Tooltip type="dark" color="green" description="Green accent styling for positive guidance.">
                  Dark Green
                </Tooltip>
              </div>
            </div>

            <div>
              <h3 className="group-label">Light Variants</h3>
              <div className="tooltip-row">
                <Tooltip type="light" description="Clean light surface for bright application layouts.">
                  Light Default
                </Tooltip>
                <Tooltip type="light" color="blue" description="Soft indigo/blue tint for subtle callouts.">
                  Light Blue
                </Tooltip>
                <Tooltip type="light" color="pink" description="Soft pink tint for promotional or feature notes.">
                  Light Pink
                </Tooltip>
                <Tooltip type="light" color="green" description="Soft mint tint for confirmation guidance.">
                  Light Green
                </Tooltip>
              </div>
            </div>
          </div>
        </section>

        <section id="toast" className="showcase-section">
          <div className="section-header">
            <div>
              <h2>Toast</h2>
              <p>Fixed-position notification alerts that slide in and auto-dismiss after 3 seconds.</p>
            </div>
            <span className="section-path">src/assets/toast/Toast.jsx</span>
          </div>

          <div className="toast-controls">
            {TOAST_OPTIONS.map(({ variant, label, message }) => (
              <button
                key={variant}
                type="button"
                className={`toast-btn toast-btn--${variant}`}
                onClick={() => triggerToast(variant, message)}
              >
                {label}
              </button>
            ))}
          </div>

          <p className="toast-hint">
            Click any button above to trigger a live <code>&lt;Toast /&gt;</code> at the top of the viewport.
          </p>
        </section>
      </main>

      <footer className="showcase-footer">
        Built by Mokshit Kumar Verma &mdash; ComponentsLibrary &mdash; Built with React 19 &amp; Vite
      </footer>
    </div>
  )
}
