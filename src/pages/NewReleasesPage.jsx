import React from "react";
import GamesPageHeader from "../components/GamesPageHeader";
import SearchBar from "../components/Searchbar";
import GamesGrid from "../components/GamesGrid";
import { getPageTiers } from "../data/gamesByPage";
import BoardGameLeaderboard from "../components/BoardGameLeaderboard";
import NewReleasesFAQ from "../components/FAQComponents/newReleasesFAQ";
import Footer from "../layout/Footer";
const NewReleasesPage = () => {
	return (
		<main className="flex-1 min-w-0 space-y-6 md:space-y-8 md:p-2 lg:p-4">
			<GamesPageHeader
				title="New Releases"
				description="Discover the latest board games that have just hit the market! Explore new releases from top developers and find your next favorite game."
				imageUrl={"/new_releases_page_image.webp"}
			/>
			<SearchBar/>
			<GamesGrid tiers={getPageTiers("new-releases")} />
			<BoardGameLeaderboard/>
			<NewReleasesFAQ/>
		</main>
	);
};

export default NewReleasesPage;
