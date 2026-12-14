const TIERS = [
  { id: 1, title: "Tier 1 — Apex Predators & Human Influence", desc: "Top of food chain & urban-wildland edge" },
  { id: 2, title: "Tier 2 — Mesocarnivores & Raptors", desc: "Medium predators & birds of prey" },
  { id: 3, title: "Tier 3 — Secondary Consumers & Omnivores", desc: "Insectivores, snakes, amphibians & scavengers" },
  { id: 4, title: "Tier 4 — Primary Consumers & Pollinators", desc: "Herbivores, seed-eaters & invertebrates" },
  { id: 5, title: "Tier 5 — Producers (Native & Invasive Plants)", desc: "Trees, sage scrub, chaparral, wildflowers & weeds" },
  { id: 6, title: "Tier 6 — Decomposers, Fungi & Microbes", desc: "Recyclers returning nutrients to soil" }
];

const SPECIES = [
  // TIER 1
  { id: "mountain_lion", name: "Mountain Lion", sci: "Puma concolor", wiki: "Cougar", emoji: "🐆", tier: 1, cool: true, active: "night", eats: ["mule_deer", "coyote", "opossum", "raccoon", "skunk"], fact: "Elusive nocturnal apex predator of the Santa Ana foothills; capable of leaping 15 ft vertically and hunting primarily mule deer." },
  { id: "humans", name: "Humans (Community)", sci: "Homo sapiens", wiki: "Human", emoji: "🥾", tier: 1, active: "day", eats: [], fact: "Daytime hikers and OC Parks rangers protect trails, while nearby Coto de Caza roads, rodenticides, and pet food impact wildlife across tiers." },

  // TIER 2
  { id: "coyote", name: "Coyote", sci: "Canis latrans", wiki: "Coyote", emoji: "🐺", tier: 2, active: "both", eats: ["opossum", "cottontail", "ground_squirrel", "gopher", "rattlesnake", "red_diamond", "quail", "toyon", "elderberry", "prickly_pear"], fact: "Adaptable canyon predator active at dawn, dusk, and night; keeps rodent and rabbit populations balanced." },
  { id: "bobcat", name: "Bobcat", sci: "Lynx rufus", wiki: "Bobcat", emoji: "🐈", tier: 2, active: "night", eats: ["cottontail", "ground_squirrel", "gopher", "woodrat", "quail", "opossum"], fact: "Stealthy solitary feline patrolling Riley's oak woodlands and coastal sage scrub from dusk through dawn." },
  { id: "gray_fox", name: "Gray Fox", sci: "Urocyon cinereoargenteus", wiki: "Gray_fox", emoji: "🦊", tier: 2, active: "night", eats: ["cottontail", "woodrat", "gopher", "beetles", "toyon", "oak", "elderberry", "lemonade_berry"], fact: "Nocturnal canine that climbs coast live oaks using semi-retractable claws to escape coyotes or reach berries." },
  { id: "great_horned_owl", name: "Great Horned Owl", sci: "Bubo virginianus", wiki: "Great_horned_owl", emoji: "🦉", tier: 2, cool: true, active: "night", eats: ["opossum", "skunk", "cottontail", "woodrat", "gopher", "rattlesnake", "ground_squirrel", "bat"], fact: "Silent nocturnal raptor with serrated wing feathers, massive talon grip force, and almost no sense of smell (allowing it to hunt skunks)." },
  { id: "barn_owl", name: "Barn Owl", sci: "Tyto alba", wiki: "Barn_owl", emoji: "🦉", tier: 2, active: "night", eats: ["woodrat", "gopher", "ground_squirrel", "cottontail"], fact: "Heart-faced nocturnal hunter that uses asymmetrical ears to pinpoint gophers and woodrats in total darkness." },
  { id: "red_tailed_hawk", name: "Red-tailed Hawk", sci: "Buteo jamaicensis", wiki: "Red-tailed_hawk", emoji: "🦅", tier: 2, active: "day", eats: ["ground_squirrel", "gopher", "cottontail", "gopher_snake", "fence_lizard"], fact: "Daytime soaring raptor scanning Riley's grassy hillsides with eyesight 8 times sharper than a human's." },
  // TIER 3
  { id: "opossum", name: "Virginia Opossum", sci: "Didelphis virginiana", wiki: "Virginia_opossum", emoji: "🐀", tier: 3, cool: true, invasive: true, active: "night", eats: ["snails", "beetles", "rattlesnake", "treefrog", "toyon", "oak", "elderberry", "prickly_pear"], fact: "North America's only marsupial (introduced to CA ~1910). Strictly nocturnal, packing 50 teeth and venom-neutralizing blood peptides." },
  { id: "raccoon", name: "Northern Raccoon", sci: "Procyon lotor", wiki: "Raccoon", emoji: "🦝", tier: 3, active: "night", eats: ["treefrog", "spadefoot", "snails", "beetles", "oak", "toyon", "elderberry"], fact: "Nocturnal forager using dexterous front paws along Riley's creeks for amphibians, acorns, and berries." },
  { id: "skunk", name: "Striped Skunk", sci: "Mephitis mephitis", wiki: "Striped_skunk", emoji: "🦨", tier: 3, active: "night", eats: ["beetles", "harvester_ant", "snails", "gopher", "elderberry", "prickly_pear"], fact: "Nocturnal omnivore that digs up grubs and yellowjacket nests, defending itself with directional thiol spray." },
  { id: "rattlesnake", name: "S. Pacific Rattlesnake", sci: "Crotalus helleri", wiki: "Crotalus_helleri", emoji: "🐍", tier: 3, cool: true, active: "both", eats: ["ground_squirrel", "gopher", "woodrat", "cottontail", "fence_lizard"], fact: "Venomous pit viper that basks by day in spring and hunts warm-blooded rodents at night in summer using heat-sensing facial pits." },
  { id: "red_diamond", name: "Red Diamond Rattlesnake", sci: "Crotalus ruber", wiki: "Crotalus_ruber", emoji: "🐍", tier: 3, cool: true, active: "both", eats: ["ground_squirrel", "cottontail", "woodrat", "fence_lizard"], fact: "Docile, reddish-brick rattlesnake native to coastal sage scrub and prickly pear thickets." },
  { id: "kingsnake", name: "California Kingsnake", sci: "Lampropeltis californiae", wiki: "California_kingsnake", emoji: "🐍", tier: 3, active: "day", eats: ["rattlesnake", "red_diamond", "gopher_snake", "fence_lizard", "woodrat"], fact: "Daytime constrictor naturally immune to rattlesnake venom—famous for eating rattlesnakes whole." },
  { id: "gopher_snake", name: "San Diego Gopher Snake", sci: "Pituophis catenifer", wiki: "Pituophis_catenifer", emoji: "🐍", tier: 3, active: "day", eats: ["gopher", "ground_squirrel", "woodrat", "quail"], fact: "Daytime burrow-hunter that mimics a rattlesnake by flattening its head and hissing loudly when threatened." },
  { id: "roadrunner", name: "Greater Roadrunner", sci: "Geococcyx californianus", wiki: "Greater_roadrunner", emoji: "🐦", tier: 3, active: "day", eats: ["fence_lizard", "horned_lizard", "rattlesnake", "beetles"], fact: "Diurnal sprint-hunting cuckoo capable of running 20 mph along sunny trails and killing small rattlesnakes." },
  { id: "horned_lizard", name: "Coast Horned Lizard", sci: "Phrynosoma blainvillii", wiki: "Blainville's_horned_lizard", emoji: "🦎", tier: 3, cool: true, active: "day", eats: ["harvester_ant", "beetles"], fact: "Sun-loving camouflaged 'horny toad' that eats native harvester ants and can squirt blood from its eyes." },
  { id: "fence_lizard", name: "Western Fence Lizard", sci: "Sceloporus occidentalis", wiki: "Western_fence_lizard", emoji: "🦎", tier: 3, active: "day", eats: ["beetles", "harvester_ant", "spiders", "tick"], fact: "Daytime 'blue-belly' lizard; a protein in its blood kills Lyme disease bacteria inside feeding ticks." },
  { id: "bat", name: "Mexican Free-tailed Bat", sci: "Tadarida brasiliensis", wiki: "Mexican_free-tailed_bat", emoji: "🦇", tier: 3, cool: true, active: "night", eats: ["mosquito", "beetles"], fact: "Nocturnal aerial insectivore emerging at dusk to eat hundreds of mosquitoes and moths per hour." },
  { id: "newt", name: "Coast Range Newt", sci: "Taricha torosa", wiki: "Coast_Range_newt", emoji: "🦎", tier: 3, cool: true, active: "both", eats: ["snails", "beetles", "earthworm"], fact: "Secretes potent tetrodotoxin through its skin and flashes a bright orange belly when threatened." },
  { id: "treefrog", name: "Baja CA Treefrog", sci: "Pseudacris hypochondriaca", wiki: "Baja_California_treefrog", emoji: "🐸", tier: 3, active: "night", eats: ["beetles", "spiders", "mosquito"], fact: "Produces the classic 'ribbit' chorus around Riley's creeks at night after winter rains." },
  { id: "spadefoot", name: "Western Spadefoot Toad", sci: "Spea hammondii", wiki: "Western_spadefoot_toad", emoji: "🐸", tier: 3, cool: true, active: "night", eats: ["beetles", "harvester_ant", "earthworm", "snails"], fact: "Uses black keratin 'spades' on its hind feet to dig underground burrows, emerging only during heavy winter rains to breed in vernal pools." },
  // TIER 4
  { id: "mule_deer", name: "California Mule Deer", sci: "Odocoileus hemionus", wiki: "Mule_deer", emoji: "🦌", tier: 4, active: "both", eats: ["oak", "sagebrush", "buckwheat", "toyon", "needlegrass", "willow", "laurel_sumac", "lemonade_berry", "poison_oak"], fact: "Most active at dawn and dusk; browses on native shrubs, acorns, willow shoots, and poison oak leaves." },
  { id: "cottontail", name: "Desert Cottontail", sci: "Sylvilagus audubonii", wiki: "Desert_cottontail", emoji: "🐇", tier: 4, active: "both", eats: ["needlegrass", "sagebrush", "buckwheat", "mustard", "monkeyflower", "poppy"], fact: "Forages in early morning and late afternoon near dense coastal sage scrub and prickly pear." },
  { id: "ground_squirrel", name: "CA Ground Squirrel", sci: "Otospermophilus beecheyi", wiki: "California_ground_squirrel", emoji: "🐿️", tier: 4, active: "day", eats: ["oak", "walnut", "needlegrass", "buckwheat", "toyon", "prickly_pear", "poppy"], fact: "Daytime burrower that chews shed rattlesnake skin and smears it on its fur to mask its scent." },
  { id: "fox_squirrel", name: "Eastern Fox Squirrel", sci: "Sciurus niger", wiki: "Fox_squirrel", emoji: "🐿️", tier: 4, invasive: true, active: "day", eats: ["oak", "walnut", "sycamore", "toyon", "elderberry"], fact: "Diurnal introduced tree squirrel that outcompetes native Western gray squirrels for acorns and walnuts." },
  { id: "gopher", name: "Botta's Pocket Gopher", sci: "Thomomys bottae", wiki: "Botta's_pocket_gopher", emoji: "🐹", tier: 4, active: "both", eats: ["needlegrass", "poppy", "monkeyflower", "mustard"], fact: "Subterranean herbivore using fur-lined cheek pouches to haul roots and bulbs; its tunnels aerate hillside soil." },
  { id: "woodrat", name: "Big-eared Woodrat", sci: "Neotoma macrotis", wiki: "Big-eared_woodrat", emoji: "🐭", tier: 4, active: "night", eats: ["oak", "walnut", "toyon", "sagebrush", "laurel_sumac", "prickly_pear", "poison_oak"], fact: "Nocturnal builder of large multi-chambered stick lodges under coast live oaks and prickly pear." },
  { id: "quail", name: "California Quail", sci: "Callipepla californica", wiki: "California_quail", emoji: "🐦", tier: 4, active: "day", eats: ["buckwheat", "needlegrass", "oak", "beetles", "poppy", "elderberry", "lemonade_berry"], fact: "Daytime state bird traveling in social coveys along brushy trails eating seeds and berries." },
  { id: "scrub_jay", name: "California Scrub-Jay", sci: "Aphelocoma californica", wiki: "California_scrub_jay", emoji: "🐦", tier: 4, active: "day", eats: ["oak", "walnut", "elderberry", "toyon", "beetles", "spiders"], fact: "Intelligent daytime corvid that buries thousands of Coast Live Oak acorns each fall, planting future oak trees." },
  { id: "acorn_woodpecker", name: "Acorn Woodpecker", sci: "Melanerpes formicivorus", wiki: "Acorn_woodpecker", emoji: "🐦", tier: 4, cool: true, active: "day", eats: ["oak", "sycamore", "beetles"], fact: "Diurnal social bird that drills thousands of holes in dead sycamore trunks to store acorns." },
  { id: "cactus_wren", name: "Coastal Cactus Wren", sci: "Campylorhynchus brunneicapillus", wiki: "Cactus_wren", emoji: "🐦", tier: 4, cool: true, active: "day", eats: ["prickly_pear", "beetles", "harvester_ant", "spiders"], fact: "Imperiled coastal sage scrub specialist that builds football-shaped nests safely inside thorny prickly pear cacti." },
  { id: "gnatcatcher", name: "California Gnatcatcher", sci: "Polioptila californica", wiki: "California_gnatcatcher", emoji: "🐦", tier: 4, cool: true, active: "day", eats: ["sagebrush", "buckwheat", "white_sage", "beetles", "spiders"], fact: "Threatened tiny blue-gray songbird with a kitten-like 'mew' call that depends entirely on coastal sage scrub." },
  { id: "hummingbird", name: "Anna's Hummingbird", sci: "Calypte anna", wiki: "Anna's_hummingbird", emoji: "🐦", tier: 4, cool: true, active: "day", eats: ["monkeyflower", "fuchsia", "black_sage", "white_sage", "beetles"], fact: "Daytime pollinator drawn to red and orange tubular blooms like California fuchsia and monkeyflower." },
  { id: "monarch", name: "Monarch Butterfly", sci: "Danaus plexippus", wiki: "Monarch_butterfly", emoji: "🦋", tier: 4, cool: true, active: "day", eats: ["milkweed", "buckwheat", "white_sage", "black_sage", "willow"], fact: "Daytime pollinator supported by Riley's butterfly gardens; caterpillars eat toxic milkweed for defense." },
  { id: "tarantula_hawk", name: "Tarantula Hawk Wasp", sci: "Pepsis spp.", wiki: "Tarantula_hawk", emoji: "🐝", tier: 4, cool: true, active: "day", eats: ["milkweed", "buckwheat", "white_sage", "spiders", "trapdoor_spider"], fact: "Daytime nectar-feeder whose females paralyze tarantulas as living hosts for their larvae." },
  { id: "harvester_ant", name: "Native Harvester Ant", sci: "Pogonomyrmex spp.", wiki: "Pogonomyrmex", emoji: "🐜", tier: 4, active: "day", eats: ["needlegrass", "buckwheat", "poppy", "white_sage"], fact: "Daytime seed-harvester required for Coast Horned Lizards to survive." },
  { id: "argentine_ant", name: "Argentine Ant", sci: "Linepithema humile", wiki: "Argentine_ant", emoji: "🐜", tier: 4, invasive: true, active: "both", eats: ["buckwheat", "toyon", "elderberry"], fact: "Invasive super-colony ant active day and night that wipes out native harvester ants." },
  { id: "beetles", name: "Beetles & Native Bees", sci: "Coleoptera / Apoidea", wiki: "Beetle", emoji: "🪲", tier: 4, active: "day", eats: ["oak", "sagebrush", "buckwheat", "sycamore", "willow", "white_sage", "black_sage", "monkeyflower", "poppy", "fuchsia"], fact: "Pollinate native wildflowers and sages while serving as core food for lizards, frogs, and birds." },
  { id: "snails", name: "Garden & Native Snails", sci: "Gastropoda", wiki: "Snail", emoji: "🐌", tier: 4, active: "night", eats: ["needlegrass", "mustard", "sycamore", "willow", "cottonwood"], fact: "Emerge on damp nights and winter rains, feeding Virginia opossums and newts." },
  { id: "spiders", name: "Tarantulas & Wolf Spiders", sci: "Aphonopelma / Lycosidae", wiki: "Tarantula", emoji: "🕷️", tier: 4, active: "night", eats: ["beetles", "harvester_ant"], fact: "Nocturnal ambush predators emerging from silk-lined burrows along dry slopes after dark." },
  { id: "trapdoor_spider", name: "CA Trapdoor Spider", sci: "Bothriocyrtum californicum", wiki: "Bothriocyrtum_californicum", emoji: "🕷️", tier: 4, cool: true, active: "night", eats: ["beetles", "harvester_ant"], fact: "Builds a camouflaged hinged silk-and-soil trapdoor in clay banks, lunging out at night when insects trip its silk lines." },
  // TIER 5 — TREES & RIPARIAN PLANTS
  { id: "oak", name: "Coast Live Oak", sci: "Quercus agrifolia", wiki: "Quercus_agrifolia", emoji: "🌳", tier: 5, cool: true, active: "both", eats: [], fact: "Keystone evergreen oak of Riley's canyons; produces acorns and leaf litter supporting over 300 wildlife species." },
  { id: "sycamore", name: "Western Sycamore", sci: "Platanus racemosa", wiki: "Platanus_racemosa", emoji: "🌳", tier: 5, active: "both", eats: [], fact: "Gnarled riparian tree lining Riley's creek beds, providing nesting cavities for owls, woodpeckers, and bats." },
  { id: "cottonwood", name: "Fremont Cottonwood", sci: "Populus fremontii", wiki: "Populus_fremontii", emoji: "🌳", tier: 5, active: "both", eats: [], fact: "Fast-growing creekside tree whose leaves turn bright yellow in autumn and shelter migrating songbirds." },
  { id: "willow", name: "Arroyo Willow", sci: "Salix lasiolepis", wiki: "Salix_lasiolepis", emoji: "🌿", tier: 5, active: "both", eats: [], fact: "Stream-bank tree whose spring catkins provide vital early pollen for native bees and monarch butterflies." },
  { id: "elderberry", name: "Blue Elderberry", sci: "Sambucus mexicana", wiki: "Sambucus_cerulea", emoji: "🫐", tier: 5, active: "both", eats: [], fact: "Large shrubby tree producing clusters of dark blue berries eaten by quail, coyotes, foxes, and songbirds." },
  { id: "walnut", name: "Southern CA Black Walnut", sci: "Juglans californica", wiki: "Juglans_californica", emoji: "🌰", tier: 5, cool: true, active: "both", eats: [], fact: "Rare native foothill tree producing hard-shelled walnuts favored by squirrels, woodrats, and scrub-jays." },

  // TIER 5 — COASTAL SAGE SCRUB & CHAPARRAL SHRUBS
  { id: "sagebrush", name: "California Sagebrush", sci: "Artemisia californica", wiki: "Artemisia_californica", emoji: "🌿", tier: 5, active: "both", eats: [], fact: "Aromatic 'cowboy cologne' shrub forming the backbone of coastal sage scrub habitat." },
  { id: "buckwheat", name: "California Buckwheat", sci: "Eriogonum fasciculatum", wiki: "Eriogonum_fasciculatum", emoji: "🌼", tier: 5, active: "both", eats: [], fact: "Drought-hardy native shrub whose pinkish-white flower clusters feed butterflies, native bees, and seed-eating birds." },
  { id: "toyon", name: "Toyon (Christmas Berry)", sci: "Heteromeles arbutifolia", wiki: "Heteromeles", emoji: "🍒", tier: 5, active: "both", eats: [], fact: "Native chaparral shrub whose bright red winter berries feed coyotes, gray foxes, opossums, and cedar waxwings." },
  { id: "black_sage", name: "Black Sage", sci: "Salvia mellifera", wiki: "Salvia_mellifera", emoji: "🪻", tier: 5, active: "both", eats: [], fact: "Fragrant native sage whose pale lavender flower whorls attract hummingbirds, bumblebees, and butterflies." },
  { id: "white_sage", name: "White Sage", sci: "Salvia apiana", wiki: "Salvia_apiana", emoji: "🌿", tier: 5, cool: true, active: "both", eats: [], fact: "Silvery-white aromatic shrub with tall flower stalks pollinated heavily by large carpenter bees." },
  { id: "laurel_sumac", name: "Laurel Sumac", sci: "Malosma laurina", wiki: "Malosma_laurina", emoji: "🌱", tier: 5, active: "both", eats: [], fact: "Taco-shaped leathery leaves deep-rooted enough to resprout rapidly after Southern California wildfires." },
  { id: "lemonade_berry", name: "Lemonade Berry", sci: "Rhus integrifolia", wiki: "Rhus_integrifolia", emoji: "🍋", tier: 5, active: "both", eats: [], fact: "Evergreen chaparral shrub producing tart, sticky red berries eaten by birds and small mammals." },
  { id: "poison_oak", name: "Western Poison Oak", sci: "Toxicodendron diversilobum", wiki: "Toxicodendron_diversilobum", emoji: "🍂", tier: 5, active: "both", eats: [], fact: "Causes an itchy rash in humans, yet deer browse its leaves harmlessly and birds eat its white winter berries." },
  { id: "prickly_pear", name: "Coastal Prickly Pear", sci: "Opuntia littoralis", wiki: "Opuntia_littoralis", emoji: "🌵", tier: 5, cool: true, active: "both", eats: [], fact: "Native cactus providing critical nesting shelter for the rare Cactus Wren and sweet purple fruit for wildlife." },

  // TIER 5 — WILDFLOWERS, GRASSES & INVASIVE WEEDS
  { id: "milkweed", name: "Narrowleaf Milkweed", sci: "Asclepias fascicularis", wiki: "Asclepias_fascicularis", emoji: "🌱", tier: 5, cool: true, active: "both", eats: [], fact: "Essential native host plant required by Monarch butterfly caterpillars; contains cardiac glycosides for defense." },
  { id: "monkeyflower", name: "Sticky Monkeyflower", sci: "Diplacus aurantiacus", wiki: "Diplacus_aurantiacus", emoji: "🌺", tier: 5, active: "both", eats: [], fact: "Bright orange tubular blooms tailored for Anna's and Allen's hummingbirds." },
  { id: "fuchsia", name: "California Fuchsia", sci: "Epilobium canum", wiki: "Epilobium_canum", emoji: "🌺", tier: 5, active: "both", eats: [], fact: "Late-summer scarlet trumpet flowers providing vital nectar when most other canyon plants are dormant." },
  { id: "poppy", name: "California Poppy", sci: "Eschscholzia californica", wiki: "Eschscholzia_californica", emoji: "🌼", tier: 5, active: "day", eats: [], fact: "California's state flower; opens its petals in daytime sunlight and closes up at night." },
  { id: "needlegrass", name: "Purple Needlegrass", sci: "Stipa pulchra", wiki: "Nassella_pulchra", emoji: "🌾", tier: 5, active: "both", eats: [], fact: "California's official state grass; deep 20-foot roots stabilize hillsides and feed deer, rabbits, and harvester ants." },
  { id: "mustard", name: "Black Mustard", sci: "Brassica nigra", wiki: "Brassica_nigra", emoji: "🌻", tier: 5, invasive: true, active: "both", eats: [], fact: "Aggressive invasive weed that crowds out native wildflowers and dries into dense wildfire fuel every summer." },
  { id: "arundo", name: "Giant Reed (Arundo)", sci: "Arundo donax", wiki: "Arundo_donax", emoji: "🎋", tier: 5, invasive: true, active: "both", eats: [], fact: "Bamboo-like invasive grass that chokes creek beds, consumes huge amounts of water, and displaces native willows." },
  { id: "tree_tobacco", name: "Tree Tobacco", sci: "Nicotiana glauca", wiki: "Nicotiana_glauca", emoji: "🌿", tier: 5, invasive: true, active: "both", eats: [], fact: "Non-native South American shrub with yellow tubular flowers that invades disturbed canyon soils." },
  { id: "artichoke_thistle", name: "Artichoke Thistle", sci: "Cynara cardunculus", wiki: "Cynara_cardunculus", emoji: "🪻", tier: 5, invasive: true, active: "both", eats: [], fact: "Spiny invasive weed aggressively targeted by OC Parks restoration crews across Riley's grasslands." },

  // TIER 6 — DECOMPOSERS, FUNGI & MICROBES
  { id: "vulture", name: "Turkey Vulture", sci: "Cathartes aura", wiki: "Turkey_vulture", emoji: "🦅", tier: 6, active: "day", eats: ["mule_deer", "coyote", "opossum", "cottontail", "skunk"], fact: "Daytime soaring sanitation crew; locates carrion by smell and neutralizes pathogens in its stomach." },
  { id: "earthworm", name: "Earthworms & Pillbugs", sci: "Lumbricina / Armadillidiidae", wiki: "Earthworm", emoji: "🪱", tier: 6, active: "night", eats: ["oak", "sycamore", "cottonwood", "willow", "needlegrass"], fact: "Shred fallen oak, sycamore, and cottonwood leaves into rich organic humus." },
  { id: "fungi", name: "Mycorrhizal Fungi", sci: "Fungi", wiki: "Mycorrhiza", emoji: "🍄", tier: 6, active: "both", eats: ["oak", "sycamore", "sagebrush", "walnut", "laurel_sumac"], fact: "Underground fungal networks break down dead wood and trade water and minerals with native plant roots." },
  { id: "bacteria", name: "Soil Bacteria & Microbes", sci: "Bacteria / Protozoa", wiki: "Soil_microbiology", emoji: "🦠", tier: 6, active: "both", eats: ["oak", "sycamore", "mustard", "arundo", "artichoke_thistle", "earthworm"], fact: "Microscopic decomposers converting organic matter back into plant-ready nitrogen." },

  // LEFT SIDE — ECTOPARASITES & PARASITOIDS
  { id: "tick", name: "W. Black-legged Tick", sci: "Ixodes pacificus", wiki: "Ixodes_pacificus", emoji: "🕷️", side: "left", active: "both", hosts: ["mule_deer", "coyote", "opossum", "fence_lizard", "humans"], fact: "External blood-feeding arachnid attaching to passing mammals, lizards, and hikers." },
  { id: "fleas", name: "Fleas & Mites", sci: "Siphonaptera / Acari", wiki: "Flea", emoji: "🦟", side: "left", active: "both", hosts: ["opossum", "ground_squirrel", "cottontail", "bobcat", "gray_fox", "bat", "skunk"], fact: "External parasites living in mammal fur and woodrat stick nests." },
  { id: "mosquito", name: "Mosquitoes", sci: "Culicidae", wiki: "Mosquito", emoji: "🦟", side: "left", active: "night", hosts: ["mule_deer", "humans", "opossum", "quail", "hummingbird"], fact: "Most active at dusk and night near stagnant creek pockets; females require blood meals." },
  { id: "cowbird", name: "Brown-headed Cowbird", sci: "Molothrus ater", wiki: "Brown-headed_cowbird", emoji: "🐦", side: "left", invasive: true, active: "day", hosts: ["quail", "gnatcatcher", "cactus_wren"], fact: "Daytime brood parasite that lays eggs in native songbird nests (including threatened gnatcatchers) so host parents raise its chicks." },

  // RIGHT SIDE — ENDOPARASITES & PARASITIC PLANTS
  { id: "mistletoe", name: "Oak Mistletoe", sci: "Phoradendron villosum", wiki: "Phoradendron_leucarpum", emoji: "🌿", side: "right", active: "both", hosts: ["oak", "sycamore", "cottonwood"], fact: "Hemiparasitic plant in oak and sycamore branches tapping tree sap for water while producing bird berries." },
  { id: "dodder", name: "California Dodder", sci: "Cuscuta californica", wiki: "Cuscuta_californica", emoji: "🧶", side: "right", active: "both", hosts: ["sagebrush", "buckwheat", "laurel_sumac", "lemonade_berry"], fact: "Rootless orange 'witch's hair' vine that wraps around shrubs and siphons nutrients." },
  { id: "toxoplasma", name: "Toxoplasma gondii", sci: "Toxoplasma gondii", wiki: "Toxoplasma_gondii", emoji: "🦠", side: "right", invasive: true, active: "both", hosts: ["bobcat", "mountain_lion", "woodrat", "opossum"], fact: "Single-celled parasite spread through feline feces that alters rodent behavior." },
  { id: "tapeworm", name: "Tapeworms & Roundworms", sci: "Cestoda / Nematoda", wiki: "Cestoda", emoji: "🪱", side: "right", active: "both", hosts: ["coyote", "bobcat", "mountain_lion", "raccoon", "cottontail", "skunk"], fact: "Internal intestinal parasites transmitted up the food chain when predators eat prey." }
];

