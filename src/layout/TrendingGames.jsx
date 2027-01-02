import React from "react";
import { TrendingUp, ChevronRight } from "lucide-react";
import PlayerCount from "../components/PlayerCount";
import { trendingGames } from "../data/gamesByPage";
import { formatGameMeta } from "../utils/formatGame";

export default function TrendingGames() {
	if (trendingGames.length === 0) return null;

	return (
		<div className="w-full max-w-6xl mx-auto py-6">
			{/* Header Section */}
			<div className="flex items-center gap-2 mb-4 px-1 group cursor-pointer w-max">
				<TrendingUp
					size={18}
					className="text-base-content/70 group-hover:text-white transition-colors"
				/>
				<h2 className="text-base font-bold text-white group-hover:underline flex items-center gap-0.5">
					Trending Games <ChevronRight size={16} className="mt-0.5" />
				</h2>
			</div>

			{/* Horizontal Scrollable Container */}
			<div className="flex overflow-x-auto gap-3 pb-4 custom-scrollbar px-1">
				{trendingGames.map((game) => (
					<div
						key={game.id}
						className="flex-none w-[130px] md:w-[150px] group cursor-pointer"
					>
						{/* Game Card Thumbnail */}
						<div className="relative w-full aspect-[2.5/3.5] rounded-xl overflow-hidden shadow-lg border border-base-content/5 transition-transform duration-200 group-hover:-translate-y-1 group-hover:brightness-110">
							{/* Cover Image */}
							{game.thumbnail && (
								<img
									src={game.thumbnail}
									alt={game.name}
									loading="lazy"
									decoding="async"
									className="absolute inset-0 w-full h-full object-cover"
								/>
							)}

							{/* Bottom Text Overlay Gradient */}
							<div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black via-black/60 to-transparent"></div>

							{/* Text Content */}
							<div className="absolute bottom-0 left-0 w-full p-2.5 pb-3 text-center flex flex-col items-center justify-end h-full">
								<h3 className="text-white font-black text-sm leading-[1.1] uppercase tracking-tighter drop-shadow-md">
									{game.name}
								</h3>
								<span className="text-[8px] text-white/70 font-bold uppercase mt-1 tracking-[0.1em]">
									{formatGameMeta(game)}
								</span>
							</div>
						</div>

						<PlayerCount game={game} />
					</div>
				))}
			</div>

		</div>
	);
}
