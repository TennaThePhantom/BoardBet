import { getPlayerCount } from "../utils/playerCount";

export default function PlayerCount({ game }) {
	return (
		<div className="flex items-center gap-1.5 mt-2 px-0.5">
			<div className="w-1.5 h-1.5 rounded-full bg-[#00e701] shadow-[0_0_6px_rgba(0,231,1,0.6)] shrink-0"></div>
			<span className="text-[11px] text-base-content/60 font-medium">
				<span className="text-white font-semibold">
					{getPlayerCount(game).toLocaleString("en-US")}
				</span>{" "}
				playing
			</span>
		</div>
	);
}
