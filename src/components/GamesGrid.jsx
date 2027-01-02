import React, { useMemo, useRef, useState } from "react";
import { Filter, ArrowDownWideNarrow, ChevronDown } from "lucide-react";
import GameCard from "./GameCard";
import OriginalCard from "./OriginalCard";
import { getPlayerCount } from "../utils/playerCount";

const ALL_CATEGORIES = "All Categories";
const SORT_OPTIONS = ["Featured", "Popular", "A - Z", "Z - A"];

const SORTERS = {
	Popular: (a, b) => getPlayerCount(b) - getPlayerCount(a),
	"A - Z": (a, b) => a.name.localeCompare(b.name),
	"Z - A": (a, b) => b.name.localeCompare(a.name),
};

/**
 * `tiers` is a list of game lists, shown one after another. Filtering and
 * sorting happen inside each tier, so a page's own games always come first.
 */
export default function GamesGrid({
	tiers,
	isExclusive = false,
	initialCount = 21,
	step = 14,
}) {
	const [selectedCategory, setSelectedCategory] = useState(ALL_CATEGORIES);
	const [selectedSort, setSelectedSort] = useState("Featured");
	const [visibleCount, setVisibleCount] = useState(initialCount);
	const topRef = useRef(null);

	const categories = useMemo(
		() => [
			ALL_CATEGORIES,
			...[...new Set(tiers[0].flatMap((g) => g.categories))].sort(),
		],
		[tiers],
	);

	const games = useMemo(
		() =>
			tiers.flatMap((tier) => {
				const matching =
					selectedCategory === ALL_CATEGORIES
						? tier
						: tier.filter((g) => g.categories.includes(selectedCategory));
				const sorter = SORTERS[selectedSort];
				return sorter ? matching.toSorted(sorter) : matching;
			}),
		[tiers, selectedCategory, selectedSort],
	);

	const visibleGames = games.slice(0, visibleCount);
	const hasMore = visibleGames.length < games.length;
	const isExpanded = visibleGames.length > initialCount;

	const viewLess = () => {
		// Go back to the top first, or the page would shrink from under the user
		topRef.current.scrollIntoView();
		topRef.current.focus({ preventScroll: true });
		setVisibleCount(initialCount);
	};

	return (
		<div
			ref={topRef}
			tabIndex={-1}
			className="w-full max-w-6xl mx-auto py-6 bg-transparent outline-none"
		>
			{/* Filter & Sort Toolbar */}
			<div className="flex flex-wrap items-center justify-between gap-3 sm:gap-4 mb-6">
				{/* Left: Filter by Category */}
				<div className="flex items-center gap-3">
					<div className="flex items-center gap-1.5 text-sm font-semibold text-base-content/70">
						<Filter size={16} className="text-primary" />
						<span>Filter</span>
					</div>

					<div className="dropdown">
						<div
							tabIndex={0}
							role="button"
							className="btn btn-sm h-11 md:h-9 px-3.5 bg-base-200/80 hover:bg-base-200 border border-base-content/10 hover:border-primary/40 text-base-content font-semibold rounded-lg flex items-center gap-2 normal-case transition-all"
						>
							<span>
								{selectedCategory === ALL_CATEGORIES
									? "Categories"
									: selectedCategory}
							</span>
							<ChevronDown size={15} className="text-base-content/60" />
						</div>
						<ul
							tabIndex={0}
							className="dropdown-content menu p-1.5 shadow-xl bg-base-200 border border-base-content/10 rounded-xl w-52 max-h-80 overflow-y-auto flex-nowrap z-30 mt-1.5"
						>
							{categories.map((category) => (
								<li key={category}>
									<button
										onClick={() => {
											setSelectedCategory(category);
											setVisibleCount(initialCount);
											document.activeElement?.blur();
										}}
										className={`text-sm font-medium rounded-lg ${
											selectedCategory === category
												? "bg-primary/15 text-primary font-semibold"
												: "text-base-content/70 hover:text-base-content"
										}`}
									>
										{category}
									</button>
								</li>
							))}
						</ul>
					</div>

					<span className="badge badge-sm bg-base-200/80 border-base-content/10 text-base-content/60 font-medium hidden sm:inline-flex">
						{visibleGames.length} of {games.length} Games
					</span>
				</div>

				{/* Right: Sort */}
				<div className="flex items-center gap-3">
					<div className="flex items-center gap-1.5 text-sm font-semibold text-base-content/70">
						<ArrowDownWideNarrow size={16} className="text-primary" />
						<span>Sort</span>
					</div>

					<div className="dropdown dropdown-end">
						<div
							tabIndex={0}
							role="button"
							className="btn btn-sm h-11 md:h-9 px-3.5 bg-base-200/80 hover:bg-base-200 border border-base-content/10 hover:border-primary/40 text-base-content font-semibold rounded-lg flex items-center gap-2 normal-case transition-all"
						>
							<span>{selectedSort}</span>
							<ChevronDown size={15} className="text-base-content/60" />
						</div>
						<ul
							tabIndex={0}
							className="dropdown-content menu p-1.5 shadow-xl bg-base-200 border border-base-content/10 rounded-xl w-44 z-30 mt-1.5"
						>
							{SORT_OPTIONS.map((option) => (
								<li key={option}>
									<button
										onClick={() => {
											setSelectedSort(option);
											document.activeElement?.blur();
										}}
										className={`text-sm font-medium rounded-lg ${
											selectedSort === option
												? "bg-primary/15 text-primary font-semibold"
												: "text-base-content/70 hover:text-base-content"
										}`}
									>
										{option}
									</button>
								</li>
							))}
						</ul>
					</div>
				</div>
			</div>

			{games.length === 0 && (
				<p className="py-12 text-center text-sm text-base-content/60">
					No games to show yet.
				</p>
			)}

			{/* Responsive 7-Column Game Grid */}
			<div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-7 gap-x-3 gap-y-5">
				{visibleGames.map((game) =>
					game.icon ? (
						<OriginalCard key={game.id} game={game} />
					) : (
						<GameCard key={game.id} game={game} isExclusive={isExclusive} />
					),
				)}
			</div>

			{/* Load More / View Less */}
			{(hasMore || isExpanded) && (
				<div className="flex flex-col items-center gap-3 mt-8">
					<p role="status" className="text-sm text-base-content/60">
						{hasMore
							? `Showing ${visibleGames.length} of ${games.length} games`
							: `That's everything! You're viewing all ${games.length} games.`}
					</p>
					<div className="flex gap-3">
						{hasMore && (
							<button
								type="button"
								onClick={() => setVisibleCount((count) => count + step)}
								className="btn h-11 min-h-0 px-6 border-none bg-[#1475e1] hover:bg-[#4392ec] text-white font-semibold rounded-lg"
							>
								Load More
							</button>
						)}
						{isExpanded && (
							<button
								type="button"
								onClick={viewLess}
								className="btn h-11 min-h-0 px-6 bg-base-200 hover:bg-base-200/80 border border-base-content/10 text-base-content font-semibold rounded-lg"
							>
								View Less
							</button>
						)}
					</div>
				</div>
			)}
		</div>
	);
}
