import './Tertimonial.css'

export default function Tertimonial({ children, campanyName, imgSrc = null, authDes }) {
    return (
        <section class={"testimonial" + (!imgSrc ? " no-image" : "")}>
            {imgSrc ? <div class="testimonial-image">
                <img src={imgSrc} alt={authDes?.name ?? ""} />
            </div> :
                <div class="brand">
                    <span class="brand-icon">⌂</span>
                    <span>{campanyName}</span>
                </div>}
            {imgSrc ? <div class="testimonial-content">
                <div class="quote-mark">“</div>

                <p class="quote-text">
                    {children}
                </p>

                <div class="author">
                    <h4>{authDes.name}</h4>
                    <span>{campanyName}, {authDes.role}</span>
                </div>
            </div> :
                <>
                    <p class="quote">
                        “Lorem ipsum dolor sit amet consectetur adipisicing elit.
                        Nemo expedita voluptas culpa sapiente alias molestiae.
                        Numquam corrupti in laborum sed rerum et corporis.”
                    </p>

                    <div class="author">
                        <span class="author-name">May Andersons</span>
                        <span class="separator">/</span>
                        <span class="author-role">Workcation, CTO</span>
                    </div>
                </>
            }
        </section>
    )
}