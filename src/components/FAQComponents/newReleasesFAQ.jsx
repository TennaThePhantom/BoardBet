import React, { useState } from "react";

const GAME_TYPES = [
	{
		name: "Classic-style & eurogames",
		text: "BoardBet is home to a huge library of eurogames, with themes ranging from Mediterranean trade routes to medieval farming villages. Built around resource management and points-driven scoring, eurogames keep player conflict low and give everyone plenty of ways to build toward a win.",
	},
	{
		name: "Heavy strategy games",
		text: "Publishers regularly release deep, brain-burning strategy titles for players who want a real challenge. With branching tech trees, asymmetric factions and long-term planning, these games reward mastery and get better with every play.",
	},
	{
		name: "Party games",
		text: "Party games are some of the most popular new releases, from quick word-guessing rounds to hidden-role bluffing games. They're easy to teach, play with big groups and are full of laughs, which makes them perfect for game night.",
	},
	{
		name: "Cooperative games",
		text: "Co-op games have changed the tabletop landscape. Instead of competing, everyone works together against the game itself, whether that means curing a spreading outbreak or escaping a sinking ship. New co-op titles are a favourite with families and couples alike.",
	},
	{
		name: "Card games",
		text: "Many players love the pick-up-and-play appeal of card games, and publishers are always adding new trick-takers, deck-builders and pocket-sized duels. New card games land on BoardBet all the time.",
	},
	{
		name: "Family games",
		text: "Family games blend simple rules with just enough strategy to keep adults hooked. Colourful components, short playtimes and gentle player interaction make them the ideal entry point into modern tabletop gaming.",
	},
];

const MECHANICS = [
	{ label: "worker placement", href: "/mechanics/worker-placement" },
	{ label: "deck-building", href: "/mechanics/deck-building" },
	{ label: "area control", href: "/mechanics/area-control" },
	{ label: "engine building", href: "/mechanics/engine-building" },
	{ label: "legacy campaigns", href: "/mechanics/legacy" },
	{ label: "roll-and-write", href: "/mechanics/roll-and-write" },
	{ label: "tile laying", href: "/mechanics/tile-laying" },
];

const EXCLUSIVES = [
	{
		title: "Dragonspire Keep",
		publisher: "BoardBet Originals",
		text: "This 2–4 player castle builder is an instant hit for its fantasy and adventure themes, combined with a dragon-raid event deck that keeps every game different.",
	},
	{
		title: "Harbour of Trade 2",
		publisher: "Tabletop Labs",
		text: "The sequel to the classic trading game adds a new spice market expansion and a dynamic pricing board. It's a great pick for anyone who loves tense negotiation.",
	},
	{
		title: "Deal with the Devil",
		publisher: "Pocket Play",
		text: "This card-driven bluffing game is a favourite for its classic trick-taking feel and its signature soul-contract twist.",
	},
	{
		title: "Mystery Circus",
		publisher: "Classic Studios",
		text: "Roll up, roll up! This cooperative deduction game takes you behind the big top to solve a disappearance before the final show, with multiple case files to work through.",
	},
	{
		title: "Tome of Anubis",
		publisher: "BoardBet Originals",
		text: "Travel to ancient Egypt in this deck-building adventure, where cursed relics power up your deck and pile on risk with every turn.",
	},
	{
		title: "Vault Breakers",
		publisher: "Meeple Forge",
		text: "Play a crew of retired safecrackers planning one last job. Simultaneous action selection, hidden objectives and a ticking alarm track make for edge-of-your-seat heists.",
	},
	{
		title: "Switchcraft",
		publisher: "Hollow Oak Games",
		text: "Get ready for some witchy goodness in this potion-brewing engine builder, where familiars act as wild ingredients and combos chain into huge final-round scores.",
	},
];

const PUBLISHERS = [
	{
		name: "BoardBet Originals",
		text: "Exclusive to BoardBet, our Originals line offers unique gameplay, striking art and fresh mechanics, from quick-fire dice duels to sprawling campaign games.",
	},
	{
		name: "Hasbro Games",
		text: "Responsible for some of the most-loved family titles on the market, Hasbro keeps reinventing household classics with modern twists and new editions every year.",
	},
	{
		name: "Classic Studios",
		text: "Classic Studios specialises in elegant abstract strategy and modern takes on timeless games, so look out for its new releases if you love clean, competitive play.",
	},
	{
		name: "Tabletop Labs",
		text: "Tabletop Labs pushes creativity to new extremes with dungeon crawlers and heavy strategy epics. Its new releases are eagerly awaited for their bold mechanics.",
	},
	{
		name: "Pocket Play",
		text: "Pocket Play makes small-box card games and travel-friendly titles that are big on fun. Its games are among the most-played quick matches on BoardBet.",
	},
	{
		name: "Meeple Forge",
		text: "Best known for cooperative and narrative-driven games, Meeple Forge creates immersive experiences that play out like a story around the table.",
	},
	{
		name: "Hollow Oak Games",
		text: "This independent studio is behind a string of award-winning engine builders. Its beautiful production and satisfying combos make every release one to watch.",
	},
];

