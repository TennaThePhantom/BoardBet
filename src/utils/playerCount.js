// Placeholder "playing" number. Derived from the ID so a game always shows the
// same count wherever it appears; Originals carry their own.
export function getPlayerCount(game) {
	return game.players ?? ((game.id * 7919) % 900) + 12;
}
