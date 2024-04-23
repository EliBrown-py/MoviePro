import './App.css';
import Header from './components/Header/Header';
import Navigation from './components/Navigation/Navigation';
import Homepage from './pages/Home/HomePage';
import MovieDetails from './pages/MovieDetails/MovieDetails';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Header />
        <Navigation />
        <Routes>
          <Route path='/' element={<Homepage />} />
          <Route path='/movies/:id' element={<MovieDetails />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;

