import Banner from "../layout/Banner";
import GameCategories from "../layout/GameCategories";
import SearchBar from "../components/Searchbar";
import TrendingGames from "../layout/TrendingGames";
import BoardBetOriginals from "../layout/BoardBetOriginals";
import TopWinners from "../layout/TopWinners";
import BoardGameLeaderboard from "../components/BoardGameLeaderboard";

const HomePage = () => {
	return (
		<main className="flex-1 min-w-0 space-y-6 md:space-y-8">
			<Banner />
			<GameCategories />
			<SearchBar />
			<TrendingGames />
			<BoardBetOriginals />
			<TopWinners />
			<BoardGameLeaderboard />
		</main>
	);
};

export default HomePage;
