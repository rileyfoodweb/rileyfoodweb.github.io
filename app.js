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
  { id: "mountain_lion", name: "Mountain Lion", sci: "Puma concolor", wiki: "Cougar", emoji: "🐆", tier: 1, cool: true, eats: ["mule_deer", "coyote", "opossum", "raccoon"], fact: "Elusive apex predator of the Santa Ana foothills; capable of leaping 15 ft vertically and hunting primarily mule deer at night." },
  { id: "humans", name: "Humans (Community)", sci: "Homo sapiens", wiki: "Human", emoji: "🥾", tier: 1, eats: [], fact: "Rangers and volunteers restore native plants, while nearby Coto de Caza roads, rodenticides, and pet food impact wildlife across tiers." },

  // TIER 2
  { id: "coyote", name: "Coyote", sci: "Canis latrans", wiki: "Coyote", emoji: "🐺", tier: 2, eats: ["opossum", "cottontail", "ground_squirrel", "rattlesnake", "quail", "toyon", "elderberry", "prickly_pear"], fact: "Adaptable canyon predator that keeps rodent and rabbit populations balanced and eats fallen berries and prickly pear fruit." },
  { id: "bobcat", name: "Bobcat", sci: "Lynx rufus", wiki: "Bobcat", emoji: "🐈", tier: 2, eats: ["cottontail", "ground_squirrel", "woodrat", "quail", "opossum"], fact: "Stealthy solitary feline patrolling Riley's oak woodlands and coastal sage scrub at dawn and dusk." },
  { id: "gray_fox", name: "Gray Fox", sci: "Urocyon cinereoargenteus", wiki: "Gray_fox", emoji: "🦊", tier: 2, eats: ["cottontail", "woodrat", "beetles", "toyon", "oak", "elderberry", "lemonade_berry"], fact: "Only North American canine that climbs trees using semi-retractable claws to escape coyotes or reach berries." },
  { id: "great_horned_owl", name: "Great Horned Owl", sci: "Bubo virginianus", wiki: "Great_horned_owl", emoji: "🦉", tier: 2, cool: true, eats: ["opossum", "cottontail", "woodrat", "rattlesnake", "ground_squirrel"], fact: "Silent nocturnal raptor with serrated wing feathers and massive talon grip force." },
  { id: "red_tailed_hawk", name: "Red-tailed Hawk", sci: "Buteo jamaicensis", wiki: "Red-tailed_hawk", emoji: "🦅", tier: 2, eats: ["ground_squirrel", "cottontail", "gopher_snake", "fence_lizard"], fact: "Soars above Riley's grassy hillsides scanning with eyesight 8 times sharper than a human's." },

  // TIER 3
  { id: "opossum", name: "Virginia Opossum", sci: "Didelphis virginiana", wiki: "Virginia_opossum", emoji: "🐀", tier: 3, cool: true, invasive: true, eats: ["snails", "beetles", "rattlesnake", "treefrog", "toyon", "oak", "elderberry", "prickly_pear"], fact: "North America's only marsupial (introduced to CA ~1910). Packs 50 teeth, a prehensile tail, and venom-neutralizing blood peptides." },
  { id: "raccoon", name: "Northern Raccoon", sci: "Procyon lotor", wiki: "Raccoon", emoji: "🦝", tier: 3, eats: ["treefrog", "snails", "beetles", "oak", "toyon", "elderberry"], fact: "Uses dexterous front paws to forage along Riley's seasonal creeks for amphibians, acorns, and berries." },
  { id: "rattlesnake", name: "S. Pacific Rattlesnake", sci: "Crotalus helleri", wiki: "Crotalus_helleri", emoji: "🐍", tier: 3, cool: true, eats: ["ground_squirrel", "woodrat", "cottontail", "fence_lizard"], fact: "Venomous pit viper that uses heat-sensing facial pits to strike warm-blooded rodents in total darkness." },
  { id: "kingsnake", name: "California Kingsnake", sci: "Lampropeltis californiae", wiki: "California_kingsnake", emoji: "🐍", tier: 3, eats: ["rattlesnake", "gopher_snake", "fence_lizard", "woodrat"], fact: "Non-venomous constrictor naturally immune to rattlesnake venom—famous for eating rattlesnakes whole." },
  { id: "gopher_snake", name: "San Diego Gopher Snake", sci: "Pituophis catenifer", wiki: "Pituophis_catenifer", emoji: "🐍", tier: 3, eats: ["ground_squirrel", "woodrat", "quail"], fact: "Mimics a rattlesnake by flattening its head and hissing loudly when threatened, though harmless." },
  { id: "roadrunner", name: "Greater Roadrunner", sci: "Geococcyx californianus", wiki: "Greater_roadrunner", emoji: "🐦", tier: 3, eats: ["fence_lizard", "horned_lizard", "rattlesnake", "beetles"], fact: "Sprint-hunting cuckoo capable of running 20 mph and killing small rattlesnakes." },
  { id: "horned_lizard", name: "Coast Horned Lizard", sci: "Phrynosoma blainvillii", wiki: "Blainville's_horned_lizard", emoji: "🦎", tier: 3, cool: true, eats: ["harvester_ant", "beetles"], fact: "Camouflaged 'horny toad' that eats native harvester ants and can squirt blood from its eyes." },
  { id: "fence_lizard", name: "Western Fence Lizard", sci: "Sceloporus occidentalis", wiki: "Western_fence_lizard", emoji: "🦎", tier: 3, eats: ["beetles", "harvester_ant", "spiders", "tick"], fact: "A protein in its blood kills Lyme disease bacteria inside feeding ticks." },
  { id: "newt", name: "Coast Range Newt", sci: "Taricha torosa", wiki: "Coast_Range_newt", emoji: "🦎", tier: 3, cool: true, eats: ["snails", "beetles", "earthworm"], fact: "Secretes potent tetrodotoxin through its skin and flashes a bright orange belly when threatened." },
  { id: "treefrog", name: "Baja CA Treefrog", sci: "Pseudacris hypochondriaca", wiki: "Baja_California_treefrog", emoji: "🐸", tier: 3, eats: ["beetles", "spiders", "mosquito"], fact: "Produces the classic 'ribbit' chorus around Riley's creeks after winter rains." },

  // TIER 4
  { id: "mule_deer", name: "California Mule Deer", sci: "Odocoileus hemionus", wiki: "Mule_deer", emoji: "🦌", tier: 4, eats: ["oak", "sagebrush", "buckwheat", "toyon", "needlegrass", "willow", "laurel_sumac", "lemonade_berry", "poison_oak"], fact: "Largest herbivore at Riley; browsers on native shrubs, acorns, willow shoots, and poison oak leaves." },
  { id: "cottontail", name: "Desert Cottontail", sci: "Sylvilagus audubonii", wiki: "Desert_cottontail", emoji: "🐇", tier: 4, eats: ["needlegrass", "sagebrush", "buckwheat", "mustard", "monkeyflower", "poppy"], fact: "Feeds at dawn and dusk near dense coastal sage scrub and prickly pear for quick cover." },
  { id: "ground_squirrel", name: "CA Ground Squirrel", sci: "Otospermophilus beecheyi", wiki: "California_ground_squirrel", emoji: "🐿️", tier: 4, eats: ["oak", "walnut", "needlegrass", "buckwheat", "toyon", "prickly_pear", "poppy"], fact: "Chews shed rattlesnake skin and smears it on its fur to mask its scent." },
  { id: "fox_squirrel", name: "Eastern Fox Squirrel", sci: "Sciurus niger", wiki: "Fox_squirrel", emoji: "🐿️", tier: 4, invasive: true, eats: ["oak", "walnut", "sycamore", "toyon", "elderberry"], fact: "Introduced tree squirrel that outcompetes native Western gray squirrels for acorns and walnuts." },
  { id: "woodrat", name: "Big-eared Woodrat", sci: "Neotoma macrotis", wiki: "Big-eared_woodrat", emoji: "🐭", tier: 4, eats: ["oak", "walnut", "toyon", "sagebrush", "laurel_sumac", "prickly_pear", "poison_oak"], fact: "Builds large multi-chambered stick lodges under coast live oaks and prickly pear patches." },
  { id: "quail", name: "California Quail", sci: "Callipepla californica", wiki: "California_quail", emoji: "🐦", tier: 4, eats: ["buckwheat", "needlegrass", "oak", "beetles", "poppy", "elderberry", "lemonade_berry"], fact: "California's state bird; travels in social coveys along brushy trails eating seeds and berries." },
  { id: "hummingbird", name: "Anna's Hummingbird", sci: "Calypte anna", wiki: "Anna's_hummingbird", emoji: "🐦", tier: 4, cool: true, eats: ["monkeyflower", "fuchsia", "black_sage", "white_sage", "beetles"], fact: "Year-round resident pollinator drawn to red and orange tubular blooms like California fuchsia and monkeyflower." },
  { id: "monarch", name: "Monarch Butterfly", sci: "Danaus plexippus", wiki: "Monarch_butterfly", emoji: "🦋", tier: 4, cool: true, eats: ["milkweed", "buckwheat", "white_sage", "black_sage", "willow"], fact: "Supported by Riley's butterfly gardens; caterpillars eat toxic milkweed for defense." },
  { id: "tarantula_hawk", name: "Tarantula Hawk Wasp", sci: "Pepsis spp.", wiki: "Tarantula_hawk", emoji: "🐝", tier: 4, cool: true, eats: ["milkweed", "buckwheat", "white_sage", "spiders"], fact: "Adults drink flower nectar, while females paralyze tarantulas as hosts for their larvae." },
  { id: "harvester_ant", name: "Native Harvester Ant", sci: "Pogonomyrmex spp.", wiki: "Pogonomyrmex", emoji: "🐜", tier: 4, eats: ["needlegrass", "buckwheat", "poppy", "white_sage"], fact: "Essential native seed-harvester required for Coast Horned Lizards to survive." },
  { id: "argentine_ant", name: "Argentine Ant", sci: "Linepithema humile", wiki: "Argentine_ant", emoji: "🐜", tier: 4, invasive: true, eats: ["buckwheat", "toyon", "elderberry"], fact: "Invasive super-colony ant that wipes out native harvester ants, starving Coast Horned Lizards." },
  { id: "beetles", name: "Beetles & Native Bees", sci: "Coleoptera / Apoidea", wiki: "Beetle", emoji: "🪲", tier: 4, eats: ["oak", "sagebrush", "buckwheat", "sycamore", "willow", "white_sage", "black_sage", "monkeyflower", "poppy", "fuchsia"], fact: "Pollinate native wildflowers and sages while serving as core food for lizards, frogs, and birds." },
  { id: "snails", name: "Garden & Native Snails", sci: "Gastropoda", wiki: "Snail", emoji: "🐌", tier: 4, eats: ["needlegrass", "mustard", "sycamore", "willow", "cottonwood"], fact: "Emerge on damp nights and winter rains, feeding Virginia opossums and newts." },
  { id: "spiders", name: "Tarantulas & Wolf Spiders", sci: "Aphonopelma / Lycosidae", wiki: "Tarantula", emoji: "🕷️", tier: 4, eats: ["beetles", "harvester_ant"], fact: "Ambush invertebrate predators hiding in silk-lined burrows along dry slopes." },

  // TIER 5 — TREES & RIPARIAN PLANTS
  { id: "oak", name: "Coast Live Oak", sci: "Quercus agrifolia", wiki: "Quercus_agrifolia", emoji: "🌳", tier: 5, cool: true, eats: [], fact: "Keystone evergreen oak of Riley's canyons; produces acorns and leaf litter supporting over 300 wildlife species." },
  { id: "sycamore", name: "Western Sycamore", sci: "Platanus racemosa", wiki: "Platanus_racemosa", emoji: "🌳", tier: 5, eats: [], fact: "Gnarled riparian tree lining Riley's creek beds, providing nesting cavities for owls, woodpeckers, and bats." },
  { id: "cottonwood", name: "Fremont Cottonwood", sci: "Populus fremontii", wiki: "Populus_fremontii", emoji: "🌳", tier: 5, eats: [], fact: "Fast-growing creekside tree whose leaves turn bright yellow in autumn and shelter migrating songbirds." },
  { id: "willow", name: "Arroyo Willow", sci: "Salix lasiolepis", wiki: "Salix_lasiolepis", emoji: "🌿", tier: 5, eats: [], fact: "Stream-bank tree whose spring catkins provide vital early pollen for native bees and monarch butterflies." },
  { id: "elderberry", name: "Blue Elderberry", sci: "Sambucus mexicana", wiki: "Sambucus_cerulea", emoji: "🫐", tier: 5, eats: [], fact: "Large shrubby tree producing clusters of dark blue berries eaten by quail, coyotes, foxes, and songbirds." },
  { id: "walnut", name: "Southern CA Black Walnut", sci: "Juglans californica", wiki: "Juglans_californica", emoji: "🌰", tier: 5, cool: true, eats: [], fact: "Rare native foothill tree producing hard-shelled walnuts favored by squirrels, woodrats, and scrub-jays." },

  // TIER 5 — COASTAL SAGE SCRUB & CHAPARRAL SHRUBS
  { id: "sagebrush", name: "California Sagebrush", sci: "Artemisia californica", wiki: "Artemisia_californica", emoji: "🌿", tier: 5, eats: [], fact: "Aromatic 'cowboy cologne' shrub forming the backbone of coastal sage scrub habitat." },
  { id: "buckwheat", name: "California Buckwheat", sci: "Eriogonum fasciculatum", wiki: "Eriogonum_fasciculatum", emoji: "🌼", tier: 5, eats: [], fact: "Drought-hardy native shrub whose pinkish-white flower clusters feed butterflies, native bees, and seed-eating birds." },
  { id: "toyon", name: "Toyon (Christmas Berry)", sci: "Heteromeles arbutifolia", wiki: "Heteromeles", emoji: "🍒", tier: 5, eats: [], fact: "Native chaparral shrub whose bright red winter berries feed coyotes, gray foxes, opossums, and cedar waxwings." },
  { id: "black_sage", name: "Black Sage", sci: "Salvia mellifera", wiki: "Salvia_mellifera", emoji: "🪻", tier: 5, eats: [], fact: "Fragrant native sage whose pale lavender flower whorls attract hummingbirds, bumblebees, and butterflies." },
  { id: "white_sage", name: "White Sage", sci: "Salvia apiana", wiki: "Salvia_apiana", emoji: "🌿", tier: 5, cool: true, eats: [], fact: "Silvery-white aromatic shrub with tall flower stalks pollinated heavily by large carpenter bees." },
  { id: "laurel_sumac", name: "Laurel Sumac", sci: "Malosma laurina", wiki: "Malosma_laurina", emoji: "🌱", tier: 5, eats: [], fact: "Taco-shaped leathery leaves deep-rooted enough to resprout rapidly after Southern California wildfires." },
  { id: "lemonade_berry", name: "Lemonade Berry", sci: "Rhus integrifolia", wiki: "Rhus_integrifolia", emoji: "🍋", tier: 5, eats: [], fact: "Evergreen chaparral shrub producing tart, sticky red berries eaten by birds and small mammals." },
  { id: "poison_oak", name: "Western Poison Oak", sci: "Toxicodendron diversilobum", wiki: "Toxicodendron_diversilobum", emoji: "🍂", tier: 5, eats: [], fact: "Causes an itchy rash in humans, yet deer browse its leaves harmlessly and birds eat its white winter berries." },
  { id: "prickly_pear", name: "Coastal Prickly Pear", sci: "Opuntia littoralis", wiki: "Opuntia_littoralis", emoji: "🌵", tier: 5, cool: true, eats: [], fact: "Native cactus providing critical nesting shelter for the rare Cactus Wren and sweet purple fruit for wildlife." },

  // TIER 5 — WILDFLOWERS, GRASSES & INVASIVE WEEDS
  { id: "milkweed", name: "Narrowleaf Milkweed", sci: "Asclepias fascicularis", wiki: "Asclepias_fascicularis", emoji: "🌱", tier: 5, cool: true, eats: [], fact: "Essential native host plant required by Monarch butterfly caterpillars; contains cardiac glycosides for defense." },
  { id: "monkeyflower", name: "Sticky Monkeyflower", sci: "Diplacus aurantiacus", wiki: "Diplacus_aurantiacus", emoji: "🌺", tier: 5, eats: [], fact: "Bright orange tubular blooms tailored for Anna's and Allen's hummingbirds." },
  { id: "fuchsia", name: "California Fuchsia", sci: "Epilobium canum", wiki: "Epilobium_canum", emoji: "🌺", tier: 5, eats: [], fact: "Late-summer scarlet trumpet flowers providing vital nectar when most other canyon plants are dormant." },
  { id: "poppy", name: "California Poppy", sci: "Eschscholzia californica", wiki: "Eschscholzia_californica", emoji: "🌼", tier: 5, eats: [], fact: "California's state flower; blooms across Riley's sunny slopes after winter rains and feeds native pollen bees." },
  { id: "needlegrass", name: "Purple Needlegrass", sci: "Stipa pulchra", wiki: "Nassella_pulchra", emoji: "🌾", tier: 5, eats: [], fact: "California's official state grass; deep 20-foot roots stabilize hillsides and feed deer, rabbits, and harvester ants." },
  { id: "mustard", name: "Black Mustard", sci: "Brassica nigra", wiki: "Brassica_nigra", emoji: "🌻", tier: 5, invasive: true, eats: [], fact: "Aggressive invasive weed that crowds out native wildflowers and dries into dense wildfire fuel every summer." },
  { id: "arundo", name: "Giant Reed (Arundo)", sci: "Arundo donax", wiki: "Arundo_donax", emoji: "🎋", tier: 5, invasive: true, eats: [], fact: "Bamboo-like invasive grass that chokes creek beds, consumes huge amounts of water, and displaces native willows." },
  { id: "tree_tobacco", name: "Tree Tobacco", sci: "Nicotiana glauca", wiki: "Nicotiana_glauca", emoji: "🌿", tier: 5, invasive: true, eats: [], fact: "Non-native South American shrub with yellow tubular flowers that invades disturbed canyon soils." },
  { id: "artichoke_thistle", name: "Artichoke Thistle", sci: "Cynara cardunculus", wiki: "Cynara_cardunculus", emoji: "🪻", tier: 5, invasive: true, eats: [], fact: "Spiny invasive weed aggressively targeted by OC Parks restoration crews across Riley's grasslands." },

  // TIER 6 — DECOMPOSERS, FUNGI & MICROBES
  { id: "vulture", name: "Turkey Vulture", sci: "Cathartes aura", wiki: "Turkey_vulture", emoji: "🦅", tier: 6, eats: ["mule_deer", "coyote", "opossum", "cottontail"], fact: "Nature's sanitation crew; locates carrion by smell and neutralizes pathogens in its stomach." },
  { id: "earthworm", name: "Earthworms & Pillbugs", sci: "Lumbricina / Armadillidiidae", wiki: "Earthworm", emoji: "🪱", tier: 6, eats: ["oak", "sycamore", "cottonwood", "willow", "needlegrass"], fact: "Shred fallen oak, sycamore, and cottonwood leaves into rich organic humus." },
  { id: "fungi", name: "Mycorrhizal Fungi", sci: "Fungi", wiki: "Mycorrhiza", emoji: "🍄", tier: 6, eats: ["oak", "sycamore", "sagebrush", "walnut", "laurel_sumac"], fact: "Underground fungal networks break down dead wood and trade water and minerals with native plant roots." },
  { id: "bacteria", name: "Soil Bacteria & Microbes", sci: "Bacteria / Protozoa", wiki: "Soil_microbiology", emoji: "🦠", tier: 6, eats: ["oak", "sycamore", "mustard", "arundo", "artichoke_thistle", "earthworm"], fact: "Microscopic decomposers converting organic matter back into plant-ready nitrogen." },

  // LEFT SIDE — ECTOPARASITES & PARASITOIDS
  { id: "tick", name: "W. Black-legged Tick", sci: "Ixodes pacificus", wiki: "Ixodes_pacificus", emoji: "🕷️", side: "left", hosts: ["mule_deer", "coyote", "opossum", "fence_lizard", "humans"], fact: "External blood-feeding arachnid attaching to passing mammals, lizards, and hikers." },
  { id: "fleas", name: "Fleas & Mites", sci: "Siphonaptera / Acari", wiki: "Flea", emoji: "🦟", side: "left", hosts: ["opossum", "ground_squirrel", "cottontail", "bobcat", "gray_fox"], fact: "External parasites living in mammal fur and woodrat stick nests." },
  { id: "mosquito", name: "Mosquitoes", sci: "Culicidae", wiki: "Mosquito", emoji: "🦟", side: "left", hosts: ["mule_deer", "humans", "opossum", "quail", "hummingbird"], fact: "Breed in stagnant creek pockets; females require blood meals while males drink plant nectar." },
  { id: "cowbird", name: "Brown-headed Cowbird", sci: "Molothrus ater", wiki: "Brown-headed_cowbird", emoji: "🐦", side: "left", invasive: true, hosts: ["quail"], fact: "Brood parasite that lays eggs in native songbird nests so other birds raise its chicks." },

  // RIGHT SIDE — ENDOPARASITES & PARASITIC PLANTS
  { id: "mistletoe", name: "Oak Mistletoe", sci: "Phoradendron villosum", wiki: "Phoradendron_leucarpum", emoji: "🌿", side: "right", hosts: ["oak", "sycamore", "cottonwood"], fact: "Hemiparasitic plant in oak and sycamore branches tapping tree sap for water while producing bird berries." },
  { id: "dodder", name: "California Dodder", sci: "Cuscuta californica", wiki: "Cuscuta_californica", emoji: "🧶", side: "right", hosts: ["sagebrush", "buckwheat", "laurel_sumac", "lemonade_berry"], fact: "Rootless orange 'witch's hair' vine that wraps around shrubs and siphons nutrients." },
  { id: "toxoplasma", name: "Toxoplasma gondii", sci: "Toxoplasma gondii", wiki: "Toxoplasma_gondii", emoji: "🦠", side: "right", invasive: true, hosts: ["bobcat", "mountain_lion", "woodrat", "opossum"], fact: "Single-celled parasite spread through feline feces that alters rodent behavior." },
  { id: "tapeworm", name: "Tapeworms & Roundworms", sci: "Cestoda / Nematoda", wiki: "Cestoda", emoji: "🪱", side: "right", hosts: ["coyote", "bobcat", "mountain_lion", "raccoon", "cottontail"], fact: "Internal intestinal parasites transmitted up the food chain when predators eat prey." }
];
const speciesMap = new Map(SPECIES.map(s => [s.id, s]));
let selectedId = null;
let currentFilter = "all";

