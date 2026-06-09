import "./SearchBar.css";

// Renders a reusable search bar.
function SearchBar({ value, on_change, on_search, placeholder = "Search restaurants or dishes" }) {
    return (
        <div className="search-bar">
            <input
                className="search-input"
                value={value}
                onChange={on_change}
                placeholder={placeholder}
            />

            <button className="search-button" onClick={on_search}>
                Search
            </button>
        </div>
    );
}

export default SearchBar;
