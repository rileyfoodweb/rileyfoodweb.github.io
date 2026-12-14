const TIERS = [
  { id: 1, title: "Tier 1 — Apex Predators & Human Influence", desc: "Top of food chain & urban-wildland edge" },
  { id: 2, title: "Tier 2 — Mesocarnivores & Raptors", desc: "Medium predators & birds of prey" },
  { id: 3, title: "Tier 3 — Secondary Consumers & Omnivores", desc: "Insectivores, snakes, amphibians & scavengers" },
  { id: 4, title: "Tier 4 — Primary Consumers & Pollinators", desc: "Herbivores, seed-eaters & invertebrates" },
  { id: 5, title: "Tier 5 — Producers (Native & Invasive Plants)", desc: "Photosynthetic trees, shrubs & grasses" },
  { id: 6, title: "Tier 6 — Decomposers, Fungi & Microbes", desc: "Recyclers returning nutrients to soil" }
];

const SPECIES = [
  { id: "mountain_lion", name: "Mountain Lion", sci: "Puma concolor", wiki: "Cougar", emoji: "🐆", tier: 1, cool: true, eats: ["mule_deer", "coyote", "opossum", "raccoon"], fact: "Elusive apex predator of the Santa Ana foothills; capable of leaping 15 ft vertically and hunting primarily mule deer at night." },
  { id: "humans", name: "Humans (Community)", sci: "Homo sapiens", wiki: "Human", emoji: "🥾", tier: 1, eats: [], fact: "Rangers and volunteers restore habitat, while nearby Coto de Caza roads, rodenticides, and pet food impact wildlife across tiers." },

  { id: "coyote", name: "Coyote", sci: "Canis latrans", wiki: "Coyote", emoji: "🐺", tier: 2, eats: ["opossum", "cottontail", "ground_squirrel", "rattlesnake", "quail", "toyon"], fact: "Adaptable canyon predator that keeps rodent and rabbit populations balanced and hunts opossums at night." },
  { id: "bobcat", name: "Bobcat", sci: "Lynx rufus", wiki: "Bobcat", emoji: "🐈", tier: 2, eats: ["cottontail", "ground_squirrel", "woodrat", "quail", "opossum"], fact: "Stealthy solitary feline patrolling Riley's oak woodlands and coastal sage scrub at dawn and dusk." },
  { id: "gray_fox", name: "Gray Fox", sci: "Urocyon cinereoargenteus", wiki: "Gray_fox", emoji: "🦊", tier: 2, eats: ["cottontail", "woodrat", "beetles", "toyon", "oak"], fact: "Only North American canine that climbs trees using semi-retractable claws to escape coyotes or reach fruit." },
  { id: "great_horned_owl", name: "Great Horned Owl", sci: "Bubo virginianus", wiki: "Great_horned_owl", emoji: "🦉", tier: 2, cool: true, eats: ["opossum", "cottontail", "woodrat", "rattlesnake", "ground_squirrel"], fact: "Silent nocturnal raptor with serrated wing feathers and massive talon grip force." },
  { id: "red_tailed_hawk", name: "Red-tailed Hawk", sci: "Buteo jamaicensis", wiki: "Red-tailed_hawk", emoji: "🦅", tier: 2, eats: ["ground_squirrel", "cottontail", "gopher_snake", "fence_lizard"], fact: "Soars above Riley's grassy hillsides scanning with eyesight 8 times sharper than a human's." },

  { id: "opossum", name: "Virginia Opossum", sci: "Didelphis virginiana", wiki: "Virginia_opossum", emoji: "🐀", tier: 3, cool: true, invasive: true, eats: ["snails", "beetles", "rattlesnake", "treefrog", "toyon", "oak"], fact: "North America's only marsupial (introduced to CA ~1910). Packs 50 teeth, a prehensile tail, and venom-neutralizing blood peptides." },
  { id: "raccoon", name: "Northern Raccoon", sci: "Procyon lotor", wiki: "Raccoon", emoji: "🦝", tier: 3, eats: ["treefrog", "snails", "beetles", "oak", "toyon"], fact: "Uses dexterous front paws to forage along Riley's seasonal creeks for amphibians, acorns, and berries." },
  { id: "rattlesnake", name: "S. Pacific Rattlesnake", sci: "Crotalus helleri", wiki: "Crotalus_helleri", emoji: "🐍", tier: 3, cool: true, eats: ["ground_squirrel", "woodrat", "cottontail", "fence_lizard"], fact: "Venomous pit viper that uses heat-sensing facial pits to strike warm-blooded rodents in total darkness." },
  { id: "kingsnake", name: "California Kingsnake", sci: "Lampropeltis californiae", wiki: "California_kingsnake", emoji: "🐍", tier: 3, eats: ["rattlesnake", "gopher_snake", "fence_lizard", "woodrat"], fact: "Non-venomous constrictor naturally immune to rattlesnake venom—famous for eating rattlesnakes whole." },
  { id: "gopher_snake", name: "San Diego Gopher Snake", sci: "Pituophis catenifer", wiki: "Pituophis_catenifer", emoji: "🐍", tier: 3, eats: ["ground_squirrel", "woodrat", "quail"], fact: "Mimics a rattlesnake by flattening its head and hissing loudly when threatened, though harmless." },
  { id: "roadrunner", name: "Greater Roadrunner", sci: "Geococcyx californianus", wiki: "Greater_roadrunner", emoji: "🐦", tier: 3, eats: ["fence_lizard", "horned_lizard", "rattlesnake", "beetles"], fact: "Sprint-hunting cuckoo capable of running 20 mph and killing small rattlesnakes." },
  { id: "horned_lizard", name: "Coast Horned Lizard", sci: "Phrynosoma blainvillii", wiki: "Blainville's_horned_lizard", emoji: "🦎", tier: 3, cool: true, eats: ["harvester_ant", "beetles"], fact: "Camouflaged 'horny toad' that eats native harvester ants and can squirt blood from its eyes." },
  { id: "fence_lizard", name: "Western Fence Lizard", sci: "Sceloporus occidentalis", wiki: "Western_fence_lizard", emoji: "🦎", tier: 3, eats: ["beetles", "harvester_ant", "spiders", "tick"], fact: "A protein in its blood kills Lyme disease bacteria inside feeding ticks." },
  { id: "newt", name: "Coast Range Newt", sci: "Taricha torosa", wiki: "Coast_Range_newt", emoji: "🦎", tier: 3, cool: true, eats: ["snails", "beetles", "earthworm"], fact: "Secretes potent tetrodotoxin through its skin and flashes a bright orange belly when threatened." },
  { id: "treefrog", name: "Baja CA Treefrog", sci: "Pseudacris hypochondriaca", wiki: "Baja_California_treefrog", emoji: "🐸", tier: 3, eats: ["beetles", "spiders", "mosquito"], fact: "Produces the classic 'ribbit' chorus around Riley's creeks after winter rains." },
  { id: "mule_deer", name: "California Mule Deer", sci: "Odocoileus hemionus", wiki: "Mule_deer", emoji: "🦌", tier: 4, eats: ["oak", "sagebrush", "buckwheat", "toyon", "needlegrass"], fact: "Largest herbivore at Riley; relies on oversized ears to detect mountain lions and coyotes." },
  { id: "cottontail", name: "Desert Cottontail", sci: "Sylvilagus audubonii", wiki: "Desert_cottontail", emoji: "🐇", tier: 4, eats: ["needlegrass", "sagebrush", "buckwheat", "mustard"], fact: "Feeds at dawn and dusk near dense coastal sage scrub for quick cover." },
  { id: "ground_squirrel", name: "CA Ground Squirrel", sci: "Otospermophilus beecheyi", wiki: "California_ground_squirrel", emoji: "🐿️", tier: 4, eats: ["oak", "needlegrass", "buckwheat", "toyon"], fact: "Chews shed rattlesnake skin and smears it on its fur to mask its scent." },
  { id: "fox_squirrel", name: "Eastern Fox Squirrel", sci: "Sciurus niger", wiki: "Fox_squirrel", emoji: "🐿️", tier: 4, invasive: true, eats: ["oak", "sycamore", "toyon"], fact: "Introduced tree squirrel that outcompetes native Western gray squirrels for acorns." },
  { id: "woodrat", name: "Big-eared Woodrat", sci: "Neotoma macrotis", wiki: "Big-eared_woodrat", emoji: "🐭", tier: 4, eats: ["oak", "toyon", "sagebrush"], fact: "Builds large multi-chambered stick lodges under coast live oaks that also shelter lizards and snakes." },
  { id: "quail", name: "California Quail", sci: "Callipepla californica", wiki: "California_quail", emoji: "🐦", tier: 4, eats: ["buckwheat", "needlegrass", "oak", "beetles"], fact: "California's state bird; travels in social coveys along brushy trails." },
  { id: "monarch", name: "Monarch Butterfly", sci: "Danaus plexippus", wiki: "Monarch_butterfly", emoji: "🦋", tier: 4, cool: true, eats: ["milkweed", "buckwheat"], fact: "Supported by Riley's butterfly gardens; caterpillars eat toxic milkweed for defense." },
  { id: "tarantula_hawk", name: "Tarantula Hawk Wasp", sci: "Pepsis spp.", wiki: "Tarantula_hawk", emoji: "🐝", tier: 4, cool: true, eats: ["milkweed", "buckwheat", "spiders"], fact: "Adults drink flower nectar, while females paralyze tarantulas as hosts for their larvae." },
  { id: "harvester_ant", name: "Native Harvester Ant", sci: "Pogonomyrmex spp.", wiki: "Pogonomyrmex", emoji: "🐜", tier: 4, eats: ["needlegrass", "buckwheat"], fact: "Essential native seed-harvester required for Coast Horned Lizards to survive." },
  { id: "argentine_ant", name: "Argentine Ant", sci: "Linepithema humile", wiki: "Argentine_ant", emoji: "🐜", tier: 4, invasive: true, eats: ["buckwheat", "toyon"], fact: "Invasive super-colony ant that wipes out native harvester ants, starving Coast Horned Lizards." },
  { id: "beetles", name: "Beetles & Native Bees", sci: "Coleoptera / Apoidea", wiki: "Beetle", emoji: "🪲", tier: 4, eats: ["oak", "sagebrush", "buckwheat", "sycamore"], fact: "Pollinate native wildflowers while serving as core food for lizards, frogs, and birds." },
  { id: "snails", name: "Garden & Native Snails", sci: "Gastropoda", wiki: "Snail", emoji: "🐌", tier: 4, eats: ["needlegrass", "mustard", "sycamore"], fact: "Emerge on damp nights and winter rains, feeding Virginia opossums and newts." },
  { id: "spiders", name: "Tarantulas & Wolf Spiders", sci: "Aphonopelma / Lycosidae", wiki: "Tarantula", emoji: "🕷️", tier: 4, eats: ["beetles", "harvester_ant"], fact: "Ambush invertebrate predators hiding in silk-lined burrows along dry slopes." },

  { id: "oak", name: "Coast Live Oak", sci: "Quercus agrifolia", wiki: "Quercus_agrifolia", emoji: "🌳", tier: 5, eats: [], fact: "Keystone evergreen oak producing acorns and leaf litter supporting hundreds of species." },
  { id: "sycamore", name: "Western Sycamore", sci: "Platanus racemosa", wiki: "Platanus_racemosa", emoji: "🌳", tier: 5, eats: [], fact: "Riparian tree lining Riley's creek beds, providing nesting cavities for owls and woodpeckers." },
  { id: "sagebrush", name: "California Sagebrush", sci: "Artemisia californica", wiki: "Artemisia_californica", emoji: "🌿", tier: 5, eats: [], fact: "Aromatic 'cowboy cologne' shrub forming the backbone of coastal sage scrub." },
  { id: "buckwheat", name: "California Buckwheat", sci: "Eriogonum fasciculatum", wiki: "Eriogonum_fasciculatum", emoji: "🌼", tier: 5, eats: [], fact: "Drought-hardy shrub whose flower clusters feed butterflies, native bees, and birds." },
  { id: "toyon", name: "Toyon", sci: "Heteromeles arbutifolia", wiki: "Heteromeles", emoji: "🍒", tier: 5, eats: [], fact: "Native chaparral shrub whose bright red winter berries feed coyotes, gray foxes, and opossums." },
  { id: "milkweed", name: "Narrowleaf Milkweed", sci: "Asclepias fascicularis", wiki: "Asclepias_fascicularis", emoji: "🌱", tier: 5, eats: [], fact: "Essential native host plant required by Monarch butterfly caterpillars." },
  { id: "needlegrass", name: "Purple Needlegrass", sci: "Stipa pulchra", wiki: "Nassella_pulchra", emoji: "🌾", tier: 5, eats: [], fact: "California's state grass; deep roots stabilize hillsides and feed deer and rabbits." },
  { id: "mustard", name: "Black Mustard", sci: "Brassica nigra", wiki: "Brassica_nigra", emoji: "🌻", tier: 5, invasive: true, eats: [], fact: "Aggressive invasive weed that crowds out native wildflowers and creates dry wildfire fuel." },

  { id: "vulture", name: "Turkey Vulture", sci: "Cathartes aura", wiki: "Turkey_vulture", emoji: "🦅", tier: 6, eats: ["mule_deer", "coyote", "opossum", "cottontail"], fact: "Nature's sanitation crew; locates carrion by smell and neutralizes pathogens in its stomach." },
  { id: "earthworm", name: "Earthworms & Pillbugs", sci: "Lumbricina / Armadillidiidae", wiki: "Earthworm", emoji: "🪱", tier: 6, eats: ["oak", "sycamore", "needlegrass"], fact: "Shred fallen oak and sycamore leaves into rich organic humus." },
  { id: "fungi", name: "Mycorrhizal Fungi", sci: "Fungi", wiki: "Mycorrhiza", emoji: "🍄", tier: 6, eats: ["oak", "sycamore", "sagebrush"], fact: "Underground fungal networks break down dead wood and trade nutrients with oak roots." },
  { id: "bacteria", name: "Soil Bacteria & Microbes", sci: "Bacteria / Protozoa", wiki: "Soil_microbiology", emoji: "🦠", tier: 6, eats: ["oak", "sycamore", "mustard", "earthworm"], fact: "Microscopic decomposers converting organic matter back into plant-ready nitrogen." },

  { id: "tick", name: "W. Black-legged Tick", sci: "Ixodes pacificus", wiki: "Ixodes_pacificus", emoji: "🕷️", side: "left", hosts: ["mule_deer", "coyote", "opossum", "fence_lizard", "humans"], fact: "External blood-feeding arachnid attaching to passing mammals, lizards, and hikers." },
  { id: "fleas", name: "Fleas & Mites", sci: "Siphonaptera / Acari", wiki: "Flea", emoji: "🦟", side: "left", hosts: ["opossum", "ground_squirrel", "cottontail", "bobcat", "gray_fox"], fact: "External parasites living in mammal fur and woodrat stick nests." },
  { id: "mosquito", name: "Mosquitoes", sci: "Culicidae", wiki: "Mosquito", emoji: "🦟", side: "left", hosts: ["mule_deer", "humans", "opossum", "quail"], fact: "Breed in stagnant creek pockets; females require blood meals while males drink nectar." },
  { id: "cowbird", name: "Brown-headed Cowbird", sci: "Molothrus ater", wiki: "Brown-headed_cowbird", emoji: "🐦", side: "left", invasive: true, hosts: ["quail"], fact: "Brood parasite that lays eggs in native songbird nests so other birds raise its chicks." },

  { id: "mistletoe", name: "Oak Mistletoe", sci: "Phoradendron villosum", wiki: "Phoradendron_leucarpum", emoji: "🌿", side: "right", hosts: ["oak", "sycamore"], fact: "Hemiparasitic plant in oak branches tapping tree sap for water while producing bird berries." },
  { id: "dodder", name: "California Dodder", sci: "Cuscuta californica", wiki: "Cuscuta_californica", emoji: "🧶", side: "right", hosts: ["sagebrush", "buckwheat"], fact: "Rootless orange 'witch's hair' vine that wraps around shrubs and siphons nutrients." },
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