function init() {
  const tiersContainer = document.getElementById("tiers-container");
  TIERS.forEach(t => {
    const box = document.createElement("section");
    box.className = "tier-box";
    box.innerHTML = `<div class="tier-header"><h2>${t.title}</h2><span>${t.desc}</span></div><div class="cards-row" id="tier-row-${t.id}"></div>`;
    tiersContainer.appendChild(box);
  });

  SPECIES.forEach(sp => {
    const card = createCard(sp);
    if (sp.side === "left") document.getElementById("left-parasites").appendChild(card);
    else if (sp.side === "right") document.getElementById("right-parasites").appendChild(card);
    else document.getElementById(`tier-row-${sp.tier}`).appendChild(card);
    fetchWikiThumb(sp);
  });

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
  const prey = sp.eats ? [...sp.eats] : [];
  const parasiteLinks = sp.hosts ? [...sp.hosts] : [];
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
  document.querySelectorAll(".node-card").forEach(c => c.classList.remove("selected", "rel-predator", "rel-prey", "rel-parasite", "dimmed"));
  document.getElementById("info-panel").classList.remove("open");
  applyFilter();
}

function updateInfoPanel(sp, predators = [], prey = [], parasiteLinks = []) {
  document.getElementById("panel-img").innerHTML = sp.imgUrl ? `<img src="${sp.imgUrl}" alt="${sp.name}" />` : sp.emoji;
  document.getElementById("panel-name").textContent = sp.name;
  document.getElementById("panel-sci").textContent = sp.sci;
  document.getElementById("panel-badges").innerHTML = (sp.cool ? `<span class="badge badge-cool">★ Standout</span>` : "") + (sp.invasive ? `<span class="badge badge-invasive">⚠ Invasive</span>` : "");
  document.getElementById("panel-fact").textContent = sp.fact;

  const names = ids => ids.map(i => speciesMap.get(i)?.name).filter(Boolean).join(", ") || "None listed";
  document.getElementById("panel-links").innerHTML = sp.side
    ? `<div><strong style="color:#d8b4fe;">Hosts:</strong> ${names(parasiteLinks)}</div>`
    : `<div><strong style="color:#fda4af;">Eaten by:</strong> ${names(predators)}</div><div><strong style="color:#6ee7b7;">Eats / Pollinates:</strong> ${names(prey)}</div>${parasiteLinks.length ? `<div><strong style="color:#d8b4fe;">Parasites:</strong> ${names(parasiteLinks)}</div>` : ""}`;
  document.getElementById("info-panel").classList.add("open");
}

