import { memo } from "react";
import { Play } from "lucide-react";
import BoardBetBadge from "./BoardBetBadge";
import PlayerCount from "./PlayerCount";
import { formatGameMeta } from "../utils/formatGame";

// Memoised so loading more games doesn't re-render the ones already showing
export default memo(function GameCard({ game, isExclusive }) {
	return (
		<div className="group cursor-pointer flex flex-col">
			{/* Game Card */}
			<div className="relative w-full aspect-[3/4] rounded-xl overflow-hidden shadow-md ring-1 ring-base-content/10 group-hover:ring-2 group-hover:ring-primary/70 transition-all duration-200 group-hover:-translate-y-1.5">
				{isExclusive && <BoardBetBadge />}

				{/* Cover Image */}
				{game.thumbnail && (
					<img
						src={game.thumbnail}
						alt={game.name}
						loading="lazy"
						decoding="async"
						className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
					/>
				)}

				{/* Hover Play Overlay */}
				<div className="absolute inset-0 bg-base-300/40 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center z-10">
					<div className="w-10 h-10 rounded-full bg-primary text-primary-content flex items-center justify-center shadow-lg transform scale-75 group-hover:scale-100 transition-transform duration-200">
						<Play size={18} className="fill-current ml-0.5" />
					</div>
				</div>

				{/* Bottom Gradient Overlay */}
				<div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/95 via-black/55 to-transparent" />

				{/* Title, Year & Player Count */}
				<div className="absolute bottom-0 left-0 w-full p-2 pb-2.5 text-center flex flex-col items-center justify-end z-10">
					<h3 className="text-white font-black text-xs sm:text-[13px] leading-[1.1] uppercase tracking-tight drop-shadow-md">
						{game.name}
					</h3>
					<span className="text-[8px] text-white/75 font-bold uppercase mt-1 tracking-wider truncate max-w-full">
						{formatGameMeta(game)}
					</span>
				</div>
			</div>

			<PlayerCount game={game} />
		</div>
	);
});
