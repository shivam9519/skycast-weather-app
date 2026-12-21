import { Search } from "lucide-react";

function SearchBar({ city, setCity, onSearch, loading }) {

    const handleSubmit = (e) => {
        e.preventDefault();
        onSearch();
    };

    return (
        <form className="search-bar" onSubmit={handleSubmit}>

            <Search size={20} />

            <input
                type="text"
                placeholder="Search any city..."
                value={city}
                onChange={(e) => setCity(e.target.value)}
            />

            <button type="submit" disabled={loading || !city.trim()}>
                {loading ? "Searching..." : "Search"}
            </button>

        </form>
    );
}

export default SearchBar;