const speciesMap = new Map(SPECIES.map(s => [s.id, s]));
let selectedId = null;
let currentFilter = "all";

function init() {
  const tiersContainer = document.getElementById("tiers-container");
  if (!tiersContainer) return;

  TIERS.forEach(t => {
    const box = document.createElement("section");
    box.className = "tier-box";
    box.innerHTML = `<div class="tier-header"><h2>${t.title}</h2><span>${t.desc}</span></div><div class="cards-row" id="tier-row-${t.id}"></div>`;
    tiersContainer.appendChild(box);
  });

  SPECIES.forEach(sp => {
    const card = createCard(sp);
    if (sp.side === "left") document.getElementById("left-parasites")?.appendChild(card);
    else if (sp.side === "right") document.getElementById("right-parasites")?.appendChild(card);
    else document.getElementById(`tier-row-${sp.tier}`)?.appendChild(card);
    fetchWikiThumb(sp);
  });

  setupControls();
  applyFilter();
  window.addEventListener("resize", drawLines);
  setTimeout(drawLines, 150);
}

function createCard(sp) {
  const el = document.createElement("div");
  el.className = `node-card ${sp.cool ? "cool" : ""} ${sp.invasive ? "invasive" : ""}`;
  el.id = `card-${sp.id}`;
  el.dataset.id = sp.id;
  const badges = (sp.cool ? `<span class="badge badge-cool">★ Standout</span>` : "") +
                 (sp.invasive ? `<span class="badge badge-invasive">⚠ Invasive</span>` : "");
  el.innerHTML = `<div class="thumb-wrap" id="thumb-${sp.id}">${sp.emoji}</div><div><div class="node-name">${sp.name}</div><div class="node-sci">${sp.sci}</div>${badges ? `<div class="badges">${badges}</div>` : ""}</div>`;
  el.addEventListener("click", () => selectSpecies(sp.id));
  return el;
}

