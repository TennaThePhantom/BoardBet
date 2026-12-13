// src/App.jsx
import { Routes, Route } from "react-router-dom";
import SideBar from "./layout/Sidebar";
import Navbar from "./layout/Navbar";
import Home from "./pages/HomePage";
import NewReleasesPage from "./pages/NewReleasesPage";
import Footer from "./layout/Footer";

function App() {
	return (
		<div className="flex min-h-screen bg-base-300" data-theme="dim">
			{/* Sidebar — make it sticky so it stays put while scrolling */}
			<div className="sticky top-0 h-screen shrink-0">
				<SideBar />
			</div>

			{/* Main content column — grows and scrolls with the page */}
			<div className="flex-1 flex flex-col min-w-0">
				<Navbar />

				<main className="flex-1">
					<div className="p-6 space-y-6">
						<Routes>
							<Route path="/" element={<Home />} />
							<Route path="/new-releases" element={<NewReleasesPage />} />
						</Routes>
					</div>
				</main>

				<Footer />
			</div>
		</div>
	);
}

export default App;