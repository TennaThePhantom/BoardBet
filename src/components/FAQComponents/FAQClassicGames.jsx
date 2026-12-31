import React, { useState } from "react";

const GAME_TYPES = [
	{
		name: "Abstract strategy games",
		text: "Chess, checkers, Go and backgammon are the backbone of classic gaming. With no hidden information and no luck beyond the opening roll, these games are pure skill and have been played for centuries.",
	},
	{
		name: "Roll-and-move games",
		text: "Roll the dice, move your token and see where you land. Classic race games like Ludo and Snakes & Ladders are quick to learn and perfect for players of every age.",
	},
	{
		name: "Word games",
		text: "Crossword-style tile games and letter-drafting classics test your vocabulary and your ability to spot high-scoring squares. They're a favourite for relaxed head-to-head matches.",
	},
	{
		name: "Trading & property games",
		text: "Buy, sell and negotiate your way to the top. Classic property games reward savvy deals and a little luck with the dice, and they're as tense today as they were decades ago.",
	},
	{
		name: "Traditional card games",
		text: "Rummy, Hearts, Spades and Cribbage have been played around kitchen tables for generations. On BoardBet you can enjoy them online any time with friends or matched opponents.",
	},
	{
		name: "Tile & domino games",
		text: "From Mahjong to Dominoes, tile games blend pattern matching with clever blocking. They're easy to pick up but offer surprising depth once you know the tactics.",
	},
];

const MECHANICS = [
	{ label: "roll and move", href: "/mechanics/roll-and-move" },
	{ label: "pattern building", href: "/mechanics/pattern-building" },
	{ label: "capturing", href: "/mechanics/capturing" },
	{ label: "set collection", href: "/mechanics/set-collection" },
	{ label: "trick-taking", href: "/mechanics/trick-taking" },
	{ label: "trading", href: "/mechanics/trading" },
	{ label: "tile laying", href: "/mechanics/tile-laying" },
];

const EXCLUSIVES = [
	{
		title: "Grandmaster Chess",
		publisher: "Classic Studios",
		text: "Our flagship chess table features ranked ladders, time controls from bullet to classical and a post-game analysis board to review every move.",
	},
	{
		title: "Backgammon Royale",
		publisher: "BoardBet Originals",
		text: "Classic backgammon with doubling cube support, tournament brackets and a sleek board design that makes every roll feel special.",
	},
	{
		title: "Mahjong Garden",
		publisher: "Hollow Oak Games",
		text: "A beautifully illustrated take on traditional Mahjong, with beginner hints and multiple regional rule sets to choose from.",
	},
	{
		title: "Checkers Classic",
		publisher: "Classic Studios",
		text: "Fast, friendly and endlessly replayable. Choose between American and International rules and climb the weekly leaderboard.",
	},
	{
		title: "Domino Den",
		publisher: "Pocket Play",
		text: "Block, draw and score your way through Domino Den's lively tables, featuring All Fives, Block and Draw variants.",
	},
];

const PUBLISHERS = [
	{
		name: "Classic Studios",
		text: "Classic Studios specialises in faithful digital editions of timeless games, with clean interfaces that let the gameplay shine.",
	},
	{
		name: "BoardBet Originals",
		text: "Our in-house team puts fresh spins on classic formats, adding tournament modes and stylish themes without changing the rules you love.",
	},
	{
		name: "Hasbro Games",
		text: "Home to many household-name family games, Hasbro titles bring nostalgia and friendly competition to every table.",
	},
	{
		name: "Pocket Play",
		text: "Pocket Play makes quick-play versions of traditional card and tile games that are perfect for a short break.",
	},
	{
		name: "Hollow Oak Games",
		text: "Hollow Oak brings beautiful art and modern polish to traditional games from around the world.",
	},
];

const TIPS = [
	{
		name: "Learn the openings",
		text: "In games like chess and checkers, a handful of solid openings will give you a strong start and help you avoid early traps.",
	},
	{
		name: "Control the centre",
		text: "In many abstract games, central positions give your pieces more options. Claim them early and make your opponent react to you.",
	},
	{
		name: "Count the odds",
		text: "In dice-driven classics like backgammon, knowing the probability of each roll helps you decide when to play safe and when to take a risk.",
	},
	{
		name: "Review your games",
		text: "Use the post-game replay to see where things turned. Small mistakes in classic games often decide the result.",
	},
	{
		name: "Know your limits",
		text: "Classic games should be fun. Pick sessions that fit your schedule and energy, and if you're playing for stakes, set a budget and know when to call it a night.",
	},
];

