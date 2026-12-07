import React from "react";

export default function GamesPageHeader({
	title = "Board Games",
	description = "Play free board games that offer the biggest wins, best bonus features and epic gameplay! Browse thousands of online tabletop classics from industry leading game developers.",
	imageUrl = "/images/board-games-header.jpg",
}) {
	return (
		<div
			data-theme="dim"
			className="relative w-full max-w-6xl mx-auto rounded-xl overflow-hidden bg-[#1a2c38] border border-base-content/5 min-h-[150px] md:min-h-[175px] flex items-center"
		>
			{/* Background Image */}
			<img
				src={imageUrl}
				alt={`${title} header`}
				className="absolute inset-0 w-full h-full object-cover object-right pointer-events-none select-none"
			/>

			{/* Left-to-right dark gradient overlay so text stays readable on all screen sizes */}
			<div className="absolute inset-0 bg-gradient-to-r from-[#1a2c38] via-[#1a2c38]/85 to-transparent pointer-events-none" />

			{/* Text Content */}
			<div className="relative z-10 w-full px-6 lg:px-10 py-8">
				<div className="max-w-2xl">
					<h1 className="text-2xl md:text-3xl font-bold text-white mb-2 tracking-tight">
						{title}
					</h1>
					<p className="text-sm md:text-[15px] text-base-content/70 leading-relaxed">
						{description}
					</p>
				</div>
			</div>
		</div>
	);
}