async function fetchWikiThumb(sp) {
  if (!sp.wiki) return;
  try {
    const api = "https://" + "en.wikipedia.org/w/api.php?action=query&prop=pageimages&format=json&piprop=thumbnail&pithumbsize=200&redirects=1&origin=*&titles=" + encodeURIComponent(sp.wiki);
    const res = await fetch(api);
    if (!res.ok) return;
    const data = await res.json();
    const pages = data.query && data.query.pages;
    if (!pages) return;
    const page = Object.values(pages)[0];
    if (page && page.thumbnail && page.thumbnail.source) {
      sp.imgUrl = page.thumbnail.source;
      const thumbEl = document.getElementById("thumb-" + sp.id);
      if (thumbEl) thumbEl.innerHTML = `<img src="${sp.imgUrl}" alt="${sp.name}" loading="lazy" />`;
      if (selectedId === sp.id) {
        const rel = getRelations(sp.id);
        updateInfoPanel(sp, rel.predators, rel.prey, rel.parasiteLinks);
      }
    }
  } catch (e) {}
}

function getRelations(id) {
  const sp = speciesMap.get(id);
  const predators = [];
  const prey = sp && sp.eats ? [...sp.eats] : [];
  const parasiteLinks = sp && sp.hosts ? [...sp.hosts] : [];
  SPECIES.forEach(other => {
    if (other.eats && other.eats.includes(id)) predators.push(other.id);
    if (other.hosts && other.hosts.includes(id)) parasiteLinks.push(other.id);
  });
  return { predators, prey, parasiteLinks };
}

