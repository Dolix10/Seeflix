import MediaCard from "./MediaCard";
import { useLocation } from "react-router-dom";
import "../components/medialist.css"


function MediaList({ title, items }) {
  const location = useLocation();
  const isMediaPage = location.pathname === "/media";

  return (
    <section className="media-list">
      <h2>{title}</h2>

      <div
        className={isMediaPage ? "media-grid" : "media-list-items"}
        style={
          isMediaPage
            ? undefined
            : { display: "flex", gap: "20px", overflowX: "auto", paddingBottom: "6px" }
        }
      >
        {items.map((item) => (
          <MediaCard key={item.id} {...item} />
        ))}
      </div>
    </section>
  );
}

export default MediaList;