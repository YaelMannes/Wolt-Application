import "./Input.css";

// Renders a reusable input field with label and error message.
function Input({ label, type = "text", value, on_change, placeholder, error, input_ref }) {
    return (
        <div className="input-group">
            {label && <label className="input-label">{label}</label>}

            <input
                ref={input_ref}
                className={`app-input ${error ? "error" : ""}`}
                type={type}
                value={value}
                onChange={on_change}
                placeholder={placeholder}
            />

            {error && <p className="error-text">{error}</p>}
        </div>
    );
}

export default Input;
