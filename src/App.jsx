// src/App.jsx
import {
	lazy,
	Suspense,
	useCallback,
	useEffect,
	useState,
	useSyncExternalStore,
} from "react";
import { Routes, Route, useLocation, useNavigationType } from "react-router-dom";
import SideBar from "./layout/Sidebar";
import BottomNav from "./layout/BottomNav";
import Navbar from "./layout/Navbar";
import Footer from "./layout/Footer";

// Each page's code is only downloaded when it's visited
const Home = lazy(() => import("./pages/HomePage"));
const NewReleasesPage = lazy(() => import("./pages/NewReleasesPage"));
const ClassicGamesPage = lazy(() => import("./pages/ClassicGamesPage"));
const BoardBetOriginalsPage = lazy(() => import("./pages/BoardBetOriginalsPage"));
const OnlyOnBoardBetPage = lazy(() => import("./pages/OnlyOnBoardBetPage"));
const HasbroGamesPage = lazy(() => import("./pages/HasbroGamesPage"));
const CardGamesPage = lazy(() => import("./pages/CardGamesPage"));
const DiceGamesPage = lazy(() => import("./pages/DiceGamesPage"));
const StrategyGamesPage = lazy(() => import("./pages/StrategyGamesPage"));
const PartyGamesPage = lazy(() => import("./pages/PartyGamesPage"));

// Matches Tailwind's `lg` breakpoint. Laptop & up (>= 1024px): the sidebar
// pushes content. Tablet (768px - 1023px): it overlays with a backdrop.
const DESKTOP_QUERY = "(min-width: 1024px)";

function useMediaQuery(query) {
	return useSyncExternalStore(
		(cb) => {
			const mql = window.matchMedia(query);
			mql.addEventListener("change", cb);
			return () => mql.removeEventListener("change", cb);
		},
		() => window.matchMedia(query).matches,
	);
}

function App() {
	const isDesktop = useMediaQuery(DESKTOP_QUERY);
	const isOverlay = !isDesktop;

	// Single source of truth for the sidebar across breakpoints:
	//  - laptop/desktop: open = expanded (pushes), closed = 72px rail
	//  - tablet: open = overlay panel + backdrop, closed = 72px rail
	//  - mobile: ignored (BottomNav is used instead)
	const [sidebarOpen, setSidebarOpen] = useState(isDesktop);
	const toggleSidebar = useCallback(() => setSidebarOpen((o) => !o), []);
	const closeSidebar = useCallback(() => setSidebarOpen(false), []);

	// Reset to the breakpoint's default whenever we cross it (open on desktop,
	// closed in overlay mode) — adjusted during render, not in an effect.
	const [prevIsDesktop, setPrevIsDesktop] = useState(isDesktop);
	if (prevIsDesktop !== isDesktop) {
		setPrevIsDesktop(isDesktop);
		setSidebarOpen(isDesktop);
	}

	// Overlay mode: Escape closes, and lock background scroll while open
	const overlayOpen = isOverlay && sidebarOpen;
	useEffect(() => {
		if (!overlayOpen) return;
		const onKey = (e) => e.key === "Escape" && closeSidebar();
		document.addEventListener("keydown", onKey);
		document.body.classList.add("overflow-hidden");
		return () => {
			document.removeEventListener("keydown", onKey);
			document.body.classList.remove("overflow-hidden");
		};
	}, [overlayOpen, closeSidebar]);

	// Start new pages at the top; back/forward keeps the browser's position
	const { pathname } = useLocation();
	const navigationType = useNavigationType();
	useEffect(() => {
		if (navigationType !== "POP") window.scrollTo(0, 0);
	}, [pathname, navigationType]);

	return (
		<div className="flex min-h-dvh bg-base-300" data-theme="dim">
			<SideBar
				open={sidebarOpen}
				isOverlay={isOverlay}
				onToggle={toggleSidebar}
				onClose={closeSidebar}
			/>

			{/* Main content column — min-w-0 lets it shrink instead of overflowing.
			    Bottom padding on mobile keeps content clear of the fixed BottomNav. */}
			<div className="flex-1 flex flex-col min-w-0 pb-[calc(4rem+env(safe-area-inset-bottom))] md:pb-0">
				<Navbar />

				<main className="flex-1 min-w-0">
					<div className="p-3 sm:p-4 lg:p-6 space-y-6">
						<Suspense fallback={<div className="min-h-dvh" />}>
							<Routes>
								<Route path="/" element={<Home />} />
								<Route path="/new-releases" element={<NewReleasesPage />} />
								<Route path="/classic-games" element={<ClassicGamesPage />} />
								<Route path="/boardbet-originals" element={<BoardBetOriginalsPage />} />
								<Route path="/only-on-boardbet" element={<OnlyOnBoardBetPage />} />
								<Route path="/hasbro-games" element={<HasbroGamesPage />} />
								<Route path="/card-games" element={<CardGamesPage />} />
								<Route path="/dice-games" element={<DiceGamesPage />} />
								<Route path="/strategy-games" element={<StrategyGamesPage />} />
								<Route path="/party-games" element={<PartyGamesPage />} />
							</Routes>
						</Suspense>
					</div>
				</main>

				<Footer />
			</div>

			<BottomNav />
		</div>
	);
}

export default App;
