import React, { useState } from "react";

const GAME_TYPES = [
	{
		name: "Exclusive partner titles",
		text: "Games from independent publishers that have chosen BoardBet as their only online home. You won't find these digital editions anywhere else.",
	},
	{
		name: "Exclusive editions",
		text: "Special versions of popular games with BoardBet-only modes, maps or rule variants that add something new to familiar favourites.",
	},
	{
		name: "Live-event games",
		text: "Limited-time games and modes that run during seasonal events, from holiday tournaments to weekend challenges.",
	},
	{
		name: "Competitive ladder games",
		text: "Titles built around our ranked system, with seasonal leaderboards and rewards that are exclusive to BoardBet players.",
	},
	{
		name: "Digital-first designs",
		text: "Games that could only exist online, using hidden simultaneous actions, real-time elements and automated bookkeeping.",
	},
	{
		name: "Community-voted releases",
		text: "Games brought to BoardBet because our players asked for them. Vote in the community forum to help choose what arrives next.",
	},
];

const MECHANICS = [
	{ label: "simultaneous action selection", href: "/mechanics/simultaneous-action" },
	{ label: "real-time play", href: "/mechanics/real-time" },
	{ label: "hidden information", href: "/mechanics/hidden-information" },
	{ label: "ranked ladders", href: "/mechanics/ranked" },
	{ label: "drafting", href: "/mechanics/drafting" },
	{ label: "event decks", href: "/mechanics/event-decks" },
	{ label: "asymmetric factions", href: "/mechanics/asymmetric" },
];

const EXCLUSIVES = [
	{
		title: "Vault Breakers",
		publisher: "Meeple Forge",
		text: "Play a crew of retired safecrackers planning one last job, with a ticking alarm track and hidden objectives. Online only on BoardBet.",
	},
	{
		title: "Harbour of Trade 2",
		publisher: "Tabletop Labs",
		text: "The sequel to the classic trading game, with a BoardBet-exclusive spice market expansion and dynamic pricing board.",
	},
	{
		title: "Switchcraft",
		publisher: "Hollow Oak Games",
		text: "A potion-brewing engine builder where familiars act as wild ingredients. The digital edition is exclusive to BoardBet.",
	},
	{
		title: "Mystery Circus",
		publisher: "Classic Studios",
		text: "A cooperative deduction game set behind the big top, with BoardBet-only case files released every month.",
	},
	{
		title: "Dragonspire Keep",
		publisher: "BoardBet Originals",
		text: "Our own castle builder with a dragon-raid event deck, available on BoardBet and nowhere else.",
	},
];

const PUBLISHERS = [
	{
		name: "Meeple Forge",
		text: "Known for cooperative and narrative games, Meeple Forge brings its digital editions exclusively to BoardBet.",
	},
	{
		name: "Tabletop Labs",
		text: "Bold dungeon crawlers and heavy strategy epics, with exclusive expansions launched first on BoardBet.",
	},
	{
		name: "Hollow Oak Games",
		text: "This award-winning independent studio partners with BoardBet for the online editions of its engine builders.",
	},
	{
		name: "Classic Studios",
		text: "Classic Studios creates exclusive rule variants and monthly content drops for BoardBet players.",
	},
	{
		name: "BoardBet Originals",
		text: "Every game made by our in-house studio is, of course, only on BoardBet.",
	},
];

const TIPS = [
	{
		name: "Watch for limited modes",
		text: "Some exclusive modes are only available for a short time. Check the events calendar so you don't miss out.",
	},
	{
		name: "Learn the exclusive rules",
		text: "Exclusive editions can change familiar rules. Read the variant notes before you start, even if you know the base game.",
	},
	{
		name: "Climb the ladder early",
		text: "Seasonal ladders reset regularly. Starting early in a season gives you more time to climb for exclusive rewards.",
	},
	{
		name: "Vote for new games",
		text: "Have a say in which games come to BoardBet next by voting in community polls.",
	},
	{
		name: "Know your limits",
		text: "Board games should be fun. Pick sessions that fit your schedule and energy, and if you're playing for stakes, set a budget and know when to call it a night.",
	},
];

