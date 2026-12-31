import React, { useState, useMemo } from "react";
import { Filter, ArrowDownWideNarrow, ChevronDown, Play } from "lucide-react";

const BASE_GAMES = [
	{
		title: "MONOPOLY MADNESS",
		publisher: "Hasbro Games",
		players: 254,
		image:
			"https://images.unsplash.com/photo-1611891487122-207579d67d98?auto=format&fit=crop&w=300&q=80",
		isExclusive: true,
	},
	{
		title: "CATAN FRONTIERS",
		publisher: "BoardBet Originals",
		players: 75,
		image:
			"https://images.unsplash.com/photo-1610890716171-6b1bb98ffd09?auto=format&fit=crop&w=300&q=80",
		isExclusive: true,
	},
	{
		title: "CHESS ROYALE",
		publisher: "Classic Studios",
		players: 314,
		image:
			"https://images.unsplash.com/photo-1529699211952-734e80c4d42b?auto=format&fit=crop&w=300&q=80",
		isExclusive: true,
	},
	{
		title: "RISK DOMINION",
		publisher: "Hasbro Games",
		players: 19,
		image:
			"https://images.unsplash.com/photo-1585504198199-20277593b94f?auto=format&fit=crop&w=300&q=80",
		isExclusive: false,
	},
	{
		title: "DUNGEON DICE 2",
		publisher: "Tabletop Labs",
		players: 76,
		image:
			"https://images.unsplash.com/photo-1551431009-a802eeec77b1?auto=format&fit=crop&w=300&q=80",
		isExclusive: true,
	},
	{
		title: "MYSTERY DRAGON",
		publisher: "Tabletop Labs",
		players: 53,
		image:
			"https://images.unsplash.com/photo-1570303345338-e1f0eddf4946?auto=format&fit=crop&w=300&q=80",
		isExclusive: true,
	},
	{
		title: "CONNECT 4 BLITZ",
		publisher: "Hasbro Games",
		players: 67,
		image:
			"https://images.unsplash.com/photo-1632501641765-e568d28b0015?auto=format&fit=crop&w=300&q=80",
		isExclusive: true,
	},
	{
		title: "THE REGENT",
		publisher: "Classic Studios",
		players: 39,
		image:
			"https://images.unsplash.com/photo-1605806616949-1e87b487cb2a?auto=format&fit=crop&w=300&q=80",
		isExclusive: false,
	},
	{
		title: "SCRABBLE CUBED",
		publisher: "Hasbro Games",
		players: 36,
		image:
			"https://images.unsplash.com/photo-1591696205602-2f950c417cb9?auto=format&fit=crop&w=300&q=80",
		isExclusive: true,
	},
	{
		title: "HARBOUR OF TRADE",
		publisher: "BoardBet Originals",
		players: 15,
		image:
			"https://images.unsplash.com/photo-1606167668584-78701c57f13d?auto=format&fit=crop&w=300&q=80",
		isExclusive: true,
	},
	{
		title: "BOOK OF PACTS",
		publisher: "Tabletop Labs",
		players: 21,
		image:
			"https://images.unsplash.com/photo-1543852786-1cf6624b9987?auto=format&fit=crop&w=300&q=80",
		isExclusive: false,
	},
	{
		title: "TOME OF ANUBIS",
		publisher: "BoardBet Originals",
		players: 142,
		image:
			"https://images.unsplash.com/photo-1588665796985-78370b347101?auto=format&fit=crop&w=300&q=80",
		isExclusive: true,
	},
	{
		title: "CLUE MANSION",
		publisher: "Hasbro Games",
		players: 32,
		image:
			"https://images.unsplash.com/photo-1603577717441-2aeb6b7858c8?auto=format&fit=crop&w=300&q=80",
		isExclusive: true,
	},
	{
		title: "KRAKEN BEARD",
		publisher: "Pocket Play",
		players: 88,
		image:
			"https://images.unsplash.com/photo-1611891487122-207579d67d98?auto=format&fit=crop&w=300&q=80",
		isExclusive: false,
	},
	{
		title: "UNO FLIP X",
		publisher: "Classic Studios",
		players: 134,
		image:
			"https://images.unsplash.com/photo-1570303345338-e1f0eddf4946?auto=format&fit=crop&w=300&q=80",
		isExclusive: true,
	},
	{
		title: "GATOR BITES",
		publisher: "Pocket Play",
		players: 17,
		image:
			"https://images.unsplash.com/photo-1610890716171-6b1bb98ffd09?auto=format&fit=crop&w=300&q=80",
		isExclusive: true,
	},
];

// Generates 48 games (6 full rows of 8)
const MOCK_GAMES = Array.from({ length: 48 }, (_, index) => {
	const base = BASE_GAMES[index % BASE_GAMES.length];
	return {
		...base,
		id: index + 1,
		players: Math.max(4, base.players + ((index * 13) % 90) - 20),
	};
});