const PURCHASE_STEPS = [
	"Browse the Classic Games page and open a game's detail page to see its rule variants, time controls and player count.",
	"Choose how you want to play: join a free casual table, enter a ranked match or unlock a premium edition with extra themes.",
	"Check out securely with a card, digital wallet or BoardBet credits from your account balance.",
	"Your unlocked game appears in your library instantly, ready to play on any device.",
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

export default function FAQClassicGames() {
	const [isExpanded, setIsExpanded] = useState(false);

	return (
		<article className="w-full max-w-4xl mx-auto bg-base-300 rounded-box p-5 md:p-8 text-sm leading-relaxed break-words text-base-content">
			<div
				id="classic-games-faq-content"
				className={`relative space-y-8 ${
					isExpanded ? "" : "max-h-125 overflow-hidden"
				}`}
			>
			<header className="space-y-3">
				<h1 className="text-2xl font-black text-base-content">
					Play Classic Board Games Online: Timeless Favourites on BoardBet
				</h1>
				<p>
					Some games never go out of style. Classic board games have been
					entertaining families and friends for generations, and they're just
					as fun to play online today.
				</p>
				<p>
					Classic titles from publishers including Classic Studios, BoardBet
					Originals and Hasbro Games give you plenty of choice about what to
					play on our digital platform.
				</p>
				<p>
					Abstract strategy games are the heart of our classic collection.
					You'll find chess, checkers,{" "}
					<a href="/categories/dice" className={linkClass}>
						backgammon
					</a>
					,{" "}
					<a href="/categories/tile" className={linkClass}>
						Mahjong
					</a>{" "}
					and many more timeless favourites. And thanks to our own Tabletop
					Engine, some special editions are available{" "}
					<a href="/originals" className={linkClass}>
						only on BoardBet
					</a>
					!
				</p>
				<p>
					We also host classic{" "}
					<a href="/categories/card" className={linkClass}>
						card games
					</a>
					,{" "}
					<a href="/categories/word" className={linkClass}>
						word games
					</a>{" "}
					and{" "}
					<a href="/categories/family" className={linkClass}>
						family games
					</a>
					, so there's something for every kind of player.
				</p>
				<p>
					Read on to learn more about our classic games, or{" "}
					<a href="/news" className={linkClass}>
						catch up on the latest tournament news
					</a>
					. Be sure to check out our{" "}
					<a href="/recap/2026-11" className={linkClass}>
						monthly recap for November 2026
					</a>{" "}
					and{" "}
					<a href="/recap/2025" className={linkClass}>
						yearly recap for 2025
					</a>{" "}
					for the most-played classics and biggest wins.
				</p>
			</header>

			<Section title="What are Classic Board Games?">
				<p>
					Classic board games are the time-tested titles that have shaped
					tabletop gaming. Here are some of the types of classic games you'll
					find on BoardBet:
				</p>
				<DefinitionList items={GAME_TYPES} />
			</Section>

			<Section title="Popular Features, Mechanics & Themes in Classic Board Games">
				<p>
					Classic games are built on simple, elegant mechanics that have
					stood the test of time.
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
					. Many classics use just one or two of these, which is exactly why
					they're so easy to learn and so hard to master.
				</p>
				<p>
					You'll also find classic games from cultures around the world, from{" "}
					<a href="/themes/asian" className={linkClass}>
						East Asian
					</a>{" "}
					and{" "}
					<a href="/themes/middle-eastern" className={linkClass}>
						Middle Eastern
					</a>{" "}
					traditions to{" "}
					<a href="/themes/european" className={linkClass}>
						European
					</a>{" "}
					and{" "}
					<a href="/themes/american" className={linkClass}>
						American
					</a>{" "}
					favourites. Every game carries a little history with it.
				</p>
				<p>
					Every publisher brings its own style to these timeless games, which
					is one more reason to explore the classic collection on BoardBet.
				</p>
			</Section>

			<Section title="How to Play Classic Board Games">
				<p>
					Playing classic games on BoardBet is easy. Just create your account,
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
					for every classic, plus a list of the{" "}
					<a href="/guides/best-for-beginners" className={linkClass}>
						best games for beginners
					</a>
					. Make sure you understand a game's rules before you start.
				</p>
			</Section>

			<Section title="Try Classic Board Games for Free">
				<p>
					Most classic games on BoardBet can be played in{" "}
					<a href="/demo" className={linkClass}>
						demo mode
					</a>
					, so you can practise against AI opponents for free before joining
					a ranked table.
				</p>
				<p>
					Away from the screen, look out for local chess and backgammon clubs,
					or visit a{" "}
					<a href="/cafes" className={linkClass}>
						local board game café
					</a>{" "}
					where classic sets are always on the shelf.
				</p>
			</Section>

			<Section title="Best Classic Board Games & Exclusive Editions on BoardBet">
				<p>
					We've hand-picked some of the best classic games and special
					editions that you can play{" "}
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

			<Section title="Which Publishers Make the Best Classic Board Games?">
				<p>
					On BoardBet, you can enjoy classic games from some of the biggest
					names in tabletop gaming:
				</p>
				<DefinitionList items={PUBLISHERS} />
			</Section>

			<Section title="Classic Board Game Strategies & Tips to Win">
				<p>
					Classic games reward practice and patience. To sharpen your play,
					try these top tips:
				</p>
				<DefinitionList items={TIPS} />
			</Section>

			<Section title="Complexity, Playtime & Player Count of Classic Board Games">
				<p>
					Classic games range from simple race games to deep strategy. Check a
					game's{" "}
					<a href="/guides/complexity" className={linkClass}>
						complexity rating
					</a>{" "}
					(from 1 for light to 5 for heavy) to get a sense of the learning
					curve.
				</p>
				<p>
					Most classics are two-player duels, but many family titles support
					up to six players. Check the recommended{" "}
					<a href="/guides/player-count" className={linkClass}>
						player count
					</a>{" "}
					and choose a time control that suits you.
				</p>
				<p>
					In digital play, all shuffles and dice rolls use a certified{" "}
					<a href="/fairness" className={linkClass}>
						random number generator (RNG)
					</a>
					, so every game is fair and outcomes can't be predicted or
					manipulated.
				</p>
			</Section>

			<Section title="How to Buy & Unlock Classic Board Games">
				<p>
					When you're ready to add a premium classic to your collection, log
					in to your account securely, for example with a{" "}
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
					for classic game fans, including{" "}
					<a href="/promotions/tournaments" className={linkClass}>
						free-entry tournaments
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
					for championship nights and club meetups.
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
					aria-controls="classic-games-faq-content"
					className="btn btn-neutral rounded-full px-8"
				>
					{isExpanded ? "See Less" : "See More"}
				</button>
			</div>
		</article>
	);
}
