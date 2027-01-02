import gamesData from "./games.json";

// Keys match the page routes, e.g. gamesByPage["card-games"]
const gamesByPage = Object.groupBy(gamesData.games, (game) => game.page);

// In BGG hotness order. None of these are in another page's own list.
export const trendingGames = (gamesByPage.home ?? []).slice(0, 12);

// Which games from other pages still suit a page once its own run out
const ADVENTURE_CATEGORIES = [
	"Adventure",
	"Animals",
	"Environmental",
	"Exploration",
	"Fantasy",
	"Horror",
];
const MATCHES_THEME = {
	"new-releases": (g) => g.yearPublished >= 2022,
	"classic-games": (g) => g.yearPublished < 1990,
	"only-on-boardbet": (g) =>
		g.categories.some((c) => ADVENTURE_CATEGORIES.includes(c)),
	"hasbro-games": (g) => g.weight < 2 && g.yearPublished < 2012,
	"card-games": (g) => g.categories.includes("Card Game"),
	"dice-games": (g) =>
		g.categories.includes("Dice") || g.mechanics.includes("Dice Rolling"),
	"strategy-games": (g) => g.weight >= 2.5,
	"party-games": (g) =>
		g.categories.includes("Party Game") || g.maxPlayers >= 8,
};

function shuffle(list) {
	const result = [...list];
	for (let i = result.length - 1; i > 0; i--) {
		const j = Math.floor(Math.random() * (i + 1));
		[result[i], result[j]] = [result[j], result[i]];
	}
	return result;
}

const tiersCache = new Map();

// Every game, in the order a page should reveal them: its own games, then
// similar ones from other pages, then the rest at random. Cached so the random
// part keeps its order until the site is reloaded.
export function getPageTiers(page) {
	if (!tiersCache.has(page)) {
		const others = gamesData.games.filter((game) => game.page !== page);
		const { similar = [], rest = [] } = Object.groupBy(others, (game) =>
			MATCHES_THEME[page](game) ? "similar" : "rest",
		);
		tiersCache.set(page, [gamesByPage[page] ?? [], similar, shuffle(rest)]);
	}
	return tiersCache.get(page);
}
