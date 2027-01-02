import React from "react";
import GamesPageHeader from "../components/GamesPageHeader";
import SearchBar from "../components/Searchbar";
import GamesGrid from "../components/GamesGrid";
import { getPageTiers } from "../data/gamesByPage";
import BoardGameLeaderboard from "../components/BoardGameLeaderboard";
import FAQClassicGames from "../components/FAQComponents/FAQClassicGames";
import Footer from "../layout/Footer";
const ClassicGamesPage = () => {
	return (
		<main className="flex-1 min-w-0 space-y-6 md:space-y-8 md:p-2 lg:p-4">
			<GamesPageHeader
				title="Classic Games"
				description="Play the timeless board games everyone knows and loves. From chess and checkers to backgammon and Mahjong, find a classic for every kind of player."
				imageUrl={"/classic_games_page_image.webp"}
			/>
			<SearchBar/>
			<GamesGrid tiers={getPageTiers("classic-games")} />
			<BoardGameLeaderboard/>
			<FAQClassicGames/>
		</main>
	);
};

export default ClassicGamesPage;
