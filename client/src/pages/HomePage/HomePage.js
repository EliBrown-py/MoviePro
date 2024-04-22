import React, { useState, useEffect } from 'react';
import { Card, CardGroup } from 'react-bootstrap';
import axios from 'axios';

function Homepage() {
    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(true);

    const getRandomMovies = async () => {
        setLoading(true);
        try {
            const response = await axios.get(`http://localhost:8080/api/v1/random-movies`);
            setMovies(response.data);
        } catch (error) {
            console.error('Error fetching movies:', error);
        }
        setLoading(false);
    };

    useEffect(() => {
        getRandomMovies();
    }, []); // Empty dependency array to run only once

    return (
        <div className="container">
            <h1>Featured Movies</h1>
            {loading ? (
                <p>Loading...</p>
            ) : (
                <CardGroup>
                    {movies.map(movie => (
                        <Card key={movie._id} style={{ width: '18rem' }}>
                            <Card.Img variant="top" src={movie.thumbnail} alt={movie.title} />
                            <Card.Body>
                                <Card.Title>{movie.title}</Card.Title>
                                <Card.Text>Released: {movie.year}</Card.Text>
                                <Card.Text>{movie.extract}</Card.Text>
                            </Card.Body>
                        </Card>
                    ))}
                </CardGroup>
            )}
        </div>
    );
}

export default Homepage;
