const Card = ({movie: {title, vote_average, poster_path, release_date, original,language}}) => {
  return (
    <div className="card">
        <img src={poster_path?`https://image.tmdb.org/t/p/w500/${poster_path}`: '/filme=indisponivel.png'} alt={title} />
        <div className="mt-4">
            <h3>{title}</h3>
            <div className="content">
                <div className="rating">
                    <img src="estrela.svg" alt="estrela" />
                    <p>{vote_average? vote_average.toFixed(1): 'N/D'}</p>
                </div>
                {/* <span>°</span>
                <p className="lang">{originl_language}</p>
                <span>°</span>
                <p className="year">
                   
                </p> */}
            </div>
        </div>
 
    </div>
   
  )
}
export default Card;
   