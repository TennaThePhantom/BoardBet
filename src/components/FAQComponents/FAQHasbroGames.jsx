import React, { useState } from "react";

const GAME_TYPES = [
	{
		name: "Family classics",
		text: "Household-name board games that generations have grown up playing. They're easy to learn, great for all ages and full of friendly rivalry.",
	},
	{
		name: "Property & trading games",
		text: "Buy, build and bargain your way to victory. Hasbro's trading games reward bold deals and a bit of luck with the dice.",
	},
	{
		name: "Deduction games",
		text: "Gather clues, make accusations and solve the mystery before anyone else. Deduction games are perfect for players who love a puzzle.",
	},
	{
		name: "Two-player games",
		text: "Quick head-to-head games of hidden placement, pattern lining-up and tactical guessing that are ideal for a fast match.",
	},
	{
		name: "Word games",
		text: "Crossword-style tile games that test your vocabulary and your eye for high-scoring board squares.",
	},
	{
		name: "Strategy & war games",
		text: "Hasbro's strategy brands include classic games of world conquest and tactical battles for players who like to plan ahead.",
	},
];

const MECHANICS = [
	{ label: "roll and move", href: "/mechanics/roll-and-move" },
	{ label: "trading", href: "/mechanics/trading" },
	{ label: "deduction", href: "/mechanics/deduction" },
	{ label: "area control", href: "/mechanics/area-control" },
	{ label: "set collection", href: "/mechanics/set-collection" },
	{ label: "hidden placement", href: "/mechanics/hidden-placement" },
	{ label: "tile laying", href: "/mechanics/tile-laying" },
];

const EXCLUSIVES = [
	{
		title: "Monopoly",
		publisher: "Hasbro Gaming",
		text: "The iconic property-trading game. Buy streets, build houses and hotels, and collect rent until you're the last player standing.",
	},
	{
		title: "Clue",
		publisher: "Hasbro Gaming",
		text: "Work out who did it, where and with what in this classic murder-mystery deduction game.",
	},
	{
		title: "Risk",
		publisher: "Hasbro Gaming",
		text: "Deploy your armies, form uneasy alliances and battle for control of the world in this classic strategy game.",
	},
	{
		title: "Battleship",
		publisher: "Hasbro Gaming",
		text: "Hide your fleet and call your shots in this tense two-player guessing game.",
	},
	{
		title: "Connect 4",
		publisher: "Hasbro Gaming",
		text: "Drop your discs and be the first to line up four in a row. Quick to learn, surprisingly tactical.",
	},
];

const PUBLISHERS = [
	{
		name: "Hasbro Gaming",
		text: "Hasbro's core family games brand, home to many of the most recognisable board games in the world.",
	},
	{
		name: "Avalon Hill",
		text: "A Hasbro brand known for strategy and war games, perfect for players who enjoy deeper, longer sessions.",
	},
	{
		name: "Parker Brothers",
		text: "A classic name in family board games, with titles that have been played for decades.",
	},
	{
		name: "Milton Bradley",
		text: "Another long-standing Hasbro brand, responsible for many beloved family and children's games.",
	},
];

const TIPS = [
	{
		name: "Check the house rules",
		text: "Many families play Hasbro classics with their own house rules. Check each table's settings so you know which rules are in play.",
	},
	{
		name: "Trade smart",
		text: "In property games, completing a colour set early is often worth more than holding lots of single properties.",
	},
	{
		name: "Take good notes",
		text: "In deduction games, keep track of every clue you see and every guess others make. Small details crack the case.",
	},
	{
		name: "Think two moves ahead",
		text: "In quick two-player games, always check whether your move sets up your opponent before you commit.",
	},
	{
		name: "Know your limits",
		text: "Board games should be fun. Pick sessions that fit your schedule and energy, and if you're playing for stakes, set a budget and know when to call it a night.",
	},
];

const PURCHASE_STEPS = [
	"Browse the Hasbro Games page and open a game's detail page to see its player count, playtime and available editions.",
	"Choose how you want to play: join a free casual table or unlock the full digital edition with extra boards and themes.",
	"Check out securely with a card, digital wallet or BoardBet credits from your account balance.",
	"Your unlocked game appears in your library instantly, ready to play with friends.",
];

const linkClass = "link font-semibold";

function Section({ title, children }) {
	return (
		<section className="space-y-3">
			<h2 className="text-xl font-bold text-base-content">{title}</h2>
			{children}
		</section>
	);
}

function DefinitionList({ items, titleKey = "name" }) {
	return (
		<ul className="space-y-3">
			{items.map((item) => (
				<li key={item[titleKey]}>
					<strong className="text-base-content">{item[titleKey]}:</strong>{" "}
					{item.text}
				</li>
			))}
		</ul>
	);
}

