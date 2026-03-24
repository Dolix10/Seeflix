import MediaList from "../components/MediaList.jsx";
import { top_shows } from "../data/top_shows";
import { trending_movies } from '../data/trending_movies'

import Header from "../components/Header.jsx";

function Home() {
  return (
    <>

      <Header />
      
    <div>
      <MediaList title={"Top Shows"} items={top_shows} />
    </div> 

    <div>

      <MediaList title={"Trending Movies"} items={trending_movies} />
    </div>
    </>
  );
}

export default Home;
