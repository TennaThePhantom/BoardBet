import React from "react";

export default function PageHeader({
	title = "New Releases",
	description = "Be the first to discover the latest social board games and 2026 game releases on BoardBet. Play brand-new free games, hit the jackpot and enjoy instant wins.",
	imageUrl = "https://images.unsplash.com/photo-1596558450255-7c0b7be9d56a?auto=format&fit=crop&w=600&q=80", // Placeholder for your transparent/3D game art
}) {
	return (
		<div
			className="relative w-full max-w-7xl mx-auto rounded-xl overflow-hidden bg-base-200 border border-base-content/5 mb-6 shadow-sm flex items-center min-h-[140px] md:min-h-[160px]"
			data-theme="dim"
		>
			{/* Left Side: Text Content */}
			<div className="relative z-10 flex-1 p-6 md:p-8 max-w-3xl">
				<h1 className="text-2xl md:text-[28px] font-bold text-white mb-2 tracking-wide">
					{title}
				</h1>
				<p className="text-sm md:text-[15px] text-base-content/60 leading-relaxed pr-4 md:pr-0">
					{description}
				</p>
			</div>

			{/* Right Side: Image with blending gradient */}
			<div className="absolute top-0 right-0 h-full w-2/5 md:w-1/3 flex justify-end overflow-hidden pointer-events-none">
				{/* Gradient mask to blend the hard edge of the image into the background color */}
				<div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-base-200 to-transparent z-10"></div>

				<img
					src={imageUrl}
					decoding="async"
					alt={`${title} banner`}
					className="h-full w-full object-cover object-left md:object-center"
				/>
			</div>
		</div>
	);
}
