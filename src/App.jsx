import {Routes,Route} from "react-router-dom";
import React from "react";
import "./App.css";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import MovieDetails from "./pages/MovieDetails";
import Favorites from "./pages/Favorites";

function App(){
  return(
    <div>
      <Navbar/>

      <Routes>
         <Route path="/" element={<Home/>}/>
         <Route path="/favorites" element={<Favorites/>}/>
         <Route path="/movie/:id" element={<MovieDetails/>}/>

      </Routes>
     </div>
  );
}
export default App;