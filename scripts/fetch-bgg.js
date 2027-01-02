// Fetches board game data from BoardGameGeek's XML API2 and writes it to
// src/data/games.json. Runs locally in Node only; the React app just imports
// the resulting JSON.
//
//   PowerShell:  $env:BGG_API_KEY="your-key"; node scripts/fetch-bgg.js
//   bash/zsh:    BGG_API_KEY=your-key node scripts/fetch-bgg.js
//
// To change which games a page shows, edit scripts/page-games.js. New Releases
// and the trending row come from BGG's current hot list.

import { mkdir, writeFile } from "node:fs/promises";
import { dirname } from "node:path";
import { setTimeout as sleep } from "node:timers/promises";
import { fileURLToPath } from "node:url";
import { decodeHTML, decodeXML } from "entities";
import { XMLParser } from "fast-xml-parser";
import { PAGE_GAMES } from "./page-games.js";

// No "www": a redirect to another host would drop the Authorization header.
const BASE_URL = "https://boardgamegeek.com/xmlapi2";
const OUTPUT_FILE = fileURLToPath(
	new URL("../src/data/games.json", import.meta.url),
);
const BATCH_SIZE = 20; // BGG's maximum IDs per request
const MAX_HOT_GAMES = 60;
const NEW_RELEASE_YEARS = 3; // This year, the two before it, and anything upcoming
const DELAY_MS = 5000; // Faster than this and BGG returns 500/503
const TIMEOUT_MS = 30000;

const API_KEY = process.env.BGG_API_KEY?.trim();

// Values stay as raw strings (so a game called "1830" isn't turned into a
// number) and entities are decoded below, where we know which kind to expect.
const parser = new XMLParser({
	ignoreAttributes: false,
	attributeNamePrefix: "",
	parseTagValue: false,
	parseAttributeValue: false,
	processEntities: false,
	// These are arrays even when the response contains only one of them.
	// Attributes are excluded because <rank> has one called "name".
	isArray: (tagName, _path, _isLeaf, isAttribute) =>
		!isAttribute && ["item", "name", "link", "rank"].includes(tagName),
});

async function fetchItems(path) {
	const response = await fetch(`${BASE_URL}${path}`, {
		headers: { Authorization: `Bearer ${API_KEY}` },
		signal: AbortSignal.timeout(TIMEOUT_MS),
	});
	const body = await response.text();

	if (!response.ok) {
		const hint =
			response.status === 401 || response.status === 403
				? " (check BGG_API_KEY)"
				: "";
		throw new Error(`HTTP ${response.status} ${response.statusText}${hint}`);
	}

	// `true` validates first, so malformed XML throws.
	const xml = parser.parse(body, true);
	if (xml.items === undefined) {
		throw new Error(`Unexpected response: ${body.slice(0, 200)}`);
	}
	return xml.items.item ?? [];
}

// BGG uses 0 (or "Not Ranked") for unknown values; store those as null.
function toNumber(value) {
	const number = Number(value);
	return Number.isFinite(number) && number !== 0 ? number : null;
}

function round(value) {
	const number = toNumber(value);
	return number === null ? null : Math.round(number * 100) / 100;
}

function toUrl(value) {
	if (!value) return null;
	const url = decodeXML(value).trim();
	return url.startsWith("//") ? `https:${url}` : url;
}

function toGame(item) {
	const names = item.name ?? [];
	const primaryName = names.find((n) => n.type === "primary") ?? names[0];
	const ratings = item.statistics?.ratings;
	const overallRank = ratings?.ranks?.rank?.find(
		(r) => r.name === "boardgame",
	);
	const linksOfType = (type) =>
		(item.link ?? [])
			.filter((link) => link.type === type)
			.map((link) => decodeXML(link.value));

	return {
		id: Number(item.id),
		name: decodeXML(primaryName?.value ?? `Game ${item.id}`),
		// Descriptions are HTML-escaped text inside XML, so they decode twice.
		description: decodeHTML(decodeXML(item.description ?? "")).trim(),
		image: toUrl(item.image),
		thumbnail: toUrl(item.thumbnail),
		yearPublished: toNumber(item.yearpublished?.value),
		minPlayers: toNumber(item.minplayers?.value),
		maxPlayers: toNumber(item.maxplayers?.value),
		playingTime: toNumber(item.playingtime?.value),
		averageRating: round(ratings?.average?.value),
		rank: toNumber(overallRank?.value),
		weight: round(ratings?.averageweight?.value),
		categories: linksOfType("boardgamecategory"),
		mechanics: linksOfType("boardgamemechanic"),
	};
}

async function getHotIds() {
	console.log("Fetching the BGG hot list...");
	const hotItems = await fetchItems("/hot");
	return hotItems.slice(0, MAX_HOT_GAMES).map((item) => item.id);
}

function getPageById() {
	const pageById = new Map();
	for (const [page, ids] of Object.entries(PAGE_GAMES)) {
		for (const id of ids.map(String)) {
			if (pageById.has(id)) {
				throw new Error(`Game ${id} is on both ${pageById.get(id)} and ${page}`);
			}
			pageById.set(id, page);
		}
	}
	return pageById;
}

async function main() {
	if (!API_KEY) {
		throw new Error("BGG_API_KEY is not set.");
	}

	const pageById = getPageById();
	const hotIds = await getHotIds();
	await sleep(DELAY_MS);
	// Hot games go first, in hotness order; the rest follow in page order.
	const ids = [...new Set([...hotIds, ...pageById.keys()])];
	const oldestNewRelease = new Date().getFullYear() - NEW_RELEASE_YEARS + 1;
	const batchCount = Math.ceil(ids.length / BATCH_SIZE);
	const gamesById = new Map();

	for (let i = 0; i < batchCount; i++) {
		if (i > 0) await sleep(DELAY_MS);

		const batch = ids.slice(i * BATCH_SIZE, (i + 1) * BATCH_SIZE);
		const label = `Batch ${i + 1}/${batchCount}`;
		try {
			const items = await fetchItems(`/thing?id=${batch.join(",")}&stats=1`);
			for (const item of items) gamesById.set(item.id, toGame(item));
			console.log(`${label}: ${items.length} of ${batch.length} games`);
		} catch (error) {
			console.error(`${label} failed, skipping: ${error.message}`);
		}
	}

	const games = ids
		.filter((id) => gamesById.has(id))
		.map((id) => {
			const game = gamesById.get(id);
			const hotPage =
				game.yearPublished >= oldestNewRelease ? "new-releases" : "home";
			return {
				...game,
				page: pageById.get(id) ?? hotPage,
			};
		});
	if (games.length === 0) {
		throw new Error("No games fetched; leaving games.json unchanged.");
	}

	const output = {
		source: "BoardGameGeek",
		attribution:
			"Powered by BoardGameGeek. Game data and images from https://boardgamegeek.com",
		fetchedAt: new Date().toISOString(),
		games,
	};
	await mkdir(dirname(OUTPUT_FILE), { recursive: true });
	await writeFile(OUTPUT_FILE, `${JSON.stringify(output, null, 2)}\n`);
	console.log(`Wrote ${games.length} of ${ids.length} games to ${OUTPUT_FILE}`);
}

main().catch((error) => {
	console.error(`Error: ${error.message}`);
	process.exitCode = 1;
});
