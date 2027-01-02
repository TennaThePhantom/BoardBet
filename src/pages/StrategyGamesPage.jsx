import React from "react";
import GamesPageHeader from "../components/GamesPageHeader";
import SearchBar from "../components/Searchbar";
import GamesGrid from "../components/GamesGrid";
import { getPageTiers } from "../data/gamesByPage";
import BoardGameLeaderboard from "../components/BoardGameLeaderboard";
import FAQStrategyGames from "../components/FAQComponents/FAQStrategyGames";
import Footer from "../layout/Footer";
const StrategyGamesPage = () => {
	return (
		<main className="flex-1 min-w-0 space-y-6 md:space-y-8 md:p-2 lg:p-4">
			<GamesPageHeader
				title="Strategy Games"
				description="Plan, build and outsmart your opponents. Dive into eurogames, area-control battles and sprawling civilisation epics that reward a sharp mind."
				imageUrl={"/strategy_games_page_image.webp"}
			/>
			<SearchBar/>
			<GamesGrid tiers={getPageTiers("strategy-games")} />
			<BoardGameLeaderboard/>
			<FAQStrategyGames/>
		</main>
	);
};

export default StrategyGamesPage;
