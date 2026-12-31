import React, { useState } from "react";

const GAME_TYPES = [
	{
		name: "Roll-and-write games",
		text: "Roll the dice and fill in your score sheet. Roll-and-writes are quick, play any number of players at once and are surprisingly strategic.",
	},
	{
		name: "Push-your-luck games",
		text: "Keep rolling for bigger rewards, but bust and you lose it all. These games are full of tension and big moments.",
	},
	{
		name: "Dice-placement games",
		text: "Roll your dice, then assign them to actions on the board. Higher rolls are stronger, but every die counts.",
	},
	{
		name: "Classic dice games",
		text: "Timeless favourites like Yacht-style category games, Farkle and Liar's Dice that have been played in taverns and kitchens for centuries.",
	},
	{
		name: "Dice duels",
		text: "Fast head-to-head battles where you roll, reroll and react. Perfect for a five-minute match.",
	},
	{
		name: "Dice-drafting games",
		text: "Take turns picking dice from a shared pool, building patterns or powering abilities while denying your opponents the best rolls.",
	},
];

const MECHANICS = [
	{ label: "roll and write", href: "/mechanics/roll-and-write" },
	{ label: "push your luck", href: "/mechanics/push-your-luck" },
	{ label: "dice placement", href: "/mechanics/dice-placement" },
	{ label: "dice drafting", href: "/mechanics/dice-drafting" },
	{ label: "rerolling", href: "/mechanics/rerolling" },
	{ label: "bluffing", href: "/mechanics/bluffing" },
	{ label: "pattern building", href: "/mechanics/pattern-building" },
];

const EXCLUSIVES = [
	{
		title: "Snake Eyes Showdown",
		publisher: "BoardBet Originals",
		text: "A two-minute push-your-luck dice duel where every roll could double your score or wipe it out completely.",
	},
	{
		title: "Backgammon Royale",
		publisher: "BoardBet Originals",
		text: "Classic backgammon with doubling cube support, tournament brackets and custom board themes.",
	},
	{
		title: "Liar's Lagoon",
		publisher: "Pocket Play",
		text: "A pirate-themed bluffing game where you bid on hidden dice and call out the liars at the table.",
	},
	{
		title: "Five Dice Frenzy",
		publisher: "Classic Studios",
		text: "A polished take on the classic category dice game, with daily challenges and global leaderboards.",
	},
	{
		title: "Stained Glass Sanctum",
		publisher: "Hollow Oak Games",
		text: "Draft coloured dice to build a stunning window pattern in this beautiful and puzzly dice-drafting game.",
	},
];

const PUBLISHERS = [
	{
		name: "BoardBet Originals",
		text: "Our studio makes fast, competitive dice duels designed especially for online play.",
	},
	{
		name: "Pocket Play",
		text: "Pocket Play's travel-sized dice games are quick, light and endlessly replayable.",
	},
	{
		name: "Classic Studios",
		text: "Classic Studios brings traditional dice games online with clean design and competitive leaderboards.",
	},
	{
		name: "Hollow Oak Games",
		text: "Hollow Oak's dice-drafting and puzzle games are known for their gorgeous art and satisfying decisions.",
	},
];

const TIPS = [
	{
		name: "Know the odds",
		text: "Learn the probability of common rolls. With two dice, a 7 is the most likely total, and doubles come up once every six rolls.",
	},
	{
		name: "Bank your points",
		text: "In push-your-luck games, it's often better to stop and bank a solid score than chase a risky big one.",
	},
	{
		name: "Plan for bad rolls",
		text: "Always have a backup option for low rolls. Flexible plans beat lucky ones over the long run.",
	},
	{
		name: "Fill the hard boxes early",
		text: "In roll-and-write and category games, use good rolls on the hardest targets while you still have the chance.",
	},
	{
		name: "Know your limits",
		text: "Dice games should be fun. Pick sessions that fit your schedule and energy, and if you're playing for stakes, set a budget and know when to call it a night.",
	},
];

