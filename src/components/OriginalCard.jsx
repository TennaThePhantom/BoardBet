import { memo } from "react";
import BoardBetBadge from "./BoardBetBadge";
import PlayerCount from "./PlayerCount";

export default memo(function OriginalCard({ game }) {
	const Icon = game.icon;

	return (
		<div className="group cursor-pointer">
			<div
				className={`relative w-full aspect-[2.5/3.5] rounded-xl overflow-hidden shadow-lg border border-base-content/5 transition-transform duration-200 group-hover:-translate-y-1 group-hover:brightness-110 bg-gradient-to-br ${game.gradient}`}
			>
				<BoardBetBadge />

				{/* Optional Multiplier Badge (like 10000x on Plinko) */}
				{game.badge && (
					<div className="absolute top-2 right-2 bg-[#ffc107] text-[#855a00] px-1.5 py-0.5 rounded-sm text-[10px] font-black z-10 shadow-sm">
						{game.badge}
					</div>
				)}

				{/* Central Minimalist Graphic */}
				<div className="absolute inset-0 flex items-center justify-center pb-8">
					<Icon
						size={64}
						className="text-white drop-shadow-xl transform -rotate-12 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6"
						strokeWidth={1.5}
					/>
				</div>

				{/* Bottom Text */}
				<div className="absolute bottom-0 left-0 w-full p-2.5 pb-3 text-center flex flex-col items-center justify-end h-1/2 bg-gradient-to-t from-black/20 to-transparent">
					<h3 className="text-white font-black text-sm md:text-[15px] leading-[1.1] uppercase tracking-wide drop-shadow-md">
						{game.name}
					</h3>
					<span className="text-[8px] text-white/80 font-bold uppercase mt-1 tracking-[0.1em]">
						BOARDBET ORIGINALS
					</span>
				</div>
			</div>

			<PlayerCount game={game} />
		</div>
	);
});
