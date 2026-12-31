import React, { useState } from "react";

const GAME_TYPES = [
	{
		name: "Original strategy games",
		text: "Our in-house designers build deep strategy titles with asymmetric factions, branching upgrades and tight end-game scoring, all made to play beautifully online.",
	},
	{
		name: "Quick-fire dice duels",
		text: "Short, punchy head-to-head dice games that take five minutes or less. They're perfect for a quick match between longer sessions.",
	},
	{
		name: "Campaign games",
		text: "Multi-session adventures where your choices carry forward. BoardBet Originals campaigns save your progress automatically, so you can pick up right where you left off.",
	},
	{
		name: "Deck-builders",
		text: "Start with a small deck and grow it into a combo-crushing engine. Our original deck-builders feature fresh card pools every season.",
	},
	{
		name: "Party originals",
		text: "Bluffing, guessing and social deduction games designed for big online lobbies, with voice-chat friendly rounds and quick setup.",
	},
	{
		name: "Family originals",
		text: "Light, colourful games with simple rules and short playtimes, made so that everyone at the table can jump in.",
	},
];

const MECHANICS = [
	{ label: "deck-building", href: "/mechanics/deck-building" },
	{ label: "dice drafting", href: "/mechanics/dice-drafting" },
	{ label: "engine building", href: "/mechanics/engine-building" },
	{ label: "area control", href: "/mechanics/area-control" },
	{ label: "hidden roles", href: "/mechanics/hidden-roles" },
	{ label: "legacy campaigns", href: "/mechanics/legacy" },
	{ label: "push your luck", href: "/mechanics/push-your-luck" },
];

const EXCLUSIVES = [
	{
		title: "Dragonspire Keep",
		publisher: "BoardBet Originals",
		text: "This 2–4 player castle builder is an instant hit for its fantasy theme and dragon-raid event deck that keeps every game different.",
	},
	{
		title: "Tome of Anubis",
		publisher: "BoardBet Originals",
		text: "Travel to ancient Egypt in this deck-building adventure, where cursed relics power up your deck and pile on risk with every turn.",
	},
	{
		title: "Backgammon Royale",
		publisher: "BoardBet Originals",
		text: "Our stylish take on backgammon, with doubling cube support, tournament brackets and custom board themes.",
	},
	{
		title: "Snake Eyes Showdown",
		publisher: "BoardBet Originals",
		text: "A two-minute push-your-luck dice duel where every roll could double your score or wipe it out completely.",
	},
	{
		title: "Masquerade Manor",
		publisher: "BoardBet Originals",
		text: "A hidden-role party game for up to 12 players, set at a mysterious masked ball where nobody is who they seem.",
	},
];

const PUBLISHERS = [
	{
		name: "BoardBet Studio",
		text: "Our core design team creates the flagship Originals, from big-box strategy games to fast competitive duels.",
	},
	{
		name: "BoardBet Labs",
		text: "The experimental arm of BoardBet, testing new mechanics and formats with the community before they launch.",
	},
	{
		name: "Guest designers",
		text: "We regularly partner with independent designers to bring their ideas to life as BoardBet Originals.",
	},
	{
		name: "Community creators",
		text: "Some of our best-loved Originals began as community submissions. Winning entries are developed with our studio team.",
	},
];

const TIPS = [
	{
		name: "Play the tutorial",
		text: "Every BoardBet Original comes with an interactive tutorial. It's the quickest way to learn the rules and the unique twists.",
	},
	{
		name: "Check the season notes",
		text: "Originals receive regular balance updates. Read the season notes to see which strategies have changed.",
	},
	{
		name: "Watch top players",
		text: "Spectate high-ranked tables to pick up advanced tactics and see how experienced players build their strategies.",
	},
	{
		name: "Join the beta",
		text: "Get early access to upcoming Originals through BoardBet Labs and help shape the final game with your feedback.",
	},
	{
		name: "Know your limits",
		text: "Board games should be fun. Pick sessions that fit your schedule and energy, and if you're playing for stakes, set a budget and know when to call it a night.",
	},
];