const PURCHASE_STEPS = [
	"Browse the Dice Games page and open a game's detail page to see its player count, playtime and complexity rating.",
	"Choose how you want to play: join a free casual table or unlock the full edition with extra dice sets and modes.",
	"Check out securely with a card, digital wallet or BoardBet credits from your account balance.",
	"Your unlocked game appears in your library instantly, ready to roll.",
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

export default function FAQDiceGames() {
	const [isExpanded, setIsExpanded] = useState(false);

	return (
		<article className="w-full max-w-4xl mx-auto bg-base-300 rounded-box p-5 md:p-8 text-sm leading-relaxed break-words text-base-content">
			<div
				id="dice-games-faq-content"
				className={`relative space-y-8 ${
					isExpanded ? "" : "max-h-125 overflow-hidden"
				}`}
			>
			<header className="space-y-3">
				<h1 className="text-2xl font-black text-base-content">
					Play the Best Dice Games Online on BoardBet
				</h1>
				<p>
					There's nothing quite like the thrill of a roll. Dice games mix luck
					and strategy in fast, exciting matches that anyone can pick up in
					minutes.
				</p>
				<p>
					Dice games from publishers including BoardBet Originals, Pocket Play
					and Hollow Oak Games give you plenty of choice about what to play on
					our digital platform.
				</p>
				<p>
					You'll find{" "}
					<a href="/categories/roll-and-write" className={linkClass}>
						roll-and-writes
					</a>
					,{" "}
					<a href="/categories/push-your-luck" className={linkClass}>
						push-your-luck games
					</a>{" "}
					and quick dice duels, and some of them are available{" "}
					<a href="/originals" className={linkClass}>
						only on BoardBet
					</a>
					!
				</p>
				<p>
					We also have classic{" "}
					<a href="/categories/classic" className={linkClass}>
						tavern dice games
					</a>
					,{" "}
					<a href="/categories/bluffing" className={linkClass}>
						bluffing games
					</a>{" "}
					and{" "}
					<a href="/categories/dice-drafting" className={linkClass}>
						dice-drafting puzzles
					</a>
					, so there's something for every kind of player.
				</p>
				<p>
					Read on to learn more about our dice games, or{" "}
					<a href="/news" className={linkClass}>
						see the latest dice game news
					</a>
					. Be sure to check out our{" "}
					<a href="/recap/2026-11" className={linkClass}>
						monthly recap for November 2026
					</a>{" "}
					and{" "}
					<a href="/recap/2025" className={linkClass}>
						yearly recap for 2025
					</a>{" "}
					for the most-played dice games and biggest wins.
				</p>
			</header>

			<Section title="What Types of Dice Games Can I Play?">
				<p>
					Dice games come in many shapes and sizes. Here are some of the types
					you'll find on BoardBet:
				</p>
				<DefinitionList items={GAME_TYPES} />
			</Section>

			<Section title="Popular Features, Mechanics & Themes in Dice Games">
				<p>
					Modern dice games give you plenty of ways to control your luck.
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
					. The best dice games give you meaningful choices about every roll.
				</p>
				<p>
					Dice games cover themes from{" "}
					<a href="/themes/pirates" className={linkClass}>
						pirates
					</a>{" "}
					and{" "}
					<a href="/themes/fantasy" className={linkClass}>
						fantasy
					</a>{" "}
					to{" "}
					<a href="/themes/art" className={linkClass}>
						art
					</a>{" "}
					and{" "}
					<a href="/themes/abstract" className={linkClass}>
						abstract
					</a>{" "}
					designs.
				</p>
				<p>
					Every publisher brings its own twist to dice games, which is one
					more reason to explore the collection on BoardBet.
				</p>
			</Section>

			<Section title="How to Play Dice Games Online">
				<p>
					Playing dice games on BoardBet is easy. Just create your account,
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
					for every dice game, plus a list of the{" "}
					<a href="/guides/best-for-beginners" className={linkClass}>
						best games for beginners
					</a>
					. Make sure you understand a game's rules before you start.
				</p>
			</Section>

			<Section title="Try Dice Games for Free">
				<p>
					Most dice games on BoardBet can be played in{" "}
					<a href="/demo" className={linkClass}>
						demo mode
					</a>
					, so you can try them against AI opponents for free.
				</p>
				<p>
					Daily dice challenges are also free to enter, with a fresh set of
					rolls every day and a{" "}
					<a href="/leaderboards" className={linkClass}>
						global leaderboard
					</a>{" "}
					to climb.
				</p>
			</Section>

			<Section title="Best Dice Games & Exclusive Titles on BoardBet">
				<p>
					We've hand-picked some of the best dice games you can play on
					BoardBet, including titles{" "}
					<a href="/originals" className={linkClass}>
						Only on BoardBet
					</a>
					:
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
						features and modes in Only on BoardBet games
					</a>{" "}
					and start playing for free!
				</p>
			</Section>

			<Section title="Which Publishers Make the Best Dice Games?">
				<p>
					On BoardBet, you can enjoy dice games from these publishers:
				</p>
				<DefinitionList items={PUBLISHERS} />
			</Section>

			<Section title="Dice Game Strategies & Tips to Win">
				<p>
					Luck plays a part, but smart decisions win more often. Try these
					top tips:
				</p>
				<DefinitionList items={TIPS} />
			</Section>

			<Section title="Complexity, Playtime & Player Count of Dice Games">
				<p>
					Most dice games are light and quick, though some dice-placement
					games are more involved. Check a game's{" "}
					<a href="/guides/complexity" className={linkClass}>
						complexity rating
					</a>{" "}
					(from 1 for light to 5 for heavy) before you start.
				</p>
				<p>
					Many dice games take under 20 minutes, and roll-and-writes can
					support large groups. Check the recommended{" "}
					<a href="/guides/player-count" className={linkClass}>
						player count
					</a>{" "}
					on each game page.
				</p>
				<p>
					All dice rolls use a certified{" "}
					<a href="/fairness" className={linkClass}>
						random number generator (RNG)
					</a>
					, so every roll is fair and outcomes can't be predicted or
					manipulated.
				</p>
			</Section>

			<Section title="How to Buy & Unlock Dice Games">
				<p>
					When you're ready to unlock a dice game, log in to your account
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
					for dice game fans, including free dice skins and{" "}
					<a href="/promotions/early-access" className={linkClass}>
						early-access modes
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
					for high-roller nights and championships.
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
					aria-controls="dice-games-faq-content"
					className="btn btn-neutral rounded-full px-8"
				>
					{isExpanded ? "See Less" : "See More"}
				</button>
			</div>
		</article>
	);
}
