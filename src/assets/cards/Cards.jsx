import "./Cards.css"

export default function Cards({ children = "no description", title = "no title" }) {
    return (
        <div class="card">
            <div class="icon">
                <i class="fa-solid fa-cloud-arrow-up"></i>
            </div>

            <h2>{title}</h2>

            <p>
                {children}
            </p>
        </div>
    )
}