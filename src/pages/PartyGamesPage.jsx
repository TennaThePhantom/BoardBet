import React from "react";
import GamesPageHeader from "../components/GamesPageHeader";
import SearchBar from "../components/Searchbar";
import GamesGrid from "../components/GamesGrid";
import { getPageTiers } from "../data/gamesByPage";
import BoardGameLeaderboard from "../components/BoardGameLeaderboard";
import FAQPartyGames from "../components/FAQComponents/FAQPartyGames";
import Footer from "../layout/Footer";
const PartyGamesPage = () => {
	return (
		<main className="flex-1 min-w-0 space-y-6 md:space-y-8 md:p-2 lg:p-4">
			<GamesPageHeader
				title="Party Games"
				description="Gather your friends for laughs and chaos. Explore hidden-role, drawing, trivia and word games built for big groups and game night."
				imageUrl={"/party_games_page_image.webp"}
			/>
			<SearchBar/>
			<GamesGrid tiers={getPageTiers("party-games")} />
			<BoardGameLeaderboard/>
			<FAQPartyGames/>
		</main>
	);
};

export default PartyGamesPage;
