import React, { useState } from 'react';

const SearchBar = ({ onSearch }) => {
    const [searchGenre, setSearchGenre] = useState('');

    const handleSearch = (e) => {
        e.preventDefault();
        onSearch(searchGenre);
    };

    return (
        <form onSubmit={handleSearch}>
            <input
                type="text"
                placeholder="Search by genre..."
                value={searchGenre}
                onChange={(e) => setSearchGenre(e.target.value)}
            />
            <button type="submit">Search</button>
        </form>
    );
};

export default SearchBar;
