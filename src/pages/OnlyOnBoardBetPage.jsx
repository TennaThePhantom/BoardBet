import React from "react";
import GamesPageHeader from "../components/GamesPageHeader";
import SearchBar from "../components/Searchbar";
import GamesGrid from "../components/GamesGrid";
import BoardGameLeaderboard from "../components/BoardGameLeaderboard";
import FAQOnlyOnBoardBet from "../components/FAQComponents/FAQOnlyOnBoardBet";
import Footer from "../layout/Footer";
const OnlyOnBoardBetPage = () => {
	return (
		<main className="flex-1 overflow-y-auto space-y-8 p-4">
			<GamesPageHeader
				title="Only On BoardBet"
				description="Discover exclusive titles, special editions and limited-time modes you won't find anywhere else. These games are only playable on BoardBet."
				imageUrl={"/only_on_board_bet_page_image.webp"}
			/>
			<SearchBar/>
			<GamesGrid/>
			<BoardGameLeaderboard/>
			<FAQOnlyOnBoardBet/>
		</main>
	);
};

export default OnlyOnBoardBetPage;
