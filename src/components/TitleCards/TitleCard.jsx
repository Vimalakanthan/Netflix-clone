import React, { useEffect, useRef, useState } from "react";
import "./TitleCard.css";
import cards_data from "../../assets/cards/Cards_data";
import { Link } from "react-router-dom";

const TitleCard = ({title, category}) => {
  const [apiData, setApiData] = useState([]);

  const cardsRef = useRef();


  const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI1OTVmNjUwMTU0NTBkMzBiMjkwMGI2MWI3ZDAxMzY3ZCIsIm5iZiI6MTc1NTY3NjIyOC41LCJzdWIiOiI2OGE1N2U0NDFlMmI1MjcxMDFmZDIzODAiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.HOgxorNU2XPDwVnRraO70QQslwTrM8KX9AQXzpT7AUU'
  }
};


  const handleWheel = (event)=>{
    event.preventDefault();
    cardsRef.current.scrollLeft += event.deltaY
  }
  
  useEffect(() => {

     fetch(`https://api.themoviedb.org/3/movie/${category?category:"now_playing"}?language=en-US&page=1`, options)
  .then(res => res.json())
  .then(res => setApiData(res.results))
  .catch(err => console.error(err));

    cardsRef.current.addEventListener("wheel", handleWheel);
  }, []);
  return (
    <div className="title-cards">
      <h2>{title?title:"Popular on Netflix"}</h2>
      <div className="card-list" ref={cardsRef}>
        {apiData.map((cards, index) => {
          return (
            <Link to={`/player/${cards.id}`} className="card" key={index}>
              <img src={`https://image.tmdb.org/t/p/w500${cards.backdrop_path}`} alt="" />
              <p>{cards.original_title}</p>
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default TitleCard;
