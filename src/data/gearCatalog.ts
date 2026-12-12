export interface GearProduct {
  id: string;
  name: string;
  category: string;
  whyUseful: string;
  url: string;
  verifiedOn: string;
  matchSpecies?: string[];
  matchStates?: string[];
  priority: number;
}

const TAG = 'fieldseasonhq-20';
const amazonSearch = (keywords: string) =>
  `https://www.amazon.com/s?k=${encodeURIComponent(keywords)}&tag=${TAG}`;

export const GEAR_CATALOG: GearProduct[] = [
  {
    id: 'blaze-orange-vest-hat',
    name: 'Vortex Blaze Orange Vest and Hat Combo',
    category: 'Firearm Visibility',
    whyUseful: 'High-visibility hunter orange kit for firearm deer, elk, and upland seasons where minimum square-inch coverage rules apply.',
    url: `https://www.amazon.com/dp/B0DW3MXC12?tag=${TAG}`,
    verifiedOn: '2026-11-03',
    matchSpecies: ['deer', 'elk', 'pronghorn', 'antelope', 'bear', 'pheasant', 'quail', 'grouse', 'rabbit', 'hare', 'squirrel'],
    priority: 1
  },
  {
    id: 'all-game-tag-holder',
    name: 'Waterproof Carcass Tag Holder and Zip-Tie Kit',
    category: 'Tagging & Compliance',
    whyUseful: 'Keeps a harvest tag protected from rain, blood, and abrasion while keeping it accessible, with ties ready when physical attachment is required.',
    url: amazonSearch('waterproof hunting carcass tag holder zip tie kit game tag pouch'),
    verifiedOn: '2026-12-12',
    matchSpecies: ['deer', 'elk', 'moose', 'bear', 'turkey', 'duck', 'goose', 'geese', 'pheasant', 'quail', 'grouse', 'dove', 'squirrel', 'rabbit', 'hare', 'hog', 'alligator', 'pronghorn', 'antelope', 'rail', 'snipe', 'coot'],
    priority: 2
  },
  {
    id: 'western-quartering-game-bags',
    name: 'Breathable Synthetic Quartering Game Bags',
    category: 'Backcountry Field Care',
    whyUseful: 'Breathable synthetic bags hold separated meat during field dressing and pack-out while allowing airflow and helping keep it cleaner than improvised coverings.',
    url: amazonSearch('breathable synthetic elk quarter game bags reusable lightweight washable meat bags western big game'),
    verifiedOn: '2026-12-12',
    matchSpecies: ['deer', 'elk', 'moose', 'bear', 'pronghorn', 'antelope', 'hog'],
    priority: 3
  },
  {
    id: 'archery-rangefinder',
    name: 'Angle-Compensating Hunting Laser Rangefinder',
    category: 'Archery & Rifle Optics',
    whyUseful: 'Calculates true horizontal shoot-to distance on steep terrain and timber edges for clean archery and rifle shot placement.',
    url: amazonSearch('hunting laser rangefinder angle compensation'),
    verifiedOn: '2026-11-22',
    matchSpecies: ['deer', 'elk', 'moose', 'pronghorn', 'antelope', 'turkey', 'bear'],
    priority: 4
  },
  {
    id: 'western-bino-harness',
    name: 'Lightweight Bino Harness Chest Pack',
    category: 'Optics Carry',
    whyUseful: 'A chest harness keeps binoculars protected and quickly accessible while distributing carry weight and reducing the need to reach into a backpack during glassing or stalking.',
    url: amazonSearch('lightweight hunting bino harness chest pack binocular rangefinder pouch western big game'),
    verifiedOn: '2026-12-12',
    matchSpecies: ['deer', 'elk', 'moose', 'pronghorn', 'antelope', 'turkey', 'coyote'],
    priority: 5
  },
  {
    id: 'western-replaceable-blade-knife-kit',
    name: 'Replaceable-Blade Skinning Knife with Spare Blades',
    category: 'Field Dressing',
    whyUseful: 'A replaceable-blade knife keeps a sharp edge available while skinning, field-dressing, and breaking down big game without carrying a sharpening setup.',
    url: amazonSearch('replaceable blade skinning knife spare blades hunting Havalon Outdoor Edge RazorLite big game'),
    verifiedOn: '2026-12-12',
    matchSpecies: ['deer', 'elk', 'moose', 'bear', 'pronghorn', 'antelope', 'hog', 'javelina'],
    priority: 6
  },
  {
    id: 'all-game-red-green-headlamp',
    name: 'Red and Green-Mode Hunting Headlamp',
    category: 'Pre-Dawn Navigation',
    whyUseful: 'A hands-free headlamp helps hunters move to and from a stand, blind, or hunting area in darkness while preserving night vision and avoiding spooking game.',
    url: amazonSearch('red green mode hunting headlamp rechargeable low light head lamp'),
    verifiedOn: '2026-12-12',
    matchSpecies: ['deer', 'elk', 'moose', 'bear', 'turkey', 'duck', 'goose', 'geese', 'pheasant', 'quail', 'grouse', 'dove', 'squirrel', 'rabbit', 'hare', 'hog', 'alligator', 'pronghorn', 'antelope', 'rail', 'snipe', 'coot'],
    priority: 7
  },
  {
    id: 'all-game-trauma-first-aid-kit',
    name: 'Compact Field First-Aid and Trauma Kit',
    category: 'Field Safety',
    whyUseful: 'A compact kit keeps supplies for controlling serious bleeding and dressing cuts or punctures accessible when a hunter is far from immediate help.',
    url: amazonSearch('compact hunting first aid trauma kit tourniquet hemostatic gauze field kit'),
    verifiedOn: '2026-12-12',
    matchSpecies: ['deer', 'elk', 'moose', 'bear', 'turkey', 'duck', 'goose', 'geese', 'pheasant', 'quail', 'grouse', 'dove', 'squirrel', 'rabbit', 'hare', 'hog', 'alligator', 'pronghorn', 'antelope', 'rail', 'snipe', 'coot'],
    priority: 8
  },
  {
    id: 'deer-treestand-hoist',
    name: 'Treestand Bow and Gear Hoist Rope',
    category: 'Treestand Hunting',
    whyUseful: 'A hoist rope lets a hunter climb with hands free, then pull a bow, firearm, or pack up after reaching the stand while reducing snags during setup.',
    url: amazonSearch('treestand bow hoist rope hunting gear pull up rope paracord bow gun pack'),
    verifiedOn: '2026-12-12',
    matchSpecies: ['deer'],
    priority: 9
  },
  {
    id: 'deer-windproof-hand-muff',
    name: 'Quiet Windproof Bowhunting Hand Muff',
    category: 'Cold-Weather Treestand Gear',
    whyUseful: 'A wind-resistant muff keeps hands warm through long, exposed sits while leaving them accessible for a quick draw without bulky gloves.',
    url: amazonSearch('windproof bowhunting hand muff hand warmer treestand deer hunting quiet hand warmer pouch'),
    verifiedOn: '2026-12-12',
    matchSpecies: ['deer'],
    priority: 10
  },
  {
    id: 'deer-folding-limb-saw',
    name: 'Compact Folding Limb Saw for Shooting Lanes',
    category: 'Stand Access & Habitat',
    whyUseful: 'A compact folding saw clears small branches blocking a shooting lane or interfering with a treestand setup without carrying a bulky pole saw.',
    url: amazonSearch('compact folding pruning saw hunting shooting lanes treestand limb saw deer hunting hand saw'),
    verifiedOn: '2026-12-12',
    matchSpecies: ['deer'],
    priority: 11
  },
  {
    id: 'deer-milkweed-wind-indicator',
    name: 'Milkweed Wind-Direction Indicator',
    category: 'Scent & Wind Management',
    whyUseful: 'Milkweed fibers make shifting air currents visible, helping a hunter check whether scent is drifting toward deer and read thermals beyond the stand.',
    url: amazonSearch('milkweed wind indicator for deer hunting treestand whitetail wind checker scent direction'),
    verifiedOn: '2026-12-12',
    matchSpecies: ['deer'],
    priority: 12
  },
  {
    id: 'deer-pack-rain-cover',
    name: 'Quiet Daypack Rain Cover for Treestand Hunts',
    category: 'Pack Protection',
    whyUseful: 'A quiet rain cover keeps a daypack and exposed contents from becoming waterlogged during showers while packing small in a pocket.',
    url: amazonSearch('quiet hunting daypack rain cover treestand deer hunting backpack cover waterproof pack cover'),
    verifiedOn: '2026-12-12',
    matchSpecies: ['deer', 'elk'],
    priority: 13
  },
  {
    id: 'deer-tree-stand-gear-hanger',
    name: 'Tree-Stand Gear Hanger Strap',
    category: 'Treestand Hunting',
    whyUseful: 'A tree-stand hanger keeps a bow, pack, quiver, and small essentials suspended within easy reach instead of cluttering the stand platform.',
    url: amazonSearch('tree stand gear hanger strap bow pack quiver deer hunting'),
    verifiedOn: '2026-12-12',
    matchSpecies: ['deer'],
    priority: 14
  },
  {
    id: 'western-emergency-bivy',
    name: 'Compact Emergency Backcountry Bivy',
    category: 'Backcountry Safety',
    whyUseful: 'A compact emergency bivy provides a lightweight backup layer for an unplanned night out or protection from wind and rain away from camp.',
    url: amazonSearch('lightweight emergency bivy hunting backpack compact survival bivy backcountry hunting SOL'),
    verifiedOn: '2026-12-12',
    matchSpecies: ['deer', 'elk', 'moose', 'bear', 'pronghorn', 'antelope'],
    priority: 15
  },
  {
    id: 'western-bear-hang-kit',
    name: 'Backcountry Bear-Country Food Hang Kit',
    category: 'Backcountry Food Storage',
    whyUseful: 'A throw bag, line, carabiner, and pulley system makes a repeatable backcountry food hang easier to set up than improvised cord alone.',
    url: amazonSearch('PCT bear bag hang kit backcountry hunting food storage throw bag cord carabiner pulley'),
    verifiedOn: '2026-12-12',
    matchSpecies: ['elk', 'moose', 'bear'],
    priority: 16
  },
  {
    id: 'western-odor-proof-meat-bags',
    name: 'Odor-Reducing Bags for Meat and Scent-Sensitive Storage',
    category: 'Backcountry Field Care',
    whyUseful: 'After meat has cooled in breathable game bags, odor-reducing bags help contain blood and scent and keep a pack cleaner during transport.',
    url: amazonSearch('odor-proof meat storage bags hunting OPSAK scent-proof bags game meat transport unscented bags deer elk moose bear'),
    verifiedOn: '2026-12-12',
    matchSpecies: ['deer', 'elk', 'moose', 'bear', 'pronghorn', 'antelope', 'hog'],
    priority: 17
  },
  {
    id: 'turkey-call-conditioning-kit',
    name: 'Slate and Box Call Conditioning Kit with Striker Holder',
    category: 'Turkey Calls',
    whyUseful: 'Friction calls lose bite when slate or strikers glaze over or get damp; a compact conditioning kit keeps abrasives, chalk, and strikers ready.',
    url: amazonSearch('turkey slate call conditioning kit box call chalk striker holder scotch brite call conditioner'),
    verifiedOn: '2026-12-12',
    matchSpecies: ['turkey'],
    priority: 18
  },
  {
    id: 'turkey-low-profile-seat',
    name: 'Fold-Up Low-Profile Turkey Hunting Seat',
    category: 'Turkey Hunting Comfort',
    whyUseful: 'A low-profile fold-up seat keeps hunters comfortable during long ground sits and minimizes fidgeting when wary gobblers hang up.',
    url: amazonSearch('folding low profile turkey hunting seat portable ground chair turkey hunting cushion'),
    verifiedOn: '2026-12-12',
    matchSpecies: ['turkey'],
    priority: 19
  },
  {
    id: 'turkey-compact-pruning-shears',
    name: 'Compact Pruning Shears for Blind Brush',
    category: 'Turkey Blind Setup',
    whyUseful: 'Compact shears quietly trim briars, vines, and saplings blocking a shooting lane or provide cut greenery for a natural ground blind.',
    url: amazonSearch('compact pruning shears turkey hunting blind brush clearing ratchet pruners'),
    verifiedOn: '2026-12-12',
    matchSpecies: ['turkey'],
    priority: 20
  },
  {
    id: 'turkey-permethrin-treatment',
    name: 'Permethrin Clothing Treatment for Tick-Season Hunts',
    category: 'Tick & Insect Protection',
    whyUseful: 'Treating hunting clothes, boots, and socks helps repel and kill ticks while sitting in leaf litter and tall grass during spring turkey season.',
    url: amazonSearch('permethrin clothing treatment spray for hunting ticks turkey Sawyer'),
    verifiedOn: '2026-12-12',
    matchSpecies: ['turkey'],
    priority: 21
  },
  {
    id: 'waterfowl-floating-blind-bag',
    name: 'Floating Waterproof Waterfowl Blind Bag',
    category: 'Waterfowl Gear',
    whyUseful: 'A floating waterproof blind bag keeps non-toxic shells, calls, stamps, and electronics dry in flooded timber, marsh blinds, or wet boats.',
    url: amazonSearch('floating waterproof waterfowl blind bag dry bag duck hunting gear bag'),
    verifiedOn: '2026-12-12',
    matchSpecies: ['duck', 'goose', 'geese', 'rail', 'snipe', 'coot', 'waterfowl'],
    priority: 22
  },
  {
    id: 'waterfowl-neoprene-shell-belt',
    name: 'Neoprene Waterfowl Shell Belt',
    category: 'Waterfowl Gear',
    whyUseful: 'A neoprene shell belt keeps shotgun shells organized and accessible above the waterline on waders so you are not digging in pockets during flights.',
    url: amazonSearch('neoprene waterfowl shell belt duck goose shotgun shell carrier'),
    verifiedOn: '2026-12-12',
    matchSpecies: ['duck', 'goose', 'geese', 'rail', 'snipe', 'coot', 'waterfowl'],
    priority: 23
  },
  {
    id: 'waterfowl-texas-rig-anchors',
    name: 'Tangle-Free Texas-Rig Decoy Lines and Anchors',
    category: 'Waterfowl Decoy Rigging',
    whyUseful: 'Texas-rig lines and sliding anchors bundle decoys on a carabiner for fast deployment and pickup without tangled cord in the dark.',
    url: amazonSearch('Texas rig duck decoy lines anchors tangle-free waterfowl'),
    verifiedOn: '2026-12-12',
    matchSpecies: ['duck', 'goose', 'geese', 'rail', 'snipe', 'coot', 'waterfowl'],
    priority: 24
  },
  {
    id: 'waterfowl-game-strap',
    name: 'Heavy-Duty Waterfowl Game Strap',
    category: 'Waterfowl Field Care',
    whyUseful: 'A heavy-duty game strap keeps harvested ducks and geese separated for airflow and hands-free carrying out of marshes and flooded timber.',
    url: amazonSearch('heavy-duty waterfowl game strap duck goose carrier hunting tote'),
    verifiedOn: '2026-12-12',
    matchSpecies: ['duck', 'goose', 'geese', 'rail', 'snipe', 'coot', 'waterfowl'],
    priority: 25
  },
  {
    id: 'upland-briar-chaps',
    name: 'Briar-Resistant Upland Hunting Chaps',
    category: 'Upland Bird Hunting',
    whyUseful: 'Protective brush chaps shield legs against thorny briars, multiflora rose, and wet grass when pushing thick pheasant, quail, and rabbit cover.',
    url: amazonSearch('briar-resistant upland hunting chaps pheasant quail grouse rabbit brush-proof waterproof hunting chaps'),
    verifiedOn: '2026-12-12',
    matchSpecies: ['pheasant', 'quail', 'grouse', 'woodcock', 'rabbit', 'hare'],
    priority: 26
  },
  {
    id: 'upland-blaze-orange-dog-vest',
    name: 'Blaze-Orange Upland Dog Safety Vest',
    category: 'Hunting Dog Safety',
    whyUseful: 'A high-visibility blaze-orange vest keeps bird dogs easy to spot in thick cover while protecting their chest from briars and barbed wire.',
    url: amazonSearch('blaze orange upland hunting dog safety vest high visibility bird dog vest'),
    verifiedOn: '2026-12-12',
    matchSpecies: ['pheasant', 'quail', 'grouse', 'woodcock'],
    priority: 27
  },
  {
    id: 'upland-dog-safety-bell',
    name: 'Hunting Dog Safety Bell',
    category: 'Hunting Dog Safety',
    whyUseful: 'A collar bell lets handlers track a bird dog audibly in dense grouse alder thickets or tall pheasant grass—and immediately hear when the dog goes on point.',
    url: amazonSearch('hunting dog safety bell collar upland bird dog bell pheasant grouse small game'),
    verifiedOn: '2026-12-12',
    matchSpecies: ['pheasant', 'quail', 'grouse', 'woodcock', 'rabbit'],
    priority: 28
  },
  {
    id: 'upland-collapsible-water-bowl',
    name: 'Collapsible Water Bowl for Upland Dogs',
    category: 'Hunting Dog Field Care',
    whyUseful: 'A lightweight collapsible bowl clips to an upland vest so dogs stay hydrated on dry prairie walks and early-season hunts.',
    url: amazonSearch('collapsible dog water bowl hunting portable foldable water bowl bird dog upland hunting'),
    verifiedOn: '2026-12-12',
    matchSpecies: ['pheasant', 'quail', 'grouse', 'woodcock', 'dove', 'rabbit'],
    priority: 29
  },
  {
    id: 'dove-hunting-bucket',
    name: 'Compact Dove Hunting Bucket Seat',
    category: 'Dove Hunting',
    whyUseful: 'A padded swivel bucket seat holds shells, water, and harvested birds inside while giving dove hunters a low-profile seat along field edges.',
    url: amazonSearch('compact dove hunting bucket seat with storage padded swivel 5 gallon hunting bucket stool'),
    verifiedOn: '2026-12-12',
    matchSpecies: ['dove'],
    priority: 30
  },
  {
    id: 'dove-swivel-blind-stool',
    name: 'Compact Swivel Blind Stool',
    category: 'Dove Hunting & Blind Seating',
    whyUseful: 'A silent, packable swivel stool lets hunters track fast-flying doves or waterfowl smoothly without standing up and flaring incoming birds.',
    url: amazonSearch('compact swivel blind stool portable hunting swivel seat low-profile folding hunting stool dove duck'),
    verifiedOn: '2026-12-12',
    matchSpecies: ['dove', 'duck', 'goose', 'geese'],
    priority: 31
  },
  {
    id: 'small-game-dressing-shears',
    name: 'Small-Game Field-Dressing Shears',
    category: 'Small-Game Field Dressing',
    whyUseful: 'Spring-loaded game shears cleanly snip ribs, wings, and joints on squirrels, rabbits, and upland birds in seconds without dulling a pocketknife.',
    url: amazonSearch('small game field dressing shears upland bird game shears squirrel rabbit pheasant quail'),
    verifiedOn: '2026-12-12',
    matchSpecies: ['squirrel', 'rabbit', 'hare', 'pheasant', 'quail', 'grouse', 'woodcock', 'snipe'],
    priority: 32
  }
];

export function getGearForState(state: { slug: string; seasonFacts?: Array<{ species: string }>; gear?: any[] }): GearProduct[] {
  const speciesList = (state.seasonFacts || []).map((f) => f.species.toLowerCase());
  const matched = GEAR_CATALOG.filter((item) => {
    if (item.matchStates?.includes(state.slug)) return true;
    if (!item.matchSpecies) return true;
    return item.matchSpecies.some((kw) => speciesList.some((sp) => sp.includes(kw)));
  });

  return matched.sort((a, b) => a.priority - b.priority).slice(0, 6);
}