function selectSpecies(id) {
  if (selectedId === id) return clearSelection();
  selectedId = id;
  const sp = speciesMap.get(id);
  const { predators, prey, parasiteLinks } = getRelations(id);

  document.querySelectorAll(".node-card").forEach(card => {
    const cid = card.dataset.id;
    card.classList.remove("selected", "rel-predator", "rel-prey", "rel-parasite", "dimmed");
    if (cid === id) card.classList.add("selected");
    else if (predators.includes(cid)) card.classList.add("rel-predator");
    else if (prey.includes(cid)) card.classList.add("rel-prey");
    else if (parasiteLinks.includes(cid)) card.classList.add("rel-parasite");
    else card.classList.add("dimmed");
  });

  updateInfoPanel(sp, predators, prey, parasiteLinks);
  drawLines();
}

function clearSelection() {
  selectedId = null;
  document.querySelectorAll(".node-card").forEach(c => {
    c.classList.remove("selected", "rel-predator", "rel-prey", "rel-parasite", "dimmed");
  });
  document.getElementById("info-panel")?.classList.remove("open");
  applyFilter();
}

function updateInfoPanel(sp, predators = [], prey = [], parasiteLinks = []) {
  const panel = document.getElementById("info-panel");
  if (!panel || !sp) return;

  document.getElementById("panel-img").innerHTML = sp.imgUrl ? `<img src="${sp.imgUrl}" alt="${sp.name}" />` : sp.emoji;
  document.getElementById("panel-name").textContent = sp.name;
  document.getElementById("panel-sci").textContent = sp.sci;
  document.getElementById("panel-badges").innerHTML =
    (sp.cool ? `<span class="badge badge-cool">★ Standout</span>` : "") +
    (sp.invasive ? `<span class="badge badge-invasive">⚠ Invasive</span>` : "");
  document.getElementById("panel-fact").textContent = sp.fact;

  const wikiLink = document.getElementById("panel-wiki");
  if (wikiLink) {
    if (sp.wiki) {
      wikiLink.href = "https://" + "en.wikipedia.org/wiki/" + encodeURIComponent(sp.wiki);
      wikiLink.style.display = "inline-block";
    } else {
      wikiLink.style.display = "none";
    }
  }

  const names = ids => ids.map(i => speciesMap.get(i)?.name).filter(Boolean).join(", ") || "None listed";
  document.getElementById("panel-links").innerHTML = sp.side
    ? `<div><strong style="color:#d8b4fe;">Hosts:</strong> ${names(parasiteLinks)}</div>`
    : `<div><strong style="color:#fda4af;">Eaten by:</strong> ${names(predators)}</div><div><strong style="color:#6ee7b7;">Eats / Pollinates:</strong> ${names(prey)}</div>${parasiteLinks.length ? `<div><strong style="color:#d8b4fe;">Parasites:</strong> ${names(parasiteLinks)}</div>` : ""}`;
  panel.classList.add("open");
}

