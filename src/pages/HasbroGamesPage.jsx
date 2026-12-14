import React from "react";
import GamesPageHeader from "../components/GamesPageHeader";
import SearchBar from "../components/Searchbar";
import GamesGrid from "../components/GamesGrid";
import BoardGameLeaderboard from "../components/BoardGameLeaderboard";
import FAQHasbroGames from "../components/FAQComponents/FAQHasbroGames";
import Footer from "../layout/Footer";
const HasbroGamesPage = () => {
	return (
		<main className="flex-1 overflow-y-auto space-y-8 p-4">
			<GamesPageHeader
				title="Hasbro Games"
				description="Play family favourites from Hasbro online. Trade properties, solve mysteries and conquer the world with friends wherever they are."
				imageUrl={"/hasbro_games_page_image.webp"}
			/>
			<SearchBar/>
			<GamesGrid/>
			<BoardGameLeaderboard/>
			<FAQHasbroGames/>
		</main>
	);
};

export default HasbroGamesPage;
