import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
function MovieDetails(){
    const {id} = useParams();
    const [movie,setMovie] = useState(null);
    const [loading,setLoading] = useState(true);
    const [error,setError] = useState("");
    const [isFavorite, setIsFavorite] = useState(false);


    useEffect(() => {
        async function fetchMovieDetails(){
            try{
                setLoading(true);
                setError("");
            const response = await fetch(`https://api.tvmaze.com/shows/${id}`);
            if(!response.ok){
                throw new Error("Failed to fetch movie details");
            }
            const data = await response.json();
            setMovie(data);
            const savedFavorite = localStorage.getItem(`favorite-${data.id}`);
            if(savedFavorite){
                setIsFavorite(true);
            } 
            }catch(error){
                setError("Something Went Wrong, Please Try Again Later");
            }finally{
            setLoading(false);
            }
        }
        fetchMovieDetails();
    }, [id]);
   
         if(loading){
        return <h2>Loading...</h2>
    }
    if(error){
        return <h2>{error}</h2>
    }
    if(!movie){
        return <h2>Movie details not available</h2>
    }
     function toggleFavorite(){
        if(!movie) return;
        if(isFavorite){
            localStorage.removeItem(`favorite-${movie.id}`);
            setIsFavorite(false);
        }else{
            localStorage.setItem(`favorite-${movie.id}`, JSON.stringify(movie));
            setIsFavorite(true);
        }
     }
    return(
        <div>
            <h1>Movie Details</h1>
            <h2>{movie.name}</h2>
            <img src={movie.image?.medium} alt={movie.name}/>
            <p>{movie.summary}</p>
            <p>Premiered: {movie.premiered}</p>
            <p>Rating: {movie.rating?.average}</p>
            <p>Genres: {movie.genres?.join(", ")}</p>
            <p>Network: {movie.network?.name || "No Network"}</p>
            <p>Language: {movie.language}</p>
            <p>Official Site: <a href={movie.officialSite} target="_blank" rel="noopener noreferrer">{movie.officialSite}</a></p>    
             <button onClick={toggleFavorite}>                
                {isFavorite ? "❤️ Remove from Favorites" : "🤍 Add to Favorites"}
            </button>
        </div>
    );
}
export default MovieDetails;
