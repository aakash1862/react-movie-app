import React from 'react';

const Search = ({ searchTerm, setSearchTerm }) => {
    return (
        <div className="search">
            <div>
                <img src="Search-Input.png" alt="Search" />
            </div>
            <input
                type="text"
                placeholder="Search through 1000s of movies"
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
            />
        </div>
    )
}

export default Search;