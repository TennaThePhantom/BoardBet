import React, { useState } from "react";

const GAME_TYPES = [
	{
		name: "Trick-taking games",
		text: "Win tricks by playing the highest card in the suit led, or trump your way to victory. Hearts, Spades and Euchre are all-time favourites.",
	},
	{
		name: "Deck-builders",
		text: "Start with a small deck and buy better cards as you go, building an engine that gets stronger every turn.",
	},
	{
		name: "Rummy & shedding games",
		text: "Form sets and runs, or be the first to empty your hand. These games are fast, social and easy to learn.",
	},
	{
		name: "Collectible-style duels",
		text: "Build a deck from a large card pool and face off in tactical one-on-one battles full of combos and counterplay.",
	},
	{
		name: "Solitaire & patience games",
		text: "Relaxing single-player puzzles like Klondike and Spider, perfect for a quiet break between matches.",
	},
	{
		name: "Bluffing card games",
		text: "Hide your hand, read your opponents and call their bluffs. These games are all about nerve and timing.",
	},
];

const MECHANICS = [
	{ label: "trick-taking", href: "/mechanics/trick-taking" },
	{ label: "deck-building", href: "/mechanics/deck-building" },
	{ label: "hand management", href: "/mechanics/hand-management" },
	{ label: "set collection", href: "/mechanics/set-collection" },
	{ label: "drafting", href: "/mechanics/drafting" },
	{ label: "bluffing", href: "/mechanics/bluffing" },
	{ label: "melding", href: "/mechanics/melding" },
];

const EXCLUSIVES = [
	{
		title: "Deal with the Devil",
		publisher: "Pocket Play",
		text: "A card-driven bluffing game with a classic trick-taking feel and a signature soul-contract twist.",
	},
	{
		title: "Tome of Anubis",
		publisher: "BoardBet Originals",
		text: "A deck-building adventure in ancient Egypt, where cursed relics power up your deck and pile on risk.",
	},
	{
		title: "Spades League",
		publisher: "Classic Studios",
		text: "Classic partnership Spades with ranked leagues, team chat and seasonal rewards.",
	},
	{
		title: "Rummy Rush",
		publisher: "Pocket Play",
		text: "A speedy rummy variant with timed turns, perfect for a quick match on the go.",
	},
	{
		title: "Switchcraft",
		publisher: "Hollow Oak Games",
		text: "A potion-brewing card engine builder where familiars act as wild ingredients and combos chain into huge final-round scores.",
	},
];

const PUBLISHERS = [
	{
		name: "Pocket Play",
		text: "Pocket Play makes small-box card games that are big on fun. Its titles are among the most-played quick matches on BoardBet.",
	},
	{
		name: "Classic Studios",
		text: "Classic Studios brings traditional card games online with clean interfaces and competitive ladders.",
	},
	{
		name: "BoardBet Originals",
		text: "Our in-house team creates original deck-builders and duelling card games with fresh card pools every season.",
	},
	{
		name: "Hollow Oak Games",
		text: "Hollow Oak's beautifully illustrated card games are known for satisfying combos and clever engine building.",
	},
];

const TIPS = [
	{
		name: "Count the cards",
		text: "Keep track of which high cards and trumps have been played. Knowing what's left is the key to winning tricks.",
	},
	{
		name: "Thin your deck",
		text: "In deck-builders, removing weak starting cards makes it more likely you'll draw your best cards each turn.",
	},
	{
		name: "Watch the discard pile",
		text: "In rummy-style games, the cards your opponents pick up and throw away tell you what they're collecting.",
	},
	{
		name: "Vary your play",
		text: "In bluffing games, being predictable is the fastest way to lose. Mix up your bets and keep opponents guessing.",
	},
	{
		name: "Know your limits",
		text: "Card games should be fun. Pick sessions that fit your schedule and energy, and if you're playing for stakes, set a budget and know when to call it a night.",
	},
];