const TIPS = [
	{
		name: "Read the rulebook",
		text: "New board games often bring fresh mechanics and unusual scoring, so read the rules (or watch a teach video) to understand exactly how the game works before your first play.",
	},
	{
		name: "Study the scoring",
		text: "Check the scoring summary or player aid before you start so you know which actions earn the most points and where the end-game bonuses lie.",
	},
	{
		name: "Try new formats",
		text: "With so many games to choose from, it pays to mix things up. Try a co-op one week and a heavy euro the next to find out what you enjoy most.",
	},
	{
		name: "Play a learning game",
		text: "Treat your first play as practice. Most strategies only become clear after a full game, so don't be afraid to experiment.",
	},
	{
		name: "Know your limits",
		text: "Board games should be fun. Pick sessions that fit your schedule and energy, and if you're playing for stakes, set a budget and know when to call it a night.",
	},
];

const PURCHASE_STEPS = [
	"Browse the New Releases page and open a game's detail page to see its player count, playtime and complexity rating.",
	"Choose how you want to play: unlock the digital edition to play online right away, or pre-order the physical copy from a partner retailer.",
	"Check out securely with a card, digital wallet or BoardBet credits from your account balance.",
	"Your digital game appears in your library instantly. For physical copies, you can track shipping under Account > Orders.",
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

export default function NewReleasesFAQ() {
	const [isExpanded, setIsExpanded] = useState(false);

	return (
		<article className="w-full max-w-4xl mx-auto bg-base-300 rounded-box p-5 md:p-8 text-sm leading-relaxed break-words text-base-content">
			<div
				id="new-releases-faq-content"
				className={`relative space-y-8 ${
					isExpanded ? "" : "max-h-125 overflow-hidden"
				}`}
			>
			<header className="space-y-3">
				<h1 className="text-2xl font-black text-base-content">
					Play the Best New Board Games & Latest Releases of 2026
				</h1>
				<p>
					The leading publishers and designers are always releasing new titles,
					which means board game fans have an excellent selection of
					beautifully designed games to choose from.
				</p>
				<p>
					New releases from leading publishers, including BoardBet Originals,
					Tabletop Labs and Classic Studios, give you plenty of choice about
					what to play on our digital platform.
				</p>
				<p>
					Strategy games are the most common new releases, and publishers
					launch themed titles throughout the year. You'll find classic
					eurogames,{" "}
					<a href="/categories/deck-building" className={linkClass}>
						deck-builders
					</a>
					,{" "}
					<a href="/categories/legacy" className={linkClass}>
						legacy campaigns
					</a>{" "}
					and sprawling area-control epics to keep things interesting. And
					thanks to our own Tabletop Engine, many of them are available{" "}
					<a href="/originals" className={linkClass}>
						only on BoardBet
					</a>
					!
				</p>
				<p>
					We also release new{" "}
					<a href="/categories/party" className={linkClass}>
						party games
					</a>
					,{" "}
					<a href="/categories/cooperative" className={linkClass}>
						cooperative adventures
					</a>{" "}
					and{" "}
					<a href="/categories/card" className={linkClass}>
						card games
					</a>
					, so there's something for every kind of player.
				</p>
				<p>
					Read on to learn more about our new games, or{" "}
					<a href="/news" className={linkClass}>
						discover this week's latest drops and news
					</a>
					. Be sure to check out our{" "}
					<a href="/recap/2026-11" className={linkClass}>
						monthly recap for November 2026
					</a>{" "}
					and{" "}
					<a href="/recap/2025" className={linkClass}>
						yearly recap for 2025
					</a>{" "}
					for the most popular new games and biggest wins.
				</p>
			</header>

			<Section title="What are New Board Games?">
				<p>
					BoardBet is the perfect place to play the latest board games from
					the biggest publishers in the business. Here are some of the types
					of new games you'll find:
				</p>
				<DefinitionList items={GAME_TYPES} />
			</Section>

			<Section title="Popular Features, Mechanics & Themes in New Board Games">
				<p>
					One of the best things about new board games is the huge range of
					clever mechanics that designers build into their latest titles.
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
					. Many new releases combine several of these, so you might draft
					cards to power an engine that then fuels your fight for control of
					the board.
				</p>
				<p>
					You'll also find games in a wide range of themes, from{" "}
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
					<a href="/themes/nature" className={linkClass}>
						nature
					</a>{" "}
					games. There's no shortage of creativity in the stories being told.
				</p>
				<p>
					Every publisher brings its own identity to the games it makes,
					which is one more reason to explore the new releases on BoardBet.
				</p>
			</Section>

			<Section title="How to Play the Latest Board Games">
				<p>
					Playing the latest games on BoardBet is easy. Just create your
					account, pick a title and join a table, either with friends or with
					players matched by skill level.
				</p>
				<p>
					Take a look at our{" "}
					<a href="/guides/getting-started" className={linkClass}>
						board game beginner's guide
					</a>{" "}
					for the basics of modern tabletop gaming. We also have{" "}
					<a href="/guides/how-to-play" className={linkClass}>
						how-to-play walkthroughs
					</a>{" "}
					for many individual games, plus a list of the{" "}
					<a href="/guides/best-for-beginners" className={linkClass}>
						best games for beginners
					</a>
					. Make sure you understand a game's rules before you start.
				</p>
			</Section>

			<Section title="Try New Board Games for Free">
				<p>
					One of the best ways to learn a new game is to get hands-on
					experience before you commit. Many new releases on BoardBet can be
					played in{" "}
					<a href="/demo" className={linkClass}>
						demo mode
					</a>
					, so you can try the latest titles against AI opponents for free.
				</p>
				<p>
					Away from the screen, look out for demo tables at conventions and
					launch events, or visit a{" "}
					<a href="/cafes" className={linkClass}>
						local board game café
					</a>{" "}
					where you can borrow new releases from the shelf. Browser-based
					tabletop simulators and digital play platforms are another great way
					to preview a game before you buy it.
				</p>
			</Section>

			<Section title="Best New Board Games & Exclusive Titles on BoardBet">
				<p>
					New titles drop on BoardBet all the time, and we've hand-picked some
					of the best that you can play{" "}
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

			<Section title="Which Publishers Make the Best New Board Games?">
				<p>
					On BoardBet, you can enjoy new releases from the biggest names in
					tabletop gaming. Our library has the newest and best releases from
					these publishers:
				</p>
				<DefinitionList items={PUBLISHERS} />
			</Section>

			<Section title="Board Game Strategies & Tips to Win">
				<p>
					BoardBet is the perfect place to find new releases from every major
					publisher. To get the most out of the newest board games, try these
					top tips:
				</p>
				<DefinitionList items={TIPS} />
			</Section>

			<Section title="Complexity, Playtime & Player Count of New Board Games">
				<p>
					Every game has its own profile that shapes how long it takes to
					play and how much it asks of you. Check a game's{" "}
					<a href="/guides/complexity" className={linkClass}>
						complexity rating
					</a>{" "}
					(from 1 for light to 5 for heavy) to get a sense of the learning
					curve. Lighter games (1–2) are great for newcomers, while heavier
					games (4–5) reward experience and repeat play.
				</p>
				<p>
					Playtime and player count matter just as much. A 30-minute filler
					is perfect for a weeknight, while a three-hour epic needs a free
					afternoon. Many games also play best at a particular{" "}
					<a href="/guides/player-count" className={linkClass}>
						player count
					</a>
					, so check the recommended range on each game page.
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

			<Section title="How to Buy & Unlock New Board Games">
				<p>
					When you're ready to add a new game to your collection, log in to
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
					for new and existing players. You can find the latest offers in your
					account dashboard, including launch-week discounts and{" "}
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
					for launch nights and convention meetups.
				</p>
				<p>
					To take things up a notch,{" "}
					<a href="/vip" className={linkClass}>
						join the BoardBet VIP Club
					</a>{" "}
					for exclusive benefits like early access to new releases, members-only
					tournaments and your own dedicated host. Learn more in our{" "}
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
					aria-controls="new-releases-faq-content"
					className="btn btn-neutral rounded-full px-8"
				>
					{isExpanded ? "See Less" : "See More"}
				</button>
			</div>
		</article>
	);
}
