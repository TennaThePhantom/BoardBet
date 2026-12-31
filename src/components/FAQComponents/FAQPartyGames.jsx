import React, { useState } from "react";

const GAME_TYPES = [
	{
		name: "Word & guessing games",
		text: "Give clues, guess words and race the clock. These games are quick to teach and guaranteed to get everyone talking.",
	},
	{
		name: "Hidden-role games",
		text: "Some players are secretly working against the group. Accuse, defend and deduce your way to finding the traitors.",
	},
	{
		name: "Drawing games",
		text: "Sketch, guess and laugh at the results. No artistic skill required, and the worse the drawing, the better the fun.",
	},
	{
		name: "Trivia games",
		text: "Test your knowledge across dozens of categories, from pop culture to science, in fast-paced quiz rounds.",
	},
	{
		name: "Bluffing games",
		text: "Convince everyone you're telling the truth, or catch them in a lie. Bluffing games are all about reading the room.",
	},
	{
		name: "Team games",
		text: "Split into teams and work together to outscore your rivals. Great for big groups and friendly competition.",
	},
];

const MECHANICS = [
	{ label: "hidden roles", href: "/mechanics/hidden-roles" },
	{ label: "social deduction", href: "/mechanics/social-deduction" },
	{ label: "voting", href: "/mechanics/voting" },
	{ label: "real-time play", href: "/mechanics/real-time" },
	{ label: "bluffing", href: "/mechanics/bluffing" },
	{ label: "team play", href: "/mechanics/team-play" },
	{ label: "drawing", href: "/mechanics/drawing" },
];

const EXCLUSIVES = [
	{
		title: "Masquerade Manor",
		publisher: "BoardBet Originals",
		text: "A hidden-role party game for up to 12 players, set at a mysterious masked ball where nobody is who they seem.",
	},
	{
		title: "Doodle Dash",
		publisher: "Pocket Play",
		text: "A frantic drawing-and-guessing game where you have 30 seconds to sketch your word before time runs out.",
	},
	{
		title: "Brainstorm Brawl",
		publisher: "Classic Studios",
		text: "A team trivia showdown with buzzers, steal rounds and thousands of questions across every category.",
	},
	{
		title: "Two Truths Tavern",
		publisher: "Hollow Oak Games",
		text: "Tell stories, spin lies and guess which tales are true in this cosy bluffing game.",
	},
	{
		title: "Codeword Chaos",
		publisher: "Meeple Forge",
		text: "Give one-word clues to help your team find their secret agents before the other team does.",
	},
];

const PUBLISHERS = [
	{
		name: "Pocket Play",
		text: "Pocket Play makes light, fast party games that work brilliantly with big online groups.",
	},
	{
		name: "BoardBet Originals",
		text: "Our studio designs party games for online lobbies, with built-in voice-chat support and quick rounds.",
	},
	{
		name: "Classic Studios",
		text: "Classic Studios brings trivia and word games online with huge question banks and team modes.",
	},
	{
		name: "Meeple Forge",
		text: "Meeple Forge's party games mix teamwork and clever clue-giving for memorable game nights.",
	},
	{
		name: "Hollow Oak Games",
		text: "Hollow Oak makes warm, story-driven party games that are perfect for friends and family.",
	},
];

const TIPS = [
	{
		name: "Set up a private lobby",
		text: "Party games are best with people you know. Create a custom lobby and share the invite link with your group.",
	},
	{
		name: "Turn on voice chat",
		text: "Most party games are more fun when you can hear each other. Use built-in voice chat or your favourite call app.",
	},
	{
		name: "Stay calm under suspicion",
		text: "In hidden-role games, getting defensive can look suspicious. Keep cool and explain your reasoning clearly.",
	},
	{
		name: "Keep clues simple",
		text: "In word and drawing games, simple clues usually work best. Don't overthink it.",
	},
	{
		name: "Know your limits",
		text: "Party games should be fun. Pick sessions that fit your schedule and energy, and if you're playing for stakes, set a budget and know when to call it a night.",
	},
];

