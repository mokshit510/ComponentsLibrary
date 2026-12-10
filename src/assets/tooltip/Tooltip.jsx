
import { useState, useRef, useEffect } from "react"
import "./Tooltip.css"

export default function Tooltip({
    children = "no title",
    description = "no description",
    type = "dark",
    color = null
}) {
    const [visible, setVisible] = useState(false)
    const [arrowLeft, setArrowLeft] = useState("50%")

    const triggerRef = useRef(null)
    const tooltipRef = useRef(null)

    const TOOLTIP_THEMES = {
        dark: {
            default: { bg: "#262626", title: "#FFFFFF", text: "#C7C7C7" },
            blue: { bg: "#1E40AF", title: "#FFFFFF", text: "#E8EDFF" },
            pink: { bg: "#A9229B", title: "#FFFFFF", text: "#FFE9FD" },
            green: { bg: "#47AA5D", title: "#FFFFFF", text: "#E3FFE9" },
        },
        light: {
            default: { bg: "#FFFFFF", title: "#111827", text: "#6B7280" },
            blue: { bg: "#E0E7FF", title: "#1E40AF", text: "#1C51B9" },
            pink: { bg: "#FFF3FC", title: "#A9229B", text: "#C7369E" },
            green: { bg: "#E7FFF3", title: "#137A2A", text: "#3C8C4E" },
        },
    }

    const typeThemes = TOOLTIP_THEMES[type] ?? TOOLTIP_THEMES.dark
    const theme = typeThemes[color ?? "default"] ?? typeThemes.default

    useEffect(() => {
        if (!visible || !triggerRef.current || !tooltipRef.current) return

        const trigger = triggerRef.current.getBoundingClientRect()
        const tooltip = tooltipRef.current.getBoundingClientRect()

        const triggerCenter = trigger.left + trigger.width / 2
        const arrowPosition = triggerCenter - tooltip.left

        const safePosition = Math.max(
            12,
            Math.min(arrowPosition, tooltip.width - 12)
        )

        setArrowLeft(`${safePosition}px`)
    }, [visible])

    return (
        <div className="tooltip-wrapper">
            {visible && (
                <div
                    ref={tooltipRef}
                    className="tooltip"
                    style={{
                        backgroundColor: theme.bg,
                        "--arrow-left": arrowLeft
                    }}
                >
                    <div
                        className="tooltip-icon"
                        style={{ color: theme.text }}
                        aria-hidden="true"
                    >
                        <svg width="20" height="20" viewBox="0 0 24 24"
                            fill="none" stroke="currentColor"
                            strokeWidth="1.8" strokeLinecap="round"
                            strokeLinejoin="round">
                            <path d="M16 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10l6-6V5a2 2 0 0 0-2-2z" />
                            <path d="M15 21v-6h6" />
                        </svg>
                    </div>

                    <div className="tooltip-content">
                        <h3 style={{ color: theme.title }}>
                            {children}
                        </h3>
                        <p style={{ color: theme.text }}>
                            {description}
                        </p>
                    </div>

                    <button
                        className="tooltip-close"
                        onClick={() => setVisible(false)}
                        aria-label="Close tooltip"
                        style={{ color: theme.text }}
                    >
                        &times;
                    </button>

                    <span
                        className="tooltip-arrow"
                        style={{ background: theme.bg }}
                    />
                </div>
            )}

            <h4
                ref={triggerRef}
                onClick={() => setVisible(true)}
            >
                {children}
            </h4>
        </div>
    )
}
