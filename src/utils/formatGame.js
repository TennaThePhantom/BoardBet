// e.g. "2017 · 1-4 players". Leaves out anything BGG has no value for.
export function formatGameMeta({ yearPublished, minPlayers, maxPlayers }) {
	// BGG stores ancient games as negative years
	const year = yearPublished < 0 ? `${-yearPublished} BC` : yearPublished;
	const min = minPlayers ?? maxPlayers;
	const max = Math.max(min ?? 0, maxPlayers ?? 0);
	const range = min === max ? `${max}` : `${min}-${max}`;
	const players = max > 0 && `${range} ${max === 1 ? "player" : "players"}`;

	return [year, players].filter(Boolean).join(" · ");
}
