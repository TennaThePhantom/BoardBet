import React from "react";
import GamesPageHeader from "../components/GamesPageHeader";
import SearchBar from "../components/Searchbar";
import GamesGrid from "../components/GamesGrid";
import BoardGameLeaderboard from "../components/BoardGameLeaderboard";
import FAQClassicGames from "../components/FAQComponents/FAQClassicGames";
import Footer from "../layout/Footer";
const ClassicGamesPage = () => {
	return (
		<main className="flex-1 overflow-y-auto space-y-8 p-4">
			<GamesPageHeader
				title="Classic Games"
				description="Play the timeless board games everyone knows and loves. From chess and checkers to backgammon and Mahjong, find a classic for every kind of player."
				imageUrl={"/classic_games_page_image.webp"}
			/>
			<SearchBar/>
			<GamesGrid/>
			<BoardGameLeaderboard/>
			<FAQClassicGames/>
		</main>
	);
};

export default ClassicGamesPage;
