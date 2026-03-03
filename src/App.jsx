import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { MovieProvider } from "./MovieContext";
import MovieList from "./MovieList";
import AddMovie from "./AddMovie";
import MovieDetails from "./MovieDetails";

function App() {
  return (
    <MovieProvider>
      <BrowserRouter>
        <div className="container app-container">

          <nav className="navbar navbar-expand-lg navbar-dark bg-dark rounded mb-4 px-3">
            <span className="navbar-brand">🎬 Movie Collection</span>

            <div>
              <Link to="/" className="btn btn-outline-light me-2">
                Movie List
              </Link>

              <Link to="/add" className="btn btn-warning">
                Add Movie
              </Link>
            </div>
          </nav>

          <Routes>
            <Route path="/" element={<MovieList />} />
            <Route path="/add" element={<AddMovie />} />
            <Route path="/movie/:id" element={<MovieDetails />} />
          </Routes>

        </div>   
      </BrowserRouter>
    </MovieProvider>
  );
}

export default App;