const PUBLISHERS = [
	"All Publishers",
	"BoardBet Originals",
	"Hasbro Games",
	"Classic Studios",
	"Tabletop Labs",
	"Pocket Play",
];
const SORT_OPTIONS = ["Featured", "Popular", "A - Z", "Z - A"];

export default function GamesGrid({ games = MOCK_GAMES }) {
	const [selectedPublisher, setSelectedPublisher] = useState("All Publishers");
	const [selectedSort, setSelectedSort] = useState("Featured");

	const filteredAndSortedGames = useMemo(() => {
		let list =
			selectedPublisher === "All Publishers"
				? [...games]
				: games.filter((g) => g.publisher === selectedPublisher);

		if (selectedSort === "Popular") {
			list.sort((a, b) => b.players - a.players);
		} else if (selectedSort === "A - Z") {
			list.sort((a, b) => a.title.localeCompare(b.title));
		} else if (selectedSort === "Z - A") {
			list.sort((a, b) => b.title.localeCompare(a.title));
		}

		return list;
	}, [games, selectedPublisher, selectedSort]);

	return (
		<div className="w-full max-w-6xl mx-auto py-6 bg-transparent">
			{/* Filter & Sort Toolbar */}
			<div className="flex flex-wrap items-center justify-between gap-3 sm:gap-4 mb-6">
				{/* Left: Filter by Publisher */}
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
								{selectedPublisher === "All Publishers"
									? "Publishers"
									: selectedPublisher}
							</span>
							<ChevronDown size={15} className="text-base-content/60" />
						</div>
						<ul
							tabIndex={0}
							className="dropdown-content menu p-1.5 shadow-xl bg-base-200 border border-base-content/10 rounded-xl w-52 z-30 mt-1.5"
						>
							{PUBLISHERS.map((pub) => (
								<li key={pub}>
									<button
										onClick={() => {
											setSelectedPublisher(pub);
											document.activeElement?.blur();
										}}
										className={`text-sm font-medium rounded-lg ${
											selectedPublisher === pub
												? "bg-primary/15 text-primary font-semibold"
												: "text-base-content/70 hover:text-base-content"
										}`}
									>
										{pub}
									</button>
								</li>
							))}
						</ul>
					</div>

					<span className="badge badge-sm bg-base-200/80 border-base-content/10 text-base-content/60 font-medium hidden sm:inline-flex">
						{filteredAndSortedGames.length} Games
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

			{/* Responsive 7-Column Game Grid */}
			<div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-7 gap-x-3 gap-y-5">
				{filteredAndSortedGames.map((game) => (
					<div key={game.id} className="group cursor-pointer flex flex-col">
						{/* Game Card */}
						<div className="relative w-full aspect-[3/4] rounded-xl overflow-hidden shadow-md ring-1 ring-base-content/10 group-hover:ring-2 group-hover:ring-primary/70 transition-all duration-200 group-hover:-translate-y-1.5">
							{/* BoardBet Exclusive Badge */}
							{game.isExclusive && (
								<div className="absolute top-1.5 left-1.5 bg-base-300/90 rounded-full w-6 h-6 flex items-center justify-center backdrop-blur-md shadow-md ring-1 ring-base-content/15 z-10">
									<span className="text-[12px] font-black italic text-primary leading-none">
										B
									</span>
								</div>
							)}

							{/* Cover Image */}
							<img
								src={game.image}
								alt={game.title}
								loading="lazy"
								className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
							/>

							{/* Hover Play Overlay */}
							<div className="absolute inset-0 bg-base-300/40 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center z-10">
								<div className="w-10 h-10 rounded-full bg-primary text-primary-content flex items-center justify-center shadow-lg transform scale-75 group-hover:scale-100 transition-transform duration-200">
									<Play size={18} className="fill-current ml-0.5" />
								</div>
							</div>

							{/* Bottom Gradient Overlay */}
							<div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/95 via-black/55 to-transparent" />

							{/* Title & Publisher */}
							<div className="absolute bottom-0 left-0 w-full p-2 pb-2.5 text-center flex flex-col items-center justify-end z-10">
								<h3 className="text-white font-black text-xs sm:text-[13px] leading-[1.1] uppercase tracking-tight drop-shadow-md">
									{game.title}
								</h3>
								<span className="text-[8px] text-white/75 font-bold uppercase mt-1 tracking-wider truncate max-w-full">
									{game.publisher}
								</span>
							</div>
						</div>

						{/* Live Player Count */}
						<div className="flex items-center gap-1.5 mt-2 px-0.5">
							<span className="w-1.5 h-1.5 rounded-full bg-success shadow-[0_0_6px_oklch(var(--su))] shrink-0" />
							<span className="text-[11px] text-base-content/60 font-medium">
								<span className="text-base-content font-semibold">
									{game.players}
								</span>{" "}
								playing
							</span>
						</div>
					</div>
				))}
			</div>
		</div>
	);
}