const PURCHASE_STEPS = [
	"Browse the Card Games page and open a game's detail page to see its player count, playtime and rule variants.",
	"Choose how you want to play: join a free casual table or unlock the full edition with extra card sets and themes.",
	"Check out securely with a card, digital wallet or BoardBet credits from your account balance.",
	"Your unlocked game and card sets appear in your library instantly.",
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

export default function FAQCardGames() {
	const [isExpanded, setIsExpanded] = useState(false);

	return (
		<article className="w-full max-w-4xl mx-auto bg-base-300 rounded-box p-5 md:p-8 text-sm leading-relaxed break-words text-base-content">
			<div
				id="card-games-faq-content"
				className={`relative space-y-8 ${
					isExpanded ? "" : "max-h-125 overflow-hidden"
				}`}
			>
			<header className="space-y-3">
				<h1 className="text-2xl font-black text-base-content">
					Play the Best Card Games Online on BoardBet
				</h1>
				<p>
					Card games are among the most popular games in the world. They're
					quick to set up, easy to learn and endlessly replayable, which makes
					them perfect for online play.
				</p>
				<p>
					Card games from publishers including Pocket Play, Classic Studios
					and BoardBet Originals give you plenty of choice about what to play
					on our digital platform.
				</p>
				<p>
					You'll find classic{" "}
					<a href="/categories/trick-taking" className={linkClass}>
						trick-taking games
					</a>
					,{" "}
					<a href="/categories/deck-building" className={linkClass}>
						deck-builders
					</a>{" "}
					and duelling card games, and some of them are available{" "}
					<a href="/originals" className={linkClass}>
						only on BoardBet
					</a>
					!
				</p>
				<p>
					We also have{" "}
					<a href="/categories/rummy" className={linkClass}>
						rummy games
					</a>
					,{" "}
					<a href="/categories/solitaire" className={linkClass}>
						solitaire
					</a>{" "}
					and{" "}
					<a href="/categories/bluffing" className={linkClass}>
						bluffing games
					</a>
					, so there's something for every kind of player.
				</p>
				<p>
					Read on to learn more about our card games, or{" "}
					<a href="/news" className={linkClass}>
						discover this week's new card sets and news
					</a>
					. Be sure to check out our{" "}
					<a href="/recap/2026-11" className={linkClass}>
						monthly recap for November 2026
					</a>{" "}
					and{" "}
					<a href="/recap/2025" className={linkClass}>
						yearly recap for 2025
					</a>{" "}
					for the most-played card games and biggest wins.
				</p>
			</header>

			<Section title="What Types of Card Games Can I Play?">
				<p>
					BoardBet has card games for every taste. Here are some of the types
					you'll find:
				</p>
				<DefinitionList items={GAME_TYPES} />
			</Section>

			<Section title="Popular Features, Mechanics & Themes in Card Games">
				<p>
					Card games pack a surprising amount of strategy into a simple deck.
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
					. Modern card games often combine several of these for extra depth.
				</p>
				<p>
					Card games come in all kinds of themes, from{" "}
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
					<a href="/themes/abstract" className={linkClass}>
						abstract
					</a>{" "}
					designs.
				</p>
				<p>
					Every publisher brings its own style to its card games, which is one
					more reason to explore the collection on BoardBet.
				</p>
			</Section>

			<Section title="How to Play Card Games Online">
				<p>
					Playing card games on BoardBet is easy. Just create your account,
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
					for every card game, plus a list of the{" "}
					<a href="/guides/best-for-beginners" className={linkClass}>
						best games for beginners
					</a>
					. Make sure you understand a game's rules before you start.
				</p>
			</Section>

			<Section title="Try Card Games for Free">
				<p>
					Most card games on BoardBet can be played in{" "}
					<a href="/demo" className={linkClass}>
						demo mode
					</a>
					, so you can practise against AI opponents for free.
				</p>
				<p>
					Solitaire and other single-player card games are always free to
					play, and they're a great way to warm up before a{" "}
					<a href="/events/weekly" className={linkClass}>
						tournament
					</a>
					.
				</p>
			</Section>

			<Section title="Best Card Games & Exclusive Titles on BoardBet">
				<p>
					We've hand-picked some of the best card games you can play on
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

			<Section title="Which Publishers Make the Best Card Games?">
				<p>
					On BoardBet, you can enjoy card games from these publishers:
				</p>
				<DefinitionList items={PUBLISHERS} />
			</Section>

			<Section title="Card Game Strategies & Tips to Win">
				<p>
					To get the most out of card games, try these top tips:
				</p>
				<DefinitionList items={TIPS} />
			</Section>

			<Section title="Complexity, Playtime & Player Count of Card Games">
				<p>
					Card games range from simple shedding games to complex deck-builders.
					Check a game's{" "}
					<a href="/guides/complexity" className={linkClass}>
						complexity rating
					</a>{" "}
					(from 1 for light to 5 for heavy) to get a sense of the learning
					curve.
				</p>
				<p>
					Most card games take 10–45 minutes. Some, like Spades and Bridge,
					are played in partnerships, so check the recommended{" "}
					<a href="/guides/player-count" className={linkClass}>
						player count
					</a>{" "}
					on each game page.
				</p>
				<p>
					All shuffles use a certified{" "}
					<a href="/fairness" className={linkClass}>
						random number generator (RNG)
					</a>
					, so every deal is fair and outcomes can't be predicted or
					manipulated.
				</p>
			</Section>

			<Section title="How to Buy & Unlock Card Games">
				<p>
					When you're ready to unlock a card game or new card set, log in to
					your account securely, for example with a{" "}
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
					for card game players, including free card sets and{" "}
					<a href="/promotions/early-access" className={linkClass}>
						early-access expansions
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
					for league nights and championships.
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
					aria-controls="card-games-faq-content"
					className="btn btn-neutral rounded-full px-8"
				>
					{isExpanded ? "See Less" : "See More"}
				</button>
			</div>
		</article>
	);
}
