import React from 'react';
import { Card, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const MovieCard = ({ movie }) => {
   console.log("MOVIE!!!!" + movie);
  return (
    <Card style={{ width: '18rem' }}>
      {/* Link to movie details page */}
      <Link to={`/movie/${movie._id}`}>
        {/* Movie thumbnail */}
        <Card.Img variant="top" src={movie.thumbnail} alt={movie.title} />
      </Link>

      <Card.Body>
        {/* Movie title */}
        <Card.Title>{movie.title}</Card.Title>

        {/* Movie release year */}
        <Card.Text>Released: {movie.year}</Card.Text>

        {/* Button to view details */}
        <Button variant="primary" as={Link} to={`/movie/${movie._id}`}>View Details</Button>
      </Card.Body>
    </Card>
  );
};

export default MovieCard;