const PURCHASE_STEPS = [
	"Browse the Party Games page and open a game's detail page to see its player count, playtime and recommended group size.",
	"Choose how you want to play: join a free public lobby or unlock the full edition with extra word packs and modes.",
	"Check out securely with a card, digital wallet or BoardBet credits from your account balance.",
	"Your unlocked game appears in your library instantly. Only the host needs to own it for everyone to play.",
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

export default function FAQPartyGames() {
	const [isExpanded, setIsExpanded] = useState(false);

	return (
		<article className="w-full max-w-4xl mx-auto bg-base-300 rounded-box p-5 md:p-8 text-sm leading-relaxed break-words text-base-content">
			<div
				id="party-games-faq-content"
				className={`relative space-y-8 ${
					isExpanded ? "" : "max-h-125 overflow-hidden"
				}`}
			>
			<header className="space-y-3">
				<h1 className="text-2xl font-black text-base-content">
					Play the Best Party Games Online on BoardBet
				</h1>
				<p>
					Party games bring people together. They're easy to teach, play with
					big groups and are full of laughs, which makes them perfect for game
					night, wherever your friends are.
				</p>
				<p>
					Party games from publishers including Pocket Play, Meeple Forge and
					BoardBet Originals give you plenty of choice about what to play on
					our digital platform.
				</p>
				<p>
					You'll find{" "}
					<a href="/categories/hidden-role" className={linkClass}>
						hidden-role games
					</a>
					,{" "}
					<a href="/categories/word" className={linkClass}>
						word games
					</a>{" "}
					and drawing games, and some of them are available{" "}
					<a href="/originals" className={linkClass}>
						only on BoardBet
					</a>
					!
				</p>
				<p>
					We also have{" "}
					<a href="/categories/trivia" className={linkClass}>
						trivia games
					</a>
					,{" "}
					<a href="/categories/bluffing" className={linkClass}>
						bluffing games
					</a>{" "}
					and{" "}
					<a href="/categories/team" className={linkClass}>
						team games
					</a>
					, so there's something for every crowd.
				</p>
				<p>
					Read on to learn more about our party games, or{" "}
					<a href="/news" className={linkClass}>
						see the latest party game news
					</a>
					. Be sure to check out our{" "}
					<a href="/recap/2026-11" className={linkClass}>
						monthly recap for November 2026
					</a>{" "}
					and{" "}
					<a href="/recap/2025" className={linkClass}>
						yearly recap for 2025
					</a>{" "}
					for the most-played party games and biggest wins.
				</p>
			</header>

			<Section title="What are Party Games?">
				<p>
					Party games are built for groups and big laughs. Here are some of
					the types of party games you'll find on BoardBet:
				</p>
				<DefinitionList items={GAME_TYPES} />
			</Section>

			<Section title="Popular Features, Mechanics & Themes in Party Games">
				<p>
					Party games keep the rules light so the focus stays on the people
					you're playing with.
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
					. Many party games mix a couple of these for extra chaos.
				</p>
				<p>
					Party games come in all kinds of themes, from{" "}
					<a href="/themes/mystery" className={linkClass}>
						mystery
					</a>{" "}
					and{" "}
					<a href="/themes/spy" className={linkClass}>
						spy
					</a>{" "}
					to{" "}
					<a href="/themes/fantasy" className={linkClass}>
						fantasy
					</a>{" "}
					and{" "}
					<a href="/themes/comedy" className={linkClass}>
						comedy
					</a>
					.
				</p>
				<p>
					With large lobbies and quick rounds, party games are the easiest way
					to get a whole group playing together on BoardBet.
				</p>
			</Section>

			<Section title="How to Play Party Games Online">
				<p>
					Playing party games on BoardBet is easy. Just create your account,
					pick a title and open a lobby, either with friends or with players
					from the community.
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
					for every party game, plus a list of the{" "}
					<a href="/guides/best-for-beginners" className={linkClass}>
						best games for beginners
					</a>
					. Make sure everyone understands the rules before you start.
				</p>
			</Section>

			<Section title="Try Party Games for Free">
				<p>
					Many party games on BoardBet can be played in{" "}
					<a href="/demo" className={linkClass}>
						demo mode
					</a>{" "}
					or in free public lobbies, so you can try them before you unlock
					the full edition.
				</p>
				<p>
					Hosting a game night? Set up a{" "}
					<a href="/lobbies" className={linkClass}>
						private custom lobby
					</a>{" "}
					and invite everyone with a single link.
				</p>
			</Section>

			<Section title="Best Party Games & Exclusive Titles on BoardBet">
				<p>
					We've hand-picked some of the best party games you can play on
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

			<Section title="Which Publishers Make the Best Party Games?">
				<p>
					On BoardBet, you can enjoy party games from these publishers:
				</p>
				<DefinitionList items={PUBLISHERS} />
			</Section>

			<Section title="Party Game Strategies & Tips to Win">
				<p>
					To get the most out of party games, try these top tips:
				</p>
				<DefinitionList items={TIPS} />
			</Section>

			<Section title="Complexity, Playtime & Player Count of Party Games">
				<p>
					Party games are usually light. Check a game's{" "}
					<a href="/guides/complexity" className={linkClass}>
						complexity rating
					</a>{" "}
					(from 1 for light to 5 for heavy), but most sit at 1–2 so anyone can
					join in.
				</p>
				<p>
					Most party games take 15–30 minutes and play best with larger
					groups. Check the recommended{" "}
					<a href="/guides/player-count" className={linkClass}>
						player count
					</a>{" "}
					on each game page.
				</p>
				<p>
					Any role assignments, shuffles and word picks use a certified{" "}
					<a href="/fairness" className={linkClass}>
						random number generator (RNG)
					</a>
					, so every game is fair and outcomes can't be predicted or
					manipulated.
				</p>
			</Section>

			<Section title="How to Buy & Unlock Party Games">
				<p>
					When you're ready to unlock a party game, log in to your account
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
					for party game fans, including free word packs and{" "}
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
						weekly game nights
					</a>{" "}
					for regular events, or keep an eye on our{" "}
					<a href="/events" className={linkClass}>
						events calendar
					</a>{" "}
					for holiday parties and community meetups.
				</p>
				<p>
					To take things up a notch,{" "}
					<a href="/vip" className={linkClass}>
						join the BoardBet VIP Club
					</a>{" "}
					for exclusive benefits like members-only events and your own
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
					aria-controls="party-games-faq-content"
					className="btn btn-neutral rounded-full px-8"
				>
					{isExpanded ? "See Less" : "See More"}
				</button>
			</div>
		</article>
	);
}
