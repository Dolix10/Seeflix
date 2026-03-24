import MediaList from "../components/MediaList";
import { top_shows } from "../data/top_shows";
import { trending_movies } from "../data/trending_movies";

function Media() {
  const mediaData = [...top_shows, ...trending_movies];

  return (
    <div>

      <MediaList title={"Catalogue"} items={mediaData} />
    </div>
  );
}

export default Media;