function drawLines() {
  const svg = document.getElementById("lines-svg");
  const wrapper = document.getElementById("web-wrapper");
  if (!svg || !wrapper) return;
  const wrapRect = wrapper.getBoundingClientRect();
  svg.innerHTML = "";
  if (!selectedId) return;

  const selCard = document.getElementById("card-" + selectedId);
  if (!selCard) return;
  const r1 = selCard.getBoundingClientRect();
  const x1 = r1.left - wrapRect.left + r1.width / 2;
  const y1 = r1.top - wrapRect.top + r1.height / 2;
  const { predators, prey, parasiteLinks } = getRelations(selectedId);
  const svgNS = "http://" + "www.w3.org/2000/svg";

  const connect = (ids, color, dashed) => {
    ids.forEach(tid => {
      const tCard = document.getElementById("card-" + tid);
      if (!tCard) return;
      const r2 = tCard.getBoundingClientRect();
      const x2 = r2.left - wrapRect.left + r2.width / 2;
      const y2 = r2.top - wrapRect.top + r2.height / 2;
      const path = document.createElementNS(svgNS, "path");
      path.setAttribute("d", `M ${x1} ${y1} C ${x1} ${(y1 + y2) / 2}, ${x2} ${(y1 + y2) / 2}, ${x2} ${y2}`);
      path.setAttribute("stroke", color);
      path.setAttribute("stroke-width", "2.5");
      path.setAttribute("fill", "none");
      if (dashed) path.setAttribute("stroke-dasharray", "6,5");
      svg.appendChild(path);
    });
  };

  connect(predators, "#f43f5e", false);
  connect(prey, "#10b981", false);
  connect(parasiteLinks, "#a855f7", true);
}

