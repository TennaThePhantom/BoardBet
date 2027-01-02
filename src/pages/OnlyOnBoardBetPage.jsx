import React from "react";
import GamesPageHeader from "../components/GamesPageHeader";
import SearchBar from "../components/Searchbar";
import GamesGrid from "../components/GamesGrid";
import { getPageTiers } from "../data/gamesByPage";
import BoardGameLeaderboard from "../components/BoardGameLeaderboard";
import FAQOnlyOnBoardBet from "../components/FAQComponents/FAQOnlyOnBoardBet";
import Footer from "../layout/Footer";
const OnlyOnBoardBetPage = () => {
	return (
		<main className="flex-1 min-w-0 space-y-6 md:space-y-8 md:p-2 lg:p-4">
			<GamesPageHeader
				title="Only On BoardBet"
				description="Discover exclusive titles, special editions and limited-time modes you won't find anywhere else. These games are only playable on BoardBet."
				imageUrl={"/only_on_board_bet_page_image.webp"}
			/>
			<SearchBar/>
			<GamesGrid tiers={getPageTiers("only-on-boardbet")} isExclusive />
			<BoardGameLeaderboard/>
			<FAQOnlyOnBoardBet/>
		</main>
	);
};

export default OnlyOnBoardBetPage;
