import React from "react";

/**
 * Games page banner.
 *  - Mobile / tablet (< 1024px): full-bleed background image, title only.
 *  - Laptop & up (>= 1024px): split layout — title + description on the left
 *    half, image confined to the right half so the two never overlap.
 */
export default function GamesPageHeader({
	title = "Board Games",
	description = "Play free board games that offer the biggest wins, best bonus features and epic gameplay! Browse thousands of online tabletop classics from industry leading game developers.",
	imageUrl = "/images/board-games-header.jpg",
}) {
	return (
		<div
			data-theme="dim"
			className="relative w-full max-w-6xl mx-auto rounded-xl overflow-hidden bg-[#1a2c38] border border-base-content/5 min-h-[110px] sm:min-h-[130px] lg:min-h-[175px] flex items-center"
		>
			{/* Image: full background below lg, right half from lg up */}
			<div className="absolute inset-y-0 right-0 w-full lg:w-1/2 pointer-events-none select-none">
				<img
					src={imageUrl}
					decoding="async"
					alt=""
					aria-hidden="true"
					className="w-full h-full object-cover object-right"
				/>
				{/* Below lg: darken left side so the title stays readable over the image.
				    From lg: fade the image's left edge into the banner background. */}
				<div className="absolute inset-0 bg-gradient-to-r from-[#1a2c38] via-[#1a2c38]/85 to-transparent lg:via-transparent lg:to-transparent lg:w-1/3" />
			</div>

			{/* Text Content */}
			<div className="relative z-10 w-full lg:w-1/2 px-5 sm:px-6 lg:pl-10 lg:pr-6 py-6 lg:py-8">
				<h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight lg:mb-2">
					{title}
				</h1>
				<p className="hidden lg:block text-sm xl:text-[15px] text-base-content/70 leading-relaxed">
					{description}
				</p>
			</div>
		</div>
	);
}
