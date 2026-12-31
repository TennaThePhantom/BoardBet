import React from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
	return (
		<header
			data-theme="dim"
			className="w-full h-16 bg-base-200 flex items-center justify-between gap-3 px-3 sm:px-6 lg:px-12 border-b border-base-content/5 z-10"
		>
			{/* Left side - Brand Logo */}
			<Link to="/" className="flex items-center shrink-0 cursor-pointer min-h-11">
				<h1 className="text-2xl sm:text-3xl font-black italic tracking-tighter text-white select-none">
					BoardBet
				</h1>
			</Link>

			{/* Right side - Authentication Buttons */}
			<div className="flex items-center gap-2 sm:gap-4 shrink-0">
				<button className="btn btn-md h-11 md:h-10 min-h-0 px-3 sm:px-5 border-none bg-base-content/10 hover:bg-base-content/20 text-white text-sm font-semibold capitalize rounded-md transition-colors">
					Sign In
				</button>
				<button className="btn btn-md h-11 md:h-10 min-h-0 px-3 sm:px-5 border-none bg-[#1475e1] hover:bg-[#4392ec] text-white text-sm font-semibold capitalize rounded-md transition-colors">
					Register
				</button>
			</div>
		</header>
	);
}
