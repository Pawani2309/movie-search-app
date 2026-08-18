import React from "react";
import { useState } from "react";
import {Link} from "react-router-dom";
function Home(){
    const [search,setSearch] = useState("");
    const [movies,setMovies] = useState([]);
    const [Loading,setLoading] = useState(false);
    const [error,setError] = useState(null);



    async function testApi(){
        if(search.trim() === ""){
            setError("Please enter a valid search term");
            return;
        }
        setLoading(true);
        setError(null);
        setMovies([]);

        const response = await 
        fetch(`https://api.tvmaze.com/search/shows?q=${search}`);
        const data = await response.json();
        setMovies(data);
        setLoading(false);
    }
    return(
        <div>
            <h1>Search for Your favourite Movie</h1>
            <input type="text"
             placeholder="Search Movie...."
              value={search} 
              onChange={(e) => setSearch(e.target.value)}/>
            <button onClick={testApi}>Search</button>
            {Loading && <h2>Loading...
                 Please Wait..</h2>}
                 {error && <h2>{error} </h2>}

                 {movies.length === 0 && !Loading && !error && search &&(
                    <p>No Movies Found</p>
                 )}

            <div className="movie-grid">
                {movies.map((movie)=>{
                    return(
                       <div className="movie-card" key={movie.show.id}>
                        <Link to={`/movie/${movie.show.id}`}><img
                        src={movie.show.image?.medium}
                        alt={movie.show.name}/>
                        <h2>{movie.show.name}</h2>                    
                        </Link>
                        <p>⭐ Rating: {movie.show.rating?.average || "N/A"}</p>
                    </div>
                    );
            })}
                {/* {movies.map((movie) => {
                    return(
                        <div key={movie.show.id}>
                            <Link to={`/movie/${movie.show.id}`}>
                <h2>{movie.show.name}</h2></Link>
                            <h2>{movie.show.name}</h2>
                            <img src={movie.show.image?.medium}
                             alt={movie.show.name}/> */}
                        {/* </div>
                    )
                })} */}
            </div>
        </div>
    );
}
export default Home;