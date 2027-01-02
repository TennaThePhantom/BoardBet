import React from "react";
import GamesPageHeader from "../components/GamesPageHeader";
import SearchBar from "../components/Searchbar";
import GamesGrid from "../components/GamesGrid";
import { originalsTiers } from "../data/boardBetOriginals";
import BoardGameLeaderboard from "../components/BoardGameLeaderboard";
import FAQBoardBetOriginals from "../components/FAQComponents/FAQBoardBetOriginals";
import Footer from "../layout/Footer";
const BoardBetOriginalsPage = () => {
	return (
		<main className="flex-1 min-w-0 space-y-6 md:space-y-8 md:p-2 lg:p-4">
			<GamesPageHeader
				title="BoardBet Originals"
				description="Explore games designed in-house by the BoardBet studio. Fresh mechanics, original art and features built from the ground up for online play."
				imageUrl={"/board_bet_originals_page_image.webp"}
			/>
			<SearchBar/>
			<GamesGrid tiers={originalsTiers} initialCount={28} step={13} />
			<BoardGameLeaderboard/>
			<FAQBoardBetOriginals/>
		</main>
	);
};

export default BoardBetOriginalsPage;