function drawLines() {
  const svg = document.getElementById("lines-svg");
  const wrapRect = document.getElementById("web-wrapper").getBoundingClientRect();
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
  const q = document.getElementById("search-input").value.toLowerCase().trim();
  document.querySelectorAll(".node-card").forEach(card => {
    const sp = speciesMap.get(card.dataset.id);
    const matchSearch = !q || sp.name.toLowerCase().includes(q) || sp.sci.toLowerCase().includes(q);
    const matchBtn = currentFilter === "all" || (currentFilter === "cool" && sp.cool) || (currentFilter === "invasive" && sp.invasive);
    card.style.display = matchSearch ? "" : "none";
    if (!selectedId) card.classList.toggle("dimmed", !matchBtn);
  });
  drawLines();
}

document.getElementById("search-input").addEventListener("input", applyFilter);
document.getElementById("btn-reset").addEventListener("click", clearSelection);
document.getElementById("close-panel").addEventListener("click", clearSelection);

["all", "cool", "invasive"].forEach(type => {
  document.getElementById("btn-" + type).addEventListener("click", () => {
    currentFilter = type;
    document.querySelectorAll(".controls button").forEach(b => b.classList.remove("active", "active-cool", "active-invasive"));
    document.getElementById("btn-" + type).classList.add(type === "all" ? "active" : "active-" + type);
    selectedId ? clearSelection() : applyFilter();
  });
});

init();
