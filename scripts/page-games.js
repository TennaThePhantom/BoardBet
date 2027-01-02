// BGG game IDs shown on each page, in display order. A game belongs to one page
// only. New Releases and the home page's trending row aren't listed: they're
// filled from BGG's hot list, using games that aren't on any page below.
export const PAGE_GAMES = {
	"classic-games": [
		171, // Chess
		188, // Go
		2397, // Backgammon
		2083, // Checkers
		320, // Scrabble
		2392, // Mastermind
		2389, // Othello
		2386, // Chinese Checkers
		3886, // Nine Men's Morris
		2448, // Kalah
		1917, // Stratego
		483, // Diplomacy
		5, // Acquire
		11901, // Tic-Tac-Toe
		5432, // Chutes and Ladders
		2136, // Pachisi
		2394, // Dominoes
		2093, // Mahjong
		2065, // Shogi
		2393, // Xiangqi
		1295, // Pente
		4112, // Hex
		2399, // Senet
		2655, // Hive
		526, // Abalone
		2453, // Blokus
		811, // Rummikub
		1602, // The Royal Game of Ur
		2653, // Survive: Escape from Atlantis!
		438, // Scotland Yard
		624, // Quoridor
		681, // Quarto
	],
	"only-on-boardbet": [
		167355, // Nemesis
		205059, // Mansions of Madness: Second Edition
		146021, // Eldritch Horror
		255984, // Sleeping Gods
		121921, // Robinson Crusoe: Adventures on the Cursed Island
		150376, // Dead of Winter: A Crossroads Game
		209010, // Mechs vs. Minions
		2511, // Sherlock Holmes Consulting Detective: The Thames Murders & Other Cases
		180263, // The 7th Continent
		55690, // Kingdom Death: Monster
		191189, // Aeon's End
		100901, // Flash Point: Fire Rescue
		65244, // Forbidden Island
		136063, // Forbidden Desert
		218603, // Photosynthesis
		266524, // Parks
		123540, // Tokaido
		163412, // Patchwork
		148228, // Splendor
		204583, // Kingdomino
		295947, // Cascadia
		283155, // Calico
		194655, // Santorini
		160477, // Onitama
		201808, // Clank!: A Deck-Building Adventure
		40692, // Small World
		110327, // Lords of Waterdeep
		70919, // Takenoko
		244521, // Quacks
		34635, // Stone Age
		274637, // Unmatched: Battle of Legends, Volume One
		366013, // Heat: Pedal to the Metal
		290236, // Canvas
		314491, // Meadow
	],
	"hasbro-games": [
		1406, // Monopoly
		181, // Risk
		1294, // Clue
		2425, // Battleship
		2719, // Connect Four
		2921, // The Game of Life
		2407, // Sorry!
		1410, // Trouble
		3737, // Operation
		2452, // Jenga
		1111, // Taboo
		2679, // Mouse Trap
		5048, // Candy Land
		4143, // Guess Who?
		98, // Axis & Allies
		11170, // Heroscape Master Set: Rise of the Valkyrie
		105134, // Risk Legacy
		1829, // Risk 2210 A.D.
		10547, // Betrayal at House on the Hill
		2952, // Trivial Pursuit: Genus Edition
		891, // Cranium
		2381, // Scattergories
		40398, // Monopoly Deal Card Game
		699, // HeroQuest
		5894, // Twister
		1293, // Boggle
	],
	"card-games": [
		2181, // Bridge
		1115, // Poker
		2223, // UNO
		129622, // Love Letter
		28143, // Race for the Galaxy
		36218, // Dominion
		68448, // 7 Wonders
		50, // Lost Cities
		284083, // The Crew: The Quest for Planet Nine
		133473, // Sushi Go!
		98778, // Hanabi
		54043, // Jaipur
		147020, // Star Realms
		205637, // Arkham Horror: The Card Game
		463, // Magic: The Gathering
		6887, // Hearts
		592, // Spades
		2398, // Cribbage
		215, // Tichu
		244992, // The Mind
		372, // Schotten Totten
		432, // Take 5
		11, // Bohnanza
		172225, // Exploding Kittens
		92415, // Skull
		131357, // Coup
		478, // Citadels
		291453, // SCOUT
		367220, // Sea Salt & Paper
		221965, // The Fox in the Forest
		307002, // Regicide
		8217, // San Juan
		124742, // Android: Netrunner
		285774, // Marvel Champions: The Card Game
		247367, // Air, Land, & Sea
		140934, // Arboretum
		161417, // Red7
		258, // Fluxx
		1258, // Phase 10
	],
	"dice-games": [
		2243, // Yahtzee
		70323, // King of Tokyo
		132531, // Roll for the Galaxy
		199561, // Sagrada
		244522, // That's Pretty Clever!
		131260, // Qwixx
		62871, // Zombie Dice
		45, // Liar's Dice
		41, // Can't Stop
		3181, // Farkle
		194594, // Dice Forge
		216734, // Dice Throne: Season One
		169426, // Roll Player
		117959, // Las Vegas
		99875, // Martian Dice
		298069, // Cubitos
		269210, // Twice as Clever!
		245654, // Railroad Ink: Deep Blue Edition
		100423, // Elder Sign
		192135, // Too Many Bones
		84876, // The Castles of Burgundy
		91536, // Quarriors!
		143741, // BANG! The Dice Game
		160499, // King of New York
		27162, // Kingsburg
		48726, // Alien Frontiers
		73439, // Troyes
		15818, // Pick-omino
		171623, // The Voyages of Marco Polo
		179572, // Dice City
	],
	"strategy-games": [
		224517, // Brass: Birmingham
		174430, // Gloomhaven
		167791, // Terraforming Mars
		169786, // Scythe
		233078, // Twilight Imperium: Fourth Edition
		342942, // Ark Nova
		13, // Catan
		3076, // Puerto Rico
		31260, // Agricola
		2651, // Power Grid
		120677, // Terra Mystica
		220308, // Gaia Project
		193738, // Great Western Trail
		124361, // Concordia
		266192, // Wingspan
		162886, // Spirit Island
		237182, // Root
		199792, // Everdell
		230802, // Azul
		30549, // Pandemic
		9209, // Ticket to Ride
		822, // Carcassonne
		183394, // Viticulture Essential Edition
		164928, // Orléans
		175914, // Food Chain Magnate
		182028, // Through the Ages: A New Story of Civilization
		12333, // Twilight Struggle
		42, // Tigris & Euphrates
		35677, // Le Havre
		316554, // Dune: Imperium
		312484, // Lost Ruins of Arnak
		251247, // Barrage
	],
	"party-games": [
		178900, // Codenames
		39856, // Dixit
		46213, // Telestrations
		262543, // Wavelength
		254640, // Just One
		225694, // Decrypto
		41114, // The Resistance
		128882, // The Resistance: Avalon
		147949, // One Night Ultimate Werewolf
		925, // Werewolf
		50381, // Cards Against Humanity
		74, // Apples to Apples
		1353, // Time's Up!
		36553, // Time's Up! Title Recall!
		147151, // Concept
		156546, // Monikers
		181304, // Mysterium
		156129, // Deception: Murder in Hong Kong
		134352, // Two Rooms and a Boom
		166384, // Spyfall
		188834, // Secret Hitler
		8098, // Jungle Speed
		155362, // Ca$h 'n Guns: Second Edition
		113289, // Snake Oil
		33604, // Say Anything
		20100, // Wits & Wagers
		3955, // BANG!
		2281, // Pictionary
		153938, // Camel Up
		135779, // A Fake Artist Goes to New York
		329839, // So Clover!
		302520, // Hues and Cues
		198773, // Codenames: Pictures
		240980, // Blood on the Clocktower
		193042, // Junk Art
		6541, // Articulate!
		163, // Balderdash
	],
};
