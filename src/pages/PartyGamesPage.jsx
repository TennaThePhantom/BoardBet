import React from "react";
import GamesPageHeader from "../components/GamesPageHeader";
import SearchBar from "../components/Searchbar";
import GamesGrid from "../components/GamesGrid";
import BoardGameLeaderboard from "../components/BoardGameLeaderboard";
import FAQPartyGames from "../components/FAQComponents/FAQPartyGames";
import Footer from "../layout/Footer";
const PartyGamesPage = () => {
	return (
		<main className="flex-1 overflow-y-auto space-y-8 p-4">
			<GamesPageHeader
				title="Party Games"
				description="Gather your friends for laughs and chaos. Explore hidden-role, drawing, trivia and word games built for big groups and game night."
				imageUrl={"/party_games_page_image.webp"}
			/>
			<SearchBar/>
			<GamesGrid/>
			<BoardGameLeaderboard/>
			<FAQPartyGames/>
		</main>
	);
};

export default PartyGamesPage;
