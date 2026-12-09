import './Badges.css'
export default function Badges({ children, shape = "square", color = "grey" }) {
    return (
        <h4 className={`${shape}-${color}`}>
            {children}
        </h4>
    )
}