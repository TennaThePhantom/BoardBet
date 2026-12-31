import React, { useState } from "react";

const GAME_TYPES = [
	{
		name: "Eurogames",
		text: "Resource management and points-driven scoring with low player conflict. Eurogames give everyone plenty of ways to build toward a win.",
	},
	{
		name: "Area-control games",
		text: "Fight for territory and influence across the map. These games are all about positioning, timing and knowing when to strike.",
	},
	{
		name: "4X & civilisation games",
		text: "Explore, expand, exploit and exterminate. Grow a civilisation from humble beginnings into a sprawling empire over a long, rewarding session.",
	},
	{
		name: "Abstract strategy",
		text: "Pure-skill games with no hidden information, where every move matters and the better player usually wins.",
	},
	{
		name: "Wargames",
		text: "Command armies across historical or fictional battlefields, with detailed rules for terrain, supply and combat.",
	},
	{
		name: "Asymmetric strategy",
		text: "Every player has different abilities, goals and even rules. Learning each faction is a big part of the fun.",
	},
];

const MECHANICS = [
	{ label: "worker placement", href: "/mechanics/worker-placement" },
	{ label: "area control", href: "/mechanics/area-control" },
	{ label: "engine building", href: "/mechanics/engine-building" },
	{ label: "tech trees", href: "/mechanics/tech-trees" },
	{ label: "asymmetric factions", href: "/mechanics/asymmetric" },
	{ label: "auctions", href: "/mechanics/auctions" },
	{ label: "network building", href: "/mechanics/network-building" },
];

const EXCLUSIVES = [
	{
		title: "Dragonspire Keep",
		publisher: "BoardBet Originals",
		text: "A 2–4 player castle builder with a dragon-raid event deck that keeps every game different.",
	},
	{
		title: "Harbour of Trade 2",
		publisher: "Tabletop Labs",
		text: "A tense trading game with a dynamic pricing board and a spice market expansion. Great for fans of negotiation.",
	},
	{
		title: "Empires of Ember",
		publisher: "Tabletop Labs",
		text: "A sprawling civilisation game with branching tech trees and six asymmetric factions to master.",
	},
	{
		title: "Grandmaster Chess",
		publisher: "Classic Studios",
		text: "The ultimate abstract strategy game, with ranked ladders and post-game analysis.",
	},
	{
		title: "Iron Rails",
		publisher: "Meeple Forge",
		text: "Build railway networks and manage shares in competing companies in this heavy economic strategy game.",
	},
];

const PUBLISHERS = [
	{
		name: "Tabletop Labs",
		text: "Tabletop Labs pushes creativity to new extremes with heavy strategy epics and bold mechanics.",
	},
	{
		name: "BoardBet Originals",
		text: "Our in-house strategy games are designed for online play, with automated bookkeeping and smooth turn flow.",
	},
	{
		name: "Classic Studios",
		text: "Classic Studios specialises in elegant abstract strategy and modern takes on timeless games.",
	},
	{
		name: "Meeple Forge",
		text: "Meeple Forge makes deep economic and network-building games for players who love long-term planning.",
	},
	{
		name: "Hollow Oak Games",
		text: "Hollow Oak's engine builders are known for beautiful production and satisfying combos.",
	},
];

const TIPS = [
	{
		name: "Plan for the end game",
		text: "Check the end-game scoring before you start, and build your strategy around the biggest sources of points.",
	},
	{
		name: "Build your engine early",
		text: "In engine-building games, early investments pay off over many turns. Don't rush for points too soon.",
	},
	{
		name: "Watch your opponents",
		text: "Keep an eye on what others need. Sometimes blocking a key spot is worth more than taking a small gain.",
	},
	{
		name: "Learn each faction",
		text: "In asymmetric games, play every faction at least once so you understand what your opponents can do.",
	},
	{
		name: "Know your limits",
		text: "Strategy games can be long and intense. Pick sessions that fit your schedule and energy, and if you're playing for stakes, set a budget and know when to call it a night.",
	},
];

