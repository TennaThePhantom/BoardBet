import React from "react";
import GamesPageHeader from "../components/GamesPageHeader";
import SearchBar from "../components/Searchbar";
import GamesGrid from "../components/GamesGrid";
import BoardGameLeaderboard from "../components/BoardGameLeaderboard";
import FAQDiceGames from "../components/FAQComponents/FAQDiceGames";
import Footer from "../layout/Footer";
const DiceGamesPage = () => {
	return (
		<main className="flex-1 min-w-0 space-y-6 md:space-y-8 md:p-2 lg:p-4">
			<GamesPageHeader
				title="Dice Games"
				description="Roll the dice and test your luck. Explore roll-and-writes, push-your-luck thrillers and quick dice duels for every kind of player."
				imageUrl={"/dice_games_page_image.webp"}
			/>
			<SearchBar/>
			<GamesGrid/>
			<BoardGameLeaderboard/>
			<FAQDiceGames/>
		</main>
	);
};

export default DiceGamesPage;
