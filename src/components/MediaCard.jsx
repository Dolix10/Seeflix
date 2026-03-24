import "../components/mediacard.css";

function MediaCard({ title, cover, rating, type }) {
  return (
    <div className="CarteMedia">
      <div className="cover-wrapper">
        <img src={cover} alt={title} />
      </div>
      <div className="meta">
        <h3 className="title">{title}</h3>
        <p className="rating">Rating: {rating}</p>
      </div>
      <p className={`type-badge ${type === "movie" ? "movie" : "tvshow"}`}>
        {type}
      </p>
    </div>
  );
}

export default MediaCard;