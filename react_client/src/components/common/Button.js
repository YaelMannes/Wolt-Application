import "./Button.css";

// Renders a reusable application button.
function Button({ children, type = "button", variant = "primary", full_width = false, disabled = false, on_click }) {
    const class_name = `app-button ${variant} ${full_width ? "full-width" : ""}`;

    return (
        <button type={type} className={class_name} disabled={disabled} onClick={on_click}>
            {children}
        </button>
    );
}

export default Button;
