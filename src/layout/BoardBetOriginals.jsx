import React from "react";
import { Flame, ChevronRight } from "lucide-react";
import OriginalCard from "../components/OriginalCard";
import { boardBetOriginals } from "../data/boardBetOriginals";

export default function BoardBetOriginals() {
	return (
		<div className="w-full max-w-6xl mx-auto py-6">
			{/* Header Section */}
			<div className="flex items-center gap-2 mb-4 px-1 group cursor-pointer w-max">
				<Flame
					size={18}
					className="text-base-content/70 group-hover:text-white transition-colors"
				/>
				<h2 className="text-base font-bold text-white group-hover:underline flex items-center gap-0.5">
					BoardBet Originals <ChevronRight size={16} className="mt-0.5" />
				</h2>
			</div>

			{/* Horizontal Scrollable Container */}
			<div className="flex overflow-x-auto gap-3 pb-4 custom-scrollbar px-1">
				{boardBetOriginals.slice(0, 8).map((game) => (
					<div key={game.id} className="flex-none w-[130px] md:w-[150px]">
						<OriginalCard game={game} />
					</div>
				))}
			</div>

		</div>
	);
}
