import './Banners.css'
export default function Banners({ children, variant = "success" }) {
    let title = "Congratulations!"
    if (variant == "error") title = "There is a problem with your application"
    else if (variant == "warning") title = "Attention"
    else if (variant == "neutral") title = "Update available"
    return (
        <div className={`${variant}`}>
            <img src={new URL(`../../image/${variant}.png`, import.meta.url).href} alt={variant} />
            <div>
                <h3>{title}</h3>
                {children ? <p>{children}</p> : null}
            </div>
        </div>
    )
}