const PURCHASE_STEPS = [
	"Browse the Only On BoardBet page and open a game's detail page to see what makes its BoardBet edition exclusive.",
	"Choose how you want to play: try the free demo or unlock the full exclusive edition.",
	"Check out securely with a card, digital wallet or BoardBet credits from your account balance.",
	"Your exclusive game appears in your library instantly, along with any bonus content.",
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

export default function FAQOnlyOnBoardBet() {
	const [isExpanded, setIsExpanded] = useState(false);

	return (
		<article className="w-full max-w-4xl mx-auto bg-base-300 rounded-box p-5 md:p-8 text-sm leading-relaxed break-words text-base-content">
			<div
				id="only-on-boardbet-faq-content"
				className={`relative space-y-8 ${
					isExpanded ? "" : "max-h-125 overflow-hidden"
				}`}
			>
			<header className="space-y-3">
				<h1 className="text-2xl font-black text-base-content">
					Only On BoardBet: Exclusive Board Games You Can't Play Anywhere Else
				</h1>
				<p>
					Some games are too good to share. The Only On BoardBet collection
					brings together exclusive titles, special editions and limited-time
					modes that you'll only find on our platform.
				</p>
				<p>
					Exclusive partnerships with publishers including Meeple Forge,
					Tabletop Labs and Hollow Oak Games mean there's always something
					unique to play.
				</p>
				<p>
					You'll find exclusive{" "}
					<a href="/categories/strategy" className={linkClass}>
						strategy games
					</a>
					,{" "}
					<a href="/categories/cooperative" className={linkClass}>
						cooperative adventures
					</a>{" "}
					and competitive ladders, plus every game from{" "}
					<a href="/originals" className={linkClass}>
						BoardBet Originals
					</a>
					!
				</p>
				<p>
					Our exclusives also include{" "}
					<a href="/categories/party" className={linkClass}>
						party games
					</a>
					,{" "}
					<a href="/categories/card" className={linkClass}>
						card games
					</a>{" "}
					and{" "}
					<a href="/categories/dice" className={linkClass}>
						dice games
					</a>
					, so there's something for every kind of player.
				</p>
				<p>
					Read on to learn more about our exclusives, or{" "}
					<a href="/news" className={linkClass}>
						see which exclusives arrived this week
					</a>
					. Be sure to check out our{" "}
					<a href="/recap/2026-11" className={linkClass}>
						monthly recap for November 2026
					</a>{" "}
					and{" "}
					<a href="/recap/2025" className={linkClass}>
						yearly recap for 2025
					</a>{" "}
					for the most popular exclusives and biggest wins.
				</p>
			</header>

			<Section title="What Does Only On BoardBet Mean?">
				<p>
					Only On BoardBet games are titles, editions or modes that are
					exclusive to our platform. Here are the types of exclusives you'll
					find:
				</p>
				<DefinitionList items={GAME_TYPES} />
			</Section>

			<Section title="Popular Features, Mechanics & Themes in BoardBet Exclusives">
				<p>
					Many of our exclusives are designed to take full advantage of online
					play.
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
					. These features make exclusive games feel fast, fair and fresh.
				</p>
				<p>
					Exclusive themes range from{" "}
					<a href="/themes/heist" className={linkClass}>
						heists
					</a>{" "}
					and{" "}
					<a href="/themes/mystery" className={linkClass}>
						mysteries
					</a>{" "}
					to{" "}
					<a href="/themes/fantasy" className={linkClass}>
						fantasy
					</a>{" "}
					and{" "}
					<a href="/themes/trade" className={linkClass}>
						trading
					</a>{" "}
					adventures.
				</p>
				<p>
					New exclusives are added regularly, which is one more reason to keep
					an eye on this page.
				</p>
			</Section>

			<Section title="How to Play Only On BoardBet Games">
				<p>
					Playing exclusives is easy. Just create your account, pick a title
					and join a table, either with friends or with players matched by
					skill level.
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
					for every exclusive, plus a list of the{" "}
					<a href="/guides/best-for-beginners" className={linkClass}>
						best games for beginners
					</a>
					. Make sure you understand a game's rules before you start.
				</p>
			</Section>

			<Section title="Try Exclusive Board Games for Free">
				<p>
					Most exclusives on BoardBet can be played in{" "}
					<a href="/demo" className={linkClass}>
						demo mode
					</a>
					, so you can try them against AI opponents for free.
				</p>
				<p>
					Keep an eye on{" "}
					<a href="/events" className={linkClass}>
						free-play weekends
					</a>
					, when selected exclusives are unlocked for everyone to try.
				</p>
			</Section>

			<Section title="Best Games Only On BoardBet">
				<p>
					We've hand-picked some of the best games you can play{" "}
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

			<Section title="Which Publishers Bring Exclusives to BoardBet?">
				<p>
					These publishers have partnered with BoardBet to bring their games
					exclusively to our platform:
				</p>
				<DefinitionList items={PUBLISHERS} />
			</Section>

			<Section title="Strategies & Tips for BoardBet Exclusives">
				<p>
					To get the most out of exclusive games, try these top tips:
				</p>
				<DefinitionList items={TIPS} />
			</Section>

			<Section title="Complexity, Playtime & Player Count of BoardBet Exclusives">
				<p>
					Exclusive games cover every weight class. Check a game's{" "}
					<a href="/guides/complexity" className={linkClass}>
						complexity rating
					</a>{" "}
					(from 1 for light to 5 for heavy) to get a sense of the learning
					curve.
				</p>
				<p>
					Playtimes and player counts vary from game to game, so check the
					recommended{" "}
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

			<Section title="How to Buy & Unlock Exclusive Board Games">
				<p>
					When you're ready to unlock an exclusive, log in to your account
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
					on exclusive titles, including launch discounts and{" "}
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
					for limited-time exclusive modes.
				</p>
				<p>
					To take things up a notch,{" "}
					<a href="/vip" className={linkClass}>
						join the BoardBet VIP Club
					</a>{" "}
					for exclusive benefits like early access to new exclusives,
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
					aria-controls="only-on-boardbet-faq-content"
					className="btn btn-neutral rounded-full px-8"
				>
					{isExpanded ? "See Less" : "See More"}
				</button>
			</div>
		</article>
	);
}
