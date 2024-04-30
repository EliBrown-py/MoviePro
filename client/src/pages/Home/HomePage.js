import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import MovieCard from '../../components/MovieCard/MovieCard';
//import SearchBar from '../../components/SearchBar/SearchBar';
import { APIURLContext } from '../../contexts/APIURLContext';

function Homepage() {
    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(true);
    const apiURL = useContext(APIURLContext)

    useEffect(() => {
        const getRandomMovies = async () => {
            setLoading(true);
            try {
                const response = await axios.get(`${apiURL}/random-movies`);
                setMovies(response.data);
            } catch (error) {
                console.error('Error fetching movies:', error);
            }
            setLoading(false);
        };
        getRandomMovies();
        console.log(movies)
    }, [apiURL]); // Empty dependency array to run only once

    return (
        <div className="container">
            <h1>Featured Movies</h1>
            {loading ? (
                <p>Loading...</p>
            ) : (
                <div className="card-deck">
                    <div className="d-flex flex-wrap justify-content-center">
                        {movies.map((movie) => (
                            <div className="col" key={movie._id}>
                                <MovieCard
                                    movie={movie} 
                                />
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}

export default Homepage;