const PURCHASE_STEPS = [
	"Browse the BoardBet Originals page and open a game's detail page to see its player count, playtime and complexity rating.",
	"Choose how you want to play: start with the free base game or unlock the full edition with expansions and cosmetic themes.",
	"Check out securely with a card, digital wallet or BoardBet credits from your account balance.",
	"Your unlocked game and any expansions appear in your library instantly.",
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

export default function FAQBoardBetOriginals() {
	const [isExpanded, setIsExpanded] = useState(false);

	return (
		<article className="w-full max-w-4xl mx-auto bg-base-300 rounded-box p-5 md:p-8 text-sm leading-relaxed break-words text-base-content">
			<div
				id="boardbet-originals-faq-content"
				className={`relative space-y-8 ${
					isExpanded ? "" : "max-h-125 overflow-hidden"
				}`}
			>
			<header className="space-y-3">
				<h1 className="text-2xl font-black text-base-content">
					Play BoardBet Originals: Games Designed In-House for Online Play
				</h1>
				<p>
					BoardBet Originals are games created by our own studio team. Each one
					is designed from the ground up for online play, with smooth
					interfaces, fast matchmaking and features you won't find anywhere
					else.
				</p>
				<p>
					From big-box strategy epics to two-minute dice duels, the Originals
					line gives you a fresh and growing library that's updated every
					season.
				</p>
				<p>
					You'll find original{" "}
					<a href="/categories/deck-building" className={linkClass}>
						deck-builders
					</a>
					,{" "}
					<a href="/categories/legacy" className={linkClass}>
						campaign games
					</a>{" "}
					and competitive duels, and every one of them is available{" "}
					<a href="/originals" className={linkClass}>
						only on BoardBet
					</a>
					!
				</p>
				<p>
					We also make original{" "}
					<a href="/categories/party" className={linkClass}>
						party games
					</a>
					,{" "}
					<a href="/categories/dice" className={linkClass}>
						dice games
					</a>{" "}
					and{" "}
					<a href="/categories/family" className={linkClass}>
						family games
					</a>
					, so there's something for every kind of player.
				</p>
				<p>
					Read on to learn more about our Originals, or{" "}
					<a href="/news" className={linkClass}>
						read the latest studio news
					</a>
					. Be sure to check out our{" "}
					<a href="/recap/2026-11" className={linkClass}>
						monthly recap for November 2026
					</a>{" "}
					and{" "}
					<a href="/recap/2025" className={linkClass}>
						yearly recap for 2025
					</a>{" "}
					for the most-played Originals and biggest wins.
				</p>
			</header>

			<Section title="What are BoardBet Originals?">
				<p>
					BoardBet Originals are exclusive games built by our studio. Here are
					some of the types of Originals you'll find:
				</p>
				<DefinitionList items={GAME_TYPES} />
			</Section>

			<Section title="Popular Features, Mechanics & Themes in BoardBet Originals">
				<p>
					Because Originals are built for digital play, our designers can use
					mechanics that would be tricky to run on a physical table.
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
					. Automated scoring and setup mean you can jump straight into the
					fun.
				</p>
				<p>
					Our Originals span a wide range of themes, from{" "}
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
					<a href="/themes/mystery" className={linkClass}>
						mystery
					</a>{" "}
					games, all with original art made by our team.
				</p>
				<p>
					New Originals and expansions arrive every season, so there's always
					something fresh to explore.
				</p>
			</Section>

			<Section title="How to Play BoardBet Originals">
				<p>
					Playing Originals is easy. Just create your account, pick a title and
					join a table, either with friends or with players matched by skill
					level.
				</p>
				<p>
					Take a look at our{" "}
					<a href="/guides/getting-started" className={linkClass}>
						board game beginner's guide
					</a>{" "}
					for the basics. Every Original also has{" "}
					<a href="/guides/how-to-play" className={linkClass}>
						a how-to-play walkthrough
					</a>
					, and you can see the{" "}
					<a href="/guides/best-for-beginners" className={linkClass}>
						best Originals for beginners
					</a>{" "}
					to get started. Make sure you understand a game's rules before you
					start.
				</p>
			</Section>

			<Section title="Try BoardBet Originals for Free">
				<p>
					Every BoardBet Original can be played in{" "}
					<a href="/demo" className={linkClass}>
						demo mode
					</a>
					, so you can try it against AI opponents for free before committing.
				</p>
				<p>
					You can also join{" "}
					<a href="/labs" className={linkClass}>
						BoardBet Labs
					</a>{" "}
					to play upcoming Originals early and share your feedback with the
					design team.
				</p>
			</Section>

			<Section title="Best BoardBet Originals to Play Right Now">
				<p>
					We've hand-picked some of the most popular Originals that you can
					play{" "}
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
						features and modes in BoardBet Originals
					</a>{" "}
					and start playing for free!
				</p>
			</Section>

			<Section title="Who Makes BoardBet Originals?">
				<p>
					BoardBet Originals are created by a mix of in-house and partner
					teams:
				</p>
				<DefinitionList items={PUBLISHERS} />
			</Section>

			<Section title="BoardBet Originals Strategies & Tips to Win">
				<p>
					To get the most out of BoardBet Originals, try these top tips:
				</p>
				<DefinitionList items={TIPS} />
			</Section>

			<Section title="Complexity, Playtime & Player Count of BoardBet Originals">
				<p>
					Originals range from light family fare to heavy strategy. Check a
					game's{" "}
					<a href="/guides/complexity" className={linkClass}>
						complexity rating
					</a>{" "}
					(from 1 for light to 5 for heavy) to get a sense of the learning
					curve.
				</p>
				<p>
					Playtimes run from two-minute duels to multi-session campaigns. Check
					the recommended{" "}
					<a href="/guides/player-count" className={linkClass}>
						player count
					</a>{" "}
					on each game page to find the best fit for your group.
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

			<Section title="How to Buy & Unlock BoardBet Originals">
				<p>
					When you're ready to unlock the full edition of an Original, log in
					to your account securely, for example with a{" "}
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
					for Originals players, including launch-week bonuses and{" "}
					<a href="/promotions/early-access" className={linkClass}>
						early-access drops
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
					for developer livestreams and launch nights.
				</p>
				<p>
					To take things up a notch,{" "}
					<a href="/vip" className={linkClass}>
						join the BoardBet VIP Club
					</a>{" "}
					for exclusive benefits like early access to new Originals,
					members-only tournaments and your own dedicated host. Learn more in
					our{" "}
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
					aria-controls="boardbet-originals-faq-content"
					className="btn btn-neutral rounded-full px-8"
				>
					{isExpanded ? "See Less" : "See More"}
				</button>
			</div>
		</article>
	);
}
