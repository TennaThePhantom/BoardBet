import React, { useRef } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { Home, Sparkles, Flame, Spade, LayoutGrid, X } from "lucide-react";
import { GAME_ROUTES } from "./navConfig";

// Primary destinations shown directly in the dock
const DOCK_ITEMS = [
	{ label: "Home", icon: Home, path: "/", end: true },
	{ label: "New", icon: Sparkles, path: "/new-releases" },
	{ label: "Originals", icon: Flame, path: "/boardbet-originals" },
	{ label: "Cards", icon: Spade, path: "/card-games" },
];

const DOCK_PATHS = DOCK_ITEMS.map((i) => i.path);
const MORE_ROUTES = GAME_ROUTES.filter((r) => !DOCK_PATHS.includes(r.path));

/**
 * BottomNav — mobile only (< 768px). Replaces the sidebar entirely.
 * Uses DaisyUI's `dock` (the v5 successor of `btm-nav`), which is fixed to the
 * bottom and already pads for env(safe-area-inset-bottom). NavLink sets
 * aria-current="page" on the active route, which `dock` highlights.
 */
export default function BottomNav() {
	const moreRef = useRef(null);
	const { pathname } = useLocation();
	const moreActive = MORE_ROUTES.some((r) => r.path === pathname);

	const itemClass = "min-h-11 min-w-11 text-base-content/60 aria-[current=page]:text-primary";

	return (
		<>
			<nav
				aria-label="Primary"
				data-theme="dim"
				className="dock md:hidden z-40 bg-base-200 border-t border-base-content/10 pb-[env(safe-area-inset-bottom)]"
			>
				{DOCK_ITEMS.map(({ label, icon: Icon, path, end }) => (
					<NavLink key={path} to={path} end={end} className={itemClass}>
						<Icon size={20} aria-hidden="true" />
						<span className="dock-label">{label}</span>
					</NavLink>
				))}

				<button
					type="button"
					onClick={() => moreRef.current?.showModal()}
					aria-haspopup="dialog"
					aria-current={moreActive ? "page" : undefined}
					className={itemClass}
				>
					<LayoutGrid size={20} aria-hidden="true" />
					<span className="dock-label">More</span>
				</button>
			</nav>

			{/* "More" bottom sheet with the remaining game categories */}
			<dialog ref={moreRef} className="modal modal-bottom md:hidden" data-theme="dim">
				<div className="modal-box bg-base-200 pb-[calc(1.5rem+env(safe-area-inset-bottom))]">
					<div className="flex items-center justify-between mb-3">
						<h2 className="text-base font-bold text-white">All Games</h2>
						<form method="dialog">
							<button
								className="btn btn-ghost btn-circle w-11 h-11"
								aria-label="Close"
							>
								<X size={20} />
							</button>
						</form>
					</div>

					<ul className="grid grid-cols-2 gap-2">
						{MORE_ROUTES.map(({ label, icon: Icon, path }) => (
							<li key={path}>
								<NavLink
									to={path}
									onClick={() => moreRef.current?.close()}
									className={({ isActive }) =>
										`flex items-center gap-2.5 min-h-12 px-3 rounded-lg text-sm font-medium transition-colors ${
											isActive
												? "bg-base-content/15 text-white"
												: "bg-base-300/60 text-base-content/80 hover:bg-base-content/10"
										}`
									}
								>
									<Icon size={18} className="shrink-0" aria-hidden="true" />
									<span className="truncate">{label}</span>
								</NavLink>
							</li>
						))}
					</ul>
				</div>
				<form method="dialog" className="modal-backdrop">
					<button aria-label="Close">close</button>
				</form>
			</dialog>
		</>
	);
}
