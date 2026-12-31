import {
	Heart,
	History,
	Users,
	Sparkles,
	Gem,
	Flame,
	Zap,
	Gamepad2,
	Spade,
	Dices,
	Swords,
	PartyPopper,
	Gift,
	FileText,
	Newspaper,
	Calendar,
	Handshake,
	ShieldCheck,
	Headset,
	HelpCircle,
	MessageSquare,
	Lock,
} from "lucide-react";

// Single source of truth for navigation, shared by the Sidebar (tablet/desktop)
// and the BottomNav (mobile).
export const MENU_CONFIG = [
	{
		id: "top",
		title: null,
		items: [
			{ label: "Favorites", icon: Heart },
			{ label: "Recent", icon: History },
			{ label: "Custom Lobbies", icon: Users },
		],
	},
	{
		id: "games",
		title: "GAMES",
		items: [
			{ label: "New Releases", icon: Sparkles, path: "/new-releases" },
			{ label: "Classic Games", icon: Gem, path: "/classic-games" },
			{ label: "BoardBet Originals", icon: Flame, path: "/boardbet-originals" },
			{ label: "Only On BoardBet", icon: Zap, path: "/only-on-boardbet" },
			{ label: "Hasbro Games", icon: Gamepad2, path: "/hasbro-games" },
			{ label: "Card Games", icon: Spade, path: "/card-games" },
			{ label: "Dice Games", icon: Dices, path: "/dice-games" },
			{ label: "Strategy Games", icon: Swords, path: "/strategy-games" },
			{ label: "Party Games", icon: PartyPopper, path: "/party-games" },
		],
	},
	{
		id: "second",
		title: null,
		items: [
			{
				label: "Promotions",
				icon: Gift,
				subItems: [{ label: "Coming soon", icon: Lock }],
			},
			{ label: "Blog", icon: FileText },
			{ label: "News", icon: Newspaper },
			{ label: "Events", icon: Calendar },
		],
	},
	{
		id: "third",
		title: null,
		items: [
			{
				label: "Sponsorships",
				icon: Handshake,
				subItems: [{ label: "Coming soon", icon: Lock }],
			},
			{ label: "Responsible Gaming", icon: ShieldCheck },
			{ label: "Live Support", icon: Headset },
			{ label: "Help Center", icon: HelpCircle },
			{ label: "Community", icon: MessageSquare },
		],
	},
];

export const GAME_ROUTES = MENU_CONFIG.find((s) => s.id === "games").items;
