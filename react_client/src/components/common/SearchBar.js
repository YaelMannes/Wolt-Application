import "./SearchBar.css";

// Renders a reusable search bar.
function SearchBar({ value, on_change, on_search, on_clear, placeholder = "Search" }) {
    return (
        <div className="search-bar">
            <input
                className="search-input"
                value={value}
                onChange={on_change}
                placeholder={placeholder}
            />

            {value && (
                <button className="search-clear-button" onClick={on_clear}>
                    ✕
                </button>
            )}

            <button className="search-button" onClick={on_search}>
                Search
            </button>
        </div>
    );
}

export default SearchBar;
