import { useState, useEffect } from "react"
import './Toast.css'

const TOAST_THEMES = {
    success: { title: "Success", bgColor: "#ECFDF5", tColor: "#065F46", mColor: "#047857" },
    warning: { title: "Warning", bgColor: "#FFFBEB", tColor: "#92400E", mColor: "#B45309" },
    error: { title: "Error", bgColor: "#FEF2F2", tColor: "#92400E", mColor: "#B45309" },
    neutral: { title: "Information", bgColor: "#EFF6FF", tColor: "#1E40AF", mColor: "#1C51B9" },
}

export default function Toast({ children = null, variant = "success" }) {
    const theme = (variant == "success") && TOAST_THEMES.success ||
        (variant == "warning") && TOAST_THEMES.warning ||
        (variant == "error") && TOAST_THEMES.error ||
        (variant == "neutral") && TOAST_THEMES.neutral

    const [visible, setVisible] = useState(true);

    const showToast = () => {
        setVisible(false);
        setTimeout(() => setVisible(true), 10);
    };

    useEffect(() => {
        if (!visible) return;

        const timer = setTimeout(() => {
            setVisible(false);
        }, 3000);

        return () => clearTimeout(timer);
    }, [visible]);
    return visible && (

        <div className="toast" style={{ backgroundColor: theme.bgColor }}>
            <div className="img">
                <img src={new URL(`../../image/${variant}.png`, import.meta.url).href} alt={variant} />
            </div>

            <div className="content">
                <h3 style={{ color: theme.tColor }}>{theme.title}</h3>
                {children && <p style={{ color: theme.mColor }}>{children}</p>}
            </div>
        </div>

    )
}