const PURCHASE_STEPS = [
	"Browse the Strategy Games page and open a game's detail page to see its player count, playtime and complexity rating.",
	"Choose how you want to play: try the free demo against AI or unlock the full edition with all factions and expansions.",
	"Check out securely with a card, digital wallet or BoardBet credits from your account balance.",
	"Your unlocked game appears in your library instantly, and saved games sync across all your devices.",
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

export default function FAQStrategyGames() {
	const [isExpanded, setIsExpanded] = useState(false);

	return (
		<article className="w-full max-w-4xl mx-auto bg-base-300 rounded-box p-5 md:p-8 text-sm leading-relaxed break-words text-base-content">
			<div
				id="strategy-games-faq-content"
				className={`relative space-y-8 ${
					isExpanded ? "" : "max-h-125 overflow-hidden"
				}`}
			>
			<header className="space-y-3">
				<h1 className="text-2xl font-black text-base-content">
					Play the Best Strategy Board Games Online on BoardBet
				</h1>
				<p>
					Strategy games reward careful planning, clever tactics and a sharp
					mind. Whether you love building engines or conquering maps, there's a
					strategy game waiting for you.
				</p>
				<p>
					Strategy titles from publishers including Tabletop Labs, Classic
					Studios and BoardBet Originals give you plenty of choice about what
					to play on our digital platform.
				</p>
				<p>
					You'll find{" "}
					<a href="/categories/eurogames" className={linkClass}>
						eurogames
					</a>
					,{" "}
					<a href="/categories/area-control" className={linkClass}>
						area-control games
					</a>{" "}
					and sprawling civilisation epics, and some of them are available{" "}
					<a href="/originals" className={linkClass}>
						only on BoardBet
					</a>
					!
				</p>
				<p>
					We also have{" "}
					<a href="/categories/abstract" className={linkClass}>
						abstract strategy games
					</a>
					,{" "}
					<a href="/categories/wargames" className={linkClass}>
						wargames
					</a>{" "}
					and{" "}
					<a href="/categories/economic" className={linkClass}>
						economic games
					</a>
					, so there's something for every kind of strategist.
				</p>
				<p>
					Read on to learn more about our strategy games, or{" "}
					<a href="/news" className={linkClass}>
						read the latest strategy game news
					</a>
					. Be sure to check out our{" "}
					<a href="/recap/2026-11" className={linkClass}>
						monthly recap for November 2026
					</a>{" "}
					and{" "}
					<a href="/recap/2025" className={linkClass}>
						yearly recap for 2025
					</a>{" "}
					for the most-played strategy games and biggest wins.
				</p>
			</header>

			<Section title="What are Strategy Board Games?">
				<p>
					Strategy games are all about making smart decisions. Here are some of
					the types of strategy games you'll find on BoardBet:
				</p>
				<DefinitionList items={GAME_TYPES} />
			</Section>

			<Section title="Popular Features, Mechanics & Themes in Strategy Games">
				<p>
					Strategy games use some of the most interesting mechanics in
					tabletop gaming.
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
					. Many strategy games combine several of these into one rich
					experience.
				</p>
				<p>
					Strategy games cover themes from{" "}
					<a href="/themes/fantasy" className={linkClass}>
						fantasy
					</a>{" "}
					and{" "}
					<a href="/themes/sci-fi" className={linkClass}>
						sci-fi
					</a>{" "}
					to{" "}
					<a href="/themes/historical" className={linkClass}>
						historical
					</a>{" "}
					and{" "}
					<a href="/themes/economic" className={linkClass}>
						economic
					</a>{" "}
					settings.
				</p>
				<p>
					Online play handles all the bookkeeping, so you can focus on your
					next big move.
				</p>
			</Section>

			<Section title="How to Play Strategy Games Online">
				<p>
					Playing strategy games on BoardBet is easy. Just create your account,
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
					for every strategy game, plus a list of the{" "}
					<a href="/guides/best-for-beginners" className={linkClass}>
						best strategy games for beginners
					</a>
					. Make sure you understand a game's rules before you start.
				</p>
			</Section>

			<Section title="Try Strategy Games for Free">
				<p>
					Most strategy games on BoardBet can be played in{" "}
					<a href="/demo" className={linkClass}>
						demo mode
					</a>
					, so you can learn the ropes against AI opponents for free.
				</p>
				<p>
					Prefer to take your time? Try{" "}
					<a href="/play/async" className={linkClass}>
						asynchronous play
					</a>
					, where you take turns at your own pace over days instead of minutes.
				</p>
			</Section>

			<Section title="Best Strategy Games & Exclusive Titles on BoardBet">
				<p>
					We've hand-picked some of the best strategy games you can play on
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

			<Section title="Which Publishers Make the Best Strategy Games?">
				<p>
					On BoardBet, you can enjoy strategy games from these publishers:
				</p>
				<DefinitionList items={PUBLISHERS} />
			</Section>

			<Section title="Strategy Game Tips to Win">
				<p>
					To get the most out of strategy games, try these top tips:
				</p>
				<DefinitionList items={TIPS} />
			</Section>

			<Section title="Complexity, Playtime & Player Count of Strategy Games">
				<p>
					Strategy games are often on the heavier side. Check a game's{" "}
					<a href="/guides/complexity" className={linkClass}>
						complexity rating
					</a>{" "}
					(from 1 for light to 5 for heavy) to get a sense of the learning
					curve. Games rated 4–5 reward experience and repeat play.
				</p>
				<p>
					Playtimes range from 30-minute abstracts to multi-hour epics. Many
					strategy games play best at a particular{" "}
					<a href="/guides/player-count" className={linkClass}>
						player count
					</a>
					, so check the recommended range on each game page.
				</p>
				<p>
					Any shuffles and dice rolls use a certified{" "}
					<a href="/fairness" className={linkClass}>
						random number generator (RNG)
					</a>
					, so every game is fair and outcomes can't be predicted or
					manipulated.
				</p>
			</Section>

			<Section title="How to Buy & Unlock Strategy Games">
				<p>
					When you're ready to unlock a strategy game, log in to your account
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
					for strategy fans, including expansion discounts and{" "}
					<a href="/promotions/early-access" className={linkClass}>
						early-access factions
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
					for league seasons and championships.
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
					aria-controls="strategy-games-faq-content"
					className="btn btn-neutral rounded-full px-8"
				>
					{isExpanded ? "See Less" : "See More"}
				</button>
			</div>
		</article>
	);
}