export default function FAQHasbroGames() {
	const [isExpanded, setIsExpanded] = useState(false);

	return (
		<article className="w-full max-w-4xl mx-auto bg-base-300 rounded-box p-5 md:p-8 text-sm leading-relaxed break-words text-base-content">
			<div
				id="hasbro-games-faq-content"
				className={`relative space-y-8 ${
					isExpanded ? "" : "max-h-125 overflow-hidden"
				}`}
			>
			<header className="space-y-3">
				<h1 className="text-2xl font-black text-base-content">
					Play Hasbro Board Games Online: Family Favourites on BoardBet
				</h1>
				<p>
					Hasbro is behind many of the most famous board games ever made.
					These family favourites have been part of game nights for
					generations, and now you can play them online with friends anywhere.
				</p>
				<p>
					Our Hasbro collection includes titles from brands such as Hasbro
					Gaming, Avalon Hill and Parker Brothers, giving you plenty of choice
					about what to play.
				</p>
				<p>
					You'll find classic{" "}
					<a href="/categories/trading" className={linkClass}>
						property-trading games
					</a>
					,{" "}
					<a href="/categories/deduction" className={linkClass}>
						deduction mysteries
					</a>{" "}
					and{" "}
					<a href="/categories/strategy" className={linkClass}>
						strategy games
					</a>{" "}
					alongside quick two-player favourites.
				</p>
				<p>
					We also have Hasbro{" "}
					<a href="/categories/word" className={linkClass}>
						word games
					</a>
					,{" "}
					<a href="/categories/family" className={linkClass}>
						family games
					</a>{" "}
					and{" "}
					<a href="/categories/party" className={linkClass}>
						party games
					</a>
					, so there's something for every kind of player.
				</p>
				<p>
					Read on to learn more about our Hasbro games, or{" "}
					<a href="/news" className={linkClass}>
						see the latest Hasbro news on BoardBet
					</a>
					. Be sure to check out our{" "}
					<a href="/recap/2026-11" className={linkClass}>
						monthly recap for November 2026
					</a>{" "}
					and{" "}
					<a href="/recap/2025" className={linkClass}>
						yearly recap for 2025
					</a>{" "}
					for the most-played Hasbro games and biggest wins.
				</p>
			</header>

			<Section title="What Kinds of Hasbro Games Can I Play?">
				<p>
					Hasbro makes games for every age and play style. Here are some of
					the types of Hasbro games you'll find on BoardBet:
				</p>
				<DefinitionList items={GAME_TYPES} />
			</Section>

			<Section title="Popular Features, Mechanics & Themes in Hasbro Games">
				<p>
					Hasbro games are built on simple, accessible mechanics that make them
					easy to teach and fun to replay.
				</p>
				<p>
					Popular mechanics include{" "}
					{MECHANICS.map((m, i) => (
						<React.Fragment key={m.label}>
							<a href={m.href} className={linkClass}>
								{m.label}
							</a>
							{i < MECHANICS.length - 2
								? ", "
								: i === MECHANICS.length - 2
									? " and "
									: ""}
						</React.Fragment>
					))}
					. Online play handles the banking, scoring and setup so you can
					focus on the game.
				</p>
				<p>
					Hasbro games cover themes from{" "}
					<a href="/themes/business" className={linkClass}>
						business
					</a>{" "}
					and{" "}
					<a href="/themes/mystery" className={linkClass}>
						mystery
					</a>{" "}
					to{" "}
					<a href="/themes/war" className={linkClass}>
						military strategy
					</a>{" "}
					and{" "}
					<a href="/themes/naval" className={linkClass}>
						naval battles
					</a>
					.
				</p>
				<p>
					Many titles also come in themed editions, which is one more reason
					to explore the Hasbro collection on BoardBet.
				</p>
			</Section>

			<Section title="How to Play Hasbro Games Online">
				<p>
					Playing Hasbro games on BoardBet is easy. Just create your account,
					pick a title and join a table, either with friends or with players
					matched by skill level.
				</p>
				<p>
					Take a look at our{" "}
					<a href="/guides/getting-started" className={linkClass}>
						board game beginner's guide
					</a>{" "}
					for the basics. We also have{" "}
					<a href="/guides/how-to-play" className={linkClass}>
						how-to-play walkthroughs
					</a>{" "}
					for every Hasbro title, plus a list of the{" "}
					<a href="/guides/best-for-beginners" className={linkClass}>
						best games for beginners
					</a>
					. Make sure you understand a game's rules before you start.
				</p>
			</Section>

			<Section title="Try Hasbro Games for Free">
				<p>
					Many Hasbro games on BoardBet can be played in{" "}
					<a href="/demo" className={linkClass}>
						demo mode
					</a>
					, so you can practise against AI opponents for free.
				</p>
				<p>
					Hosting a family game night? Set up a{" "}
					<a href="/lobbies" className={linkClass}>
						private custom lobby
					</a>{" "}
					and invite everyone with a single link.
				</p>
			</Section>

			<Section title="Best Hasbro Games on BoardBet">
				<p>
					We've hand-picked some of the most popular Hasbro games to play on
					BoardBet:
				</p>
				<ul className="space-y-3">
					{EXCLUSIVES.map((game) => (
						<li key={game.title}>
							<strong className="text-base-content">{game.title}</strong>{" "}
							<span className="text-base-content/50">
								({game.publisher})
							</span>
							: {game.text}
						</li>
					))}
				</ul>
				<p>
					Learn more about the{" "}
					<a href="/originals/features" className={linkClass}>
						features and modes available on BoardBet
					</a>{" "}
					and start playing for free!
				</p>
			</Section>

			<Section title="Which Hasbro Brands Are on BoardBet?">
				<p>
					Hasbro publishes games under several well-known brands. On BoardBet,
					you'll find titles from:
				</p>
				<DefinitionList items={PUBLISHERS} />
			</Section>

			<Section title="Hasbro Game Strategies & Tips to Win">
				<p>
					To get the most out of Hasbro games, try these top tips:
				</p>
				<DefinitionList items={TIPS} />
			</Section>

			<Section title="Complexity, Playtime & Player Count of Hasbro Games">
				<p>
					Most Hasbro games are light and family-friendly, though strategy
					titles can be heavier. Check a game's{" "}
					<a href="/guides/complexity" className={linkClass}>
						complexity rating
					</a>{" "}
					(from 1 for light to 5 for heavy) before you start.
				</p>
				<p>
					Playtimes range from a few minutes for quick two-player games to a
					few hours for property and conquest games. Check the recommended{" "}
					<a href="/guides/player-count" className={linkClass}>
						player count
					</a>{" "}
					on each game page.
				</p>
				<p>
					All shuffles and dice rolls use a certified{" "}
					<a href="/fairness" className={linkClass}>
						random number generator (RNG)
					</a>
					, so every game is fair and outcomes can't be predicted or
					manipulated.
				</p>
			</Section>

			<Section title="How to Buy & Unlock Hasbro Games">
				<p>
					When you're ready to unlock a Hasbro game, log in to your account
					securely, for example with a{" "}
					<a href="/account/security" className={linkClass}>
						passkey
					</a>
					, and follow these simple steps:
				</p>
				<ol className="list-decimal list-inside space-y-2">
					{PURCHASE_STEPS.map((step, i) => (
						<li key={i}>
							<strong className="text-base-content">Step {i + 1}:</strong>{" "}
							{step}
						</li>
					))}
				</ol>
				<p>
					Learn more about payment options in our{" "}
					<a href="/guides/payments" className={linkClass}>
						payment methods guide
					</a>
					.
				</p>
				<p>
					Our{" "}
					<a href="/support" className={linkClass}>
						support team
					</a>{" "}
					is available around the clock to help with orders, game access,
					account issues, rewards and responsible play.
				</p>
				<p>
					Remember to only spend and bet within your means. Use our{" "}
					<a href="/tools/budget" className={linkClass}>
						monthly budget calculator
					</a>{" "}
					to keep track of your spending, and read our{" "}
					<a href="/responsible-play" className={linkClass}>
						responsible play guidelines
					</a>{" "}
					for more tips.
				</p>
			</Section>

			<Section title="Community, Events & Rewards">
				<p>
					BoardBet runs regular{" "}
					<a href="/promotions" className={linkClass}>
						promotions
					</a>{" "}
					on Hasbro titles, including family game night bundles and{" "}
					<a href="/promotions/early-access" className={linkClass}>
						themed-edition drops
					</a>
					.
				</p>
				<p>
					Join our{" "}
					<a href="/community" className={linkClass}>
						Community Forum challenges
					</a>{" "}
					and{" "}
					<a href="/events/weekly" className={linkClass}>
						weekly tournaments
					</a>{" "}
					for regular events, or keep an eye on our{" "}
					<a href="/events" className={linkClass}>
						events calendar
					</a>{" "}
					for family game nights and championships.
				</p>
				<p>
					To take things up a notch,{" "}
					<a href="/vip" className={linkClass}>
						join the BoardBet VIP Club
					</a>{" "}
					for exclusive benefits like members-only tournaments and your own
					dedicated host. Learn more in our{" "}
					<a href="/vip/faq" className={linkClass}>
						VIP FAQs
					</a>
					.
				</p>
			</Section>

				{/* Fade overlay (collapsed only) */}
				{!isExpanded && (
					<div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-linear-to-t from-base-300 to-transparent" />
				)}
			</div>

			<div
				className={`flex justify-center ${
					isExpanded ? "mt-8" : "relative z-10 -mt-6"
				}`}
			>
				<button
					type="button"
					onClick={() => setIsExpanded((prev) => !prev)}
					aria-expanded={isExpanded}
					aria-controls="hasbro-games-faq-content"
					className="btn btn-neutral rounded-full px-8"
				>
					{isExpanded ? "See Less" : "See More"}
				</button>
			</div>
		</article>
	);
}
