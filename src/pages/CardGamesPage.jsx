import React from "react";
import GamesPageHeader from "../components/GamesPageHeader";
import SearchBar from "../components/Searchbar";
import GamesGrid from "../components/GamesGrid";
import { getPageTiers } from "../data/gamesByPage";
import BoardGameLeaderboard from "../components/BoardGameLeaderboard";
import FAQCardGames from "../components/FAQComponents/FAQCardGames";
import Footer from "../layout/Footer";
const CardGamesPage = () => {
	return (
		<main className="flex-1 min-w-0 space-y-6 md:space-y-8 md:p-2 lg:p-4">
			<GamesPageHeader
				title="Card Games"
				description="Shuffle up and deal! From trick-taking classics to modern deck-builders and bluffing games, find your next favourite card game."
				imageUrl={"/card_games_page_image.webp"}
			/>
			<SearchBar/>
			<GamesGrid tiers={getPageTiers("card-games")} />
			<BoardGameLeaderboard/>
			<FAQCardGames/>
		</main>
	);
};

export default CardGamesPage;