function applyFilter() {
  const searchInput = document.getElementById("search-input");
  const q = searchInput ? searchInput.value.toLowerCase().trim() : "";
  let activeCount = 0;

  document.querySelectorAll(".node-card").forEach(card => {
    const sp = speciesMap.get(card.dataset.id);
    if (!sp) return;
    const matchSearch = !q || sp.name.toLowerCase().includes(q) || sp.sci.toLowerCase().includes(q);
    let matchBtn = true;
    if (currentFilter === "cool") matchBtn = !!sp.cool;
    else if (currentFilter === "invasive") matchBtn = !!sp.invasive;
    else if (currentFilter === "day") matchBtn = sp.active === "day" || sp.active === "both";
    else if (currentFilter === "night") matchBtn = sp.active === "night" || sp.active === "both";

    card.style.display = matchSearch ? "" : "none";
    if (matchSearch && matchBtn) activeCount++;
    if (!selectedId) card.classList.toggle("dimmed", !matchBtn);
  });

  const subtitle = document.querySelector("header p");
  if (subtitle) {
    subtitle.textContent = `Coto de Caza, CA • Showing ${activeCount} of ${SPECIES.length} organisms • Click any card to trace food web`;
  }
  drawLines();
}

function setupControls() {
  document.getElementById("search-input")?.addEventListener("input", applyFilter);
  document.getElementById("btn-reset")?.addEventListener("click", clearSelection);
  document.getElementById("close-panel")?.addEventListener("click", clearSelection);

  const filterButtons = [
    { id: "btn-all", type: "all", activeClass: "active" },
    { id: "btn-day", type: "day", activeClass: "active-day" },
    { id: "btn-night", type: "night", activeClass: "active-night" },
    { id: "btn-cool", type: "cool", activeClass: "active-cool" },
    { id: "btn-invasive", type: "invasive", activeClass: "active-invasive" }
  ];

  filterButtons.forEach(item => {
    const btn = document.getElementById(item.id);
    if (!btn) return;
    btn.addEventListener("click", () => {
      currentFilter = item.type;
      filterButtons.forEach(other => {
        document.getElementById(other.id)?.classList.remove("active", "active-day", "active-night", "active-cool", "active-invasive");
      });
      btn.classList.add(item.activeClass);
      if (selectedId) clearSelection();
      else applyFilter();
    });
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}
