import {
	Anchor,
	Bomb,
	Box,
	Castle,
	CircleDollarSign,
	Club,
	Coins,
	Crown,
	Diamond,
	Dices,
	Egg,
	Fish,
	Flag,
	Flame,
	Gem,
	Ghost,
	Grid3X3,
	Heart,
	Hourglass,
	Key,
	Map,
	Puzzle,
	Rocket,
	Shield,
	Skull,
	Spade,
	Star,
	Sword,
	Swords,
	Target,
	TrendingUp,
	Zap,
} from "lucide-react";

const ORIGINALS = [
	["BLACKJACK", 1101, "Cards", Spade, "from-[#ff2a43] to-[#e61b33]"],
	["PLINKO", 836, "Arcade", CircleDollarSign, "from-[#a642ff] to-[#8a2be2]", "10000x"],
	["MINES", 725, "Arcade", Bomb, "from-[#008dff] to-[#0070cc]"],
	["KENO", 972, "Numbers", Grid3X3, "from-[#4b8afb] to-[#1e4db7]"],
	["DICE", 377, "Dice", Dices, "from-[#9d44ff] to-[#7c22ff]"],
	["CHICKEN", 181, "Arcade", Ghost, "from-[#5b63ff] to-[#3a41ff]"],
	["CRASH", 245, "Arcade", TrendingUp, "from-[#ffb11a] via-[#1c65f8] to-[#1448b3]"],
	["LIMBO", 256, "Numbers", Box, "from-[#ffc212] to-[#ff9900]", "900x"],
	["HILO", 412, "Cards", Diamond, "from-[#00c2a8] to-[#00897b]"],
	["BACCARAT", 298, "Cards", Club, "from-[#1fbf5b] to-[#0e8a3c]"],
	["VIDEO POKER", 167, "Cards", Heart, "from-[#ff4f8b] to-[#d81b60]"],
	["DRAGON TOWER", 534, "Adventure", Castle, "from-[#ff7a18] to-[#d84315]"],
	["DIAMONDS", 389, "Arcade", Gem, "from-[#22c1f1] to-[#0288d1]"],
	["PIRATE COVE", 143, "Adventure", Anchor, "from-[#26a69a] to-[#00695c]"],
	["MEEPLE KING", 621, "Board", Crown, "from-[#ffca28] to-[#f57f17]", "500x"],
	["TREASURE MAP", 204, "Adventure", Map, "from-[#c0853f] to-[#8d5524]"],
	["SKULL ROLL", 318, "Dice", Skull, "from-[#78909c] to-[#37474f]"],
	["ROCKET RUN", 457, "Arcade", Rocket, "from-[#ff5252] via-[#a642ff] to-[#5b2be2]", "5000x"],
	["KNIGHT FALL", 96, "Board", Sword, "from-[#5c6bc0] to-[#283593]"],
	["BULLSEYE", 232, "Arcade", Target, "from-[#ef5350] to-[#b71c1c]"],
	["VAULT KEYS", 158, "Adventure", Key, "from-[#ffb300] to-[#c77800]"],
	["COIN FLIP", 683, "Numbers", Coins, "from-[#66bb6a] to-[#2e7d32]"],
	["TILE RUSH", 119, "Board", Puzzle, "from-[#ab47bc] to-[#6a1b9a]"],
	["LUCKY CATCH", 274, "Arcade", Fish, "from-[#29b6f6] to-[#01579b]"],
	["LAST STAND", 87, "Board", Shield, "from-[#42a5f5] to-[#1565c0]"],
	["SAND TIMER", 135, "Board", Hourglass, "from-[#ffa726] to-[#e65100]"],
	["CAPTURE", 191, "Board", Flag, "from-[#ec407a] to-[#ad1457]"],
	["GOLDEN EGG", 346, "Arcade", Egg, "from-[#ffd54f] to-[#ffa000]", "1000x"],
];

// The page's "Load More" adds 13 games at a time, 10 times over. Each batch has
// every one of these 13 types, paired with a different one of the 10 prefixes.
const PREFIXES = [
	"LUCKY",
	"GOLDEN",
	"WILD",
	"TURBO",
	"MEGA",
	"MYSTIC",
	"ROYAL",
	"NEON",
	"SHADOW",
	"COSMIC",
];
const TYPES = [
	["ACES", "Cards", Spade],
	["DICE", "Dice", Dices],
	["GEMS", "Arcade", Gem],
	["CASTLE", "Adventure", Castle],
	["ROCKETS", "Arcade", Rocket],
	["PIRATES", "Adventure", Anchor],
	["CROWNS", "Board", Crown],
	["TILES", "Board", Puzzle],
	["BLADES", "Adventure", Swords],
	["STARS", "Arcade", Star],
	["FLAMES", "Arcade", Flame],
	["COINS", "Numbers", Coins],
	["BOLT", "Numbers", Zap],
];
const MORE_ORIGINALS = PREFIXES.flatMap((_, batch) =>
	TYPES.map(([type, category, icon], i) => {
		const prefix = PREFIXES[(batch + i) % PREFIXES.length];
		const gradient = ORIGINALS[(batch * 5 + i * 3) % ORIGINALS.length][4];
		const players = 40 + (((batch * TYPES.length + i) * 137) % 760);
		return [`${prefix} ${type}`, players, category, icon, gradient];
	}),
);

// Player counts are placeholders
export const boardBetOriginals = [...ORIGINALS, ...MORE_ORIGINALS].map(
	([name, players, category, icon, gradient, badge]) => ({
		id: name,
		name,
		players,
		categories: [category],
		icon,
		gradient,
		badge,
	}),
);

export const originalsTiers = [boardBetOriginals];
