import React from "react";
import { useEffect,useState } from "react";
function Favorites(){
    const [favorites, setFavorites] = useState([]);

    useEffect(() => {
        const savedFavorites =
         Object.keys(localStorage).filter(key => 
            key.startsWith("favorite-")).map(key =>
                 JSON.parse(localStorage.getItem(key)));
        setFavorites(savedFavorites);
    }, []);

    return(
        <div>
            <h1> ❤️ Favorites</h1>
            {favorites.length === 0 ? (
                <p>No favorite movies found.</p>
            ) : (   
                favorites.map(movie => (
                    <div key={movie.id}>
                        <h2>{movie.name}</h2>
                        <img src={movie.image?.medium} alt={movie.name} />
                        <p>{movie.summary}</p>

                        <button onClick={()=>{
                            localStorage.removeItem(`favorite-${movie.id}`);
                            setFavorites(favorites.filter((item)=>
                            item.id !== movie.id))
                        }}> ❤️ Remove</button>
                    </div>
                ))
            )}
        </div>  
     );  
}
export default Favorites;