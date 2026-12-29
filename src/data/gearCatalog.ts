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
const amazonDp = (asin: string) => `https://www.amazon.com/dp/${asin}?tag=${TAG}`;

export const GEAR_CATALOG: GearProduct[] = [
  {
    id: 'blaze-orange-vest-hat',
    name: 'Vortex Optics Blaze Orange Vest & Hat Combo',
    category: 'Firearm Visibility',
    whyUseful: 'High-visibility hunter orange kit for firearm deer, elk, and upland seasons where minimum square-inch coverage rules apply.',
    url: amazonDp('B0DW3MXC12'),
    verifiedOn: '2026-12-28',
    matchSpecies: ['deer', 'elk', 'pronghorn', 'antelope', 'bear', 'pheasant', 'quail', 'grouse', 'rabbit', 'hare', 'squirrel'],
    priority: 1
  },
  {
    id: 'all-game-tag-holder',
    name: 'Waterproof License & Carcass Tag Holder (3-Pack)',
    category: 'Tagging & Compliance',
    whyUseful: 'Fluorescent orange zip-top holders with included zip ties protect harvest tags from rain, blood, and brush abrasion.',
    url: amazonDp('B07ZHLR6QR'),
    verifiedOn: '2026-12-28',
    matchSpecies: ['deer', 'elk', 'moose', 'bear', 'turkey', 'duck', 'goose', 'geese', 'pheasant', 'quail', 'grouse', 'dove', 'squirrel', 'rabbit', 'hare', 'hog', 'alligator', 'pronghorn', 'antelope', 'rail', 'snipe', 'coot'],
    priority: 2
  },
  {
    id: 'western-quartering-game-bags',
    name: 'RGD Synthetic Quartering Game Bags (4-Pack)',
    category: 'Backcountry Field Care',
    whyUseful: 'Reusable, washable polyester/spandex bags (two 12"x48" and two 12"x60") let meat breathe and stay clean during pack-outs.',
    url: amazonDp('B0B94LG3P2'),
    verifiedOn: '2026-12-29',
    matchSpecies: ['deer', 'elk', 'moose', 'bear', 'pronghorn', 'antelope', 'hog'],
    priority: 3
  },
  {
    id: 'archery-rangefinder',
    name: 'AOFAR HX1000 Angle-Compensating Rangefinder',
    category: 'Archery & Rifle Optics',
    whyUseful: 'Waterproof 1,000-yard rangefinder calculates true horizontal shoot-to distance on steep terrain for clean bow and rifle shots.',
    url: amazonDp('B0CL95518Y'),
    verifiedOn: '2026-12-28',
    matchSpecies: ['deer', 'elk', 'moose', 'pronghorn', 'antelope', 'turkey', 'bear'],
    priority: 4
  },
  {
    id: 'western-bino-harness',
    name: 'SPIKA Binocular Harness Chest Pack',
    category: 'Optics Carry',
    whyUseful: 'Keeps binoculars and a rangefinder protected and accessible on your chest while taking weight off your neck during long stalks.',
    url: amazonDp('B08SLR7W3F'),
    verifiedOn: '2026-12-28',
    matchSpecies: ['deer', 'elk', 'moose', 'pronghorn', 'antelope', 'turkey', 'coyote'],
    priority: 5
  },
  {
    id: 'western-replaceable-blade-knife-kit',
    name: 'Outdoor Edge Razor-Lite Folding Knife Kit',
    category: 'Field Dressing',
    whyUseful: 'Includes 6 replaceable 3.5" razor blades and a nylon sheath so you always have a sharp edge while field-dressing without carrying a sharpener.',
    url: amazonDp('B00CHSM2FE'),
    verifiedOn: '2026-12-28',
    matchSpecies: ['deer', 'elk', 'moose', 'bear', 'pronghorn', 'antelope', 'hog', 'javelina'],
    priority: 6
  },
  {
    id: 'all-game-red-green-headlamp',
    name: 'EverBrite 350LM Red/Green/White Headlamp',
    category: 'Pre-Dawn Navigation',
    whyUseful: 'Rechargeable hands-free headlamp with red and green modes preserves night vision and avoids spooking game walking to and from the stand.',
    url: amazonDp('B0D8979Z9X'),
    verifiedOn: '2026-12-28',
    matchSpecies: ['deer', 'elk', 'moose', 'bear', 'turkey', 'duck', 'goose', 'geese', 'pheasant', 'quail', 'grouse', 'dove', 'squirrel', 'rabbit', 'hare', 'hog', 'alligator', 'pronghorn', 'antelope', 'rail', 'snipe', 'coot'],
    priority: 7
  },
  {
    id: 'all-game-trauma-first-aid-kit',
    name: 'First Aid Only 91134 Bleeding Control Kit',
    category: 'Field Safety',
    whyUseful: 'Compact 8-piece trauma kit with a windlass tourniquet and hemostatic gauze pad for handling serious cuts or punctures far from help.',
    url: amazonDp('B097NQVJKB'),
    verifiedOn: '2026-12-29',
    matchSpecies: ['deer', 'elk', 'moose', 'bear', 'turkey', 'duck', 'goose', 'geese', 'pheasant', 'quail', 'grouse', 'dove', 'squirrel', 'rabbit', 'hare', 'hog', 'alligator', 'pronghorn', 'antelope', 'rail', 'snipe', 'coot'],
    priority: 8
  },
  {
    id: 'deer-treestand-hoist',
    name: 'HME Maxx 25-Foot Treestand Hoist Rope',
    category: 'Treestand Hunting',
    whyUseful: 'Lets you climb with both hands free and safely pull a bow, firearm, or pack up to the stand afterward with a reflective band for low light.',
    url: amazonDp('B005F06FTA'),
    verifiedOn: '2026-12-28',
    matchSpecies: ['deer'],
    priority: 9
  },
  {
    id: 'deer-windproof-hand-muff',
    name: 'Hunter Safety System Polar Fleece Muff-Pak',
    category: 'Cold-Weather Treestand Gear',
    whyUseful: 'Keeps hands warm through cold, windy sits while keeping fingers ready for a quick draw or trigger pull without bulky gloves.',
    url: amazonDp('B0002U2TJS'),
    verifiedOn: '2026-12-28',
    matchSpecies: ['deer'],
    priority: 10
  },
  {
    id: 'deer-folding-limb-saw',
    name: 'Bahco Laplander 7.5" Folding Saw',
    category: 'Stand Access & Habitat',
    whyUseful: 'Compact folding saw cleanly clears small branches blocking a shooting lane or treestand setup without lugging a pole saw.',
    url: amazonDp('B0001IX7OW'),
    verifiedOn: '2026-12-28',
    matchSpecies: ['deer'],
    priority: 11
  },
  {
    id: 'deer-milkweed-wind-indicator',
    name: 'Stay Downwind Milkweed Seed Floss',
    category: 'Scent & Wind Management',
    whyUseful: 'Real milkweed seed floss makes shifting air currents and thermals visible well beyond your stand so you can read scent drift.',
    url: amazonDp('B09NV2XGSG'),
    verifiedOn: '2026-12-29',
    matchSpecies: ['deer'],
    priority: 12
  },
  {
    id: 'deer-pack-rain-cover',
    name: 'Frelaxy Waterproof Backpack Rain Cover',
    category: 'Pack Protection',
    whyUseful: 'Lightweight pack cover with an anti-slip cross-buckle strap keeps your daypack dry during showers while stowing small in a pocket.',
    url: amazonDp('B07D8RWW7Q'),
    verifiedOn: '2026-12-28',
    matchSpecies: ['deer', 'elk'],
    priority: 13
  },
  {
    id: 'deer-tree-stand-gear-hanger',
    name: 'Highwild Treestand Strap Gear Hanger (5 Hooks)',
    category: 'Treestand Hunting',
    whyUseful: 'All-metal 5-hook strap keeps a bow, pack, quiver, and accessories organized within easy reach without cluttering the stand platform.',
    url: amazonDp('B0B5DG9VJD'),
    verifiedOn: '2026-12-28',
    matchSpecies: ['deer'],
    priority: 14
  },
  {
    id: 'western-emergency-bivy',
    name: 'S.O.L. Reflective Emergency Bivvy',
    category: 'Backcountry Safety',
    whyUseful: 'Lightweight 90%-reflective emergency bivy provides a compact backup shelter for wind, rain, or an unplanned night away from camp.',
    url: amazonDp('B000WXX0JS'),
    verifiedOn: '2026-12-28',
    matchSpecies: ['deer', 'elk', 'moose', 'bear', 'pronghorn', 'antelope'],
    priority: 15
  },
  {
    id: 'western-bear-hang-kit',
    name: 'Ultralight Bear Bag Food Hanging System',
    category: 'Backcountry Food Storage',
    whyUseful: 'Waterproof bag, 2-to-1 pulley, paracord, rock sack, and carabiners make setting up a repeatable backcountry food hang fast and reliable.',
    url: amazonDp('B07P5TW74Q'),
    verifiedOn: '2026-12-28',
    matchSpecies: ['elk', 'moose', 'bear'],
    priority: 16
  },
  {
    id: 'western-odor-proof-meat-bags',
    name: 'LOKSAK OPSAK Odorproof Bags (2-Pack)',
    category: 'Backcountry Field Care',
    whyUseful: 'Resealable, reusable odor-reducing bags help contain scent and blood when packing small meat cuts or food after cooling.',
    url: amazonDp('B00UAUZSXE'),
    verifiedOn: '2026-12-28',
    matchSpecies: ['deer', 'elk', 'moose', 'bear', 'pronghorn', 'antelope', 'hog'],
    priority: 17
  },
  {
    id: 'turkey-call-conditioning-kit',
    name: 'JTK Outdoors Turkey Call Conditioning Kit',
    category: 'Turkey Calls',
    whyUseful: 'Includes conditioning stones, abrasive pads, and custom chalk to keep box and pot call surfaces sounding crisp in damp spring weather.',
    url: amazonDp('B0F3CBS7JH'),
    verifiedOn: '2026-12-29',
    matchSpecies: ['turkey'],
    priority: 18
  },
  {
    id: 'turkey-low-profile-seat',
    name: 'TR Low-Profile Turkey Ground Blind Chair',
    category: 'Turkey Hunting Comfort',
    whyUseful: 'A low-profile fold-up seat keeps hunters comfortable during long ground sits and minimizes fidgeting when wary gobblers hang up.',
    url: amazonDp('B0CC1K95WW'),
    verifiedOn: '2026-12-28',
    matchSpecies: ['turkey'],
    priority: 19
  },
  {
    id: 'turkey-compact-pruning-shears',
    name: 'Gerossi Heavy-Duty Ratchet Pruning Shears',
    category: 'Turkey Blind Setup',
    whyUseful: 'Compact ratchet shears quietly trim briars, vines, and saplings blocking a shooting lane or gather brush for a natural ground blind.',
    url: amazonDp('B0BSNSB4D3'),
    verifiedOn: '2026-12-28',
    matchSpecies: ['turkey'],
    priority: 20
  },
  {
    id: 'turkey-permethrin-treatment',
    name: 'Sawyer SP649 Permethrin Clothing Spray (12 oz)',
    category: 'Tick & Insect Protection',
    whyUseful: 'Treating hunting clothes, boots, and socks helps repel and kill ticks while sitting in leaf litter and tall grass during spring turkey season.',
    url: amazonDp('B001ANQVZE'),
    verifiedOn: '2026-12-28',
    matchSpecies: ['turkey'],
    priority: 21
  },
  {
    id: 'waterfowl-floating-blind-bag',
    name: 'ALPS OutdoorZ DU Floating Blind Bag',
    category: 'Waterfowl Gear',
    whyUseful: 'Floating blind bag with a waterproof main compartment membrane keeps non-toxic shells, calls, stamps, and gear dry in wet blinds or mud.',
    url: amazonDp('B0DC12KBV7'),
    verifiedOn: '2026-12-28',
    matchSpecies: ['duck', 'goose', 'geese', 'rail', 'snipe', 'coot', 'waterfowl'],
    priority: 22
  },
  {
    id: 'waterfowl-neoprene-shell-belt',
    name: "Rig'Em Right Outdoors Neoprene Shell Belt",
    category: 'Waterfowl Gear',
    whyUseful: 'Keeps shotgun shells organized and accessible above the waterline on waders so you are not digging in pockets during flights.',
    url: amazonDp('B096DVH1TW'),
    verifiedOn: '2026-12-28',
    matchSpecies: ['duck', 'goose', 'geese', 'rail', 'snipe', 'coot', 'waterfowl'],
    priority: 23
  },
  {
    id: 'waterfowl-texas-rig-anchors',
    name: '12-Pack 4 oz Texas-Rig Decoy Weights (3 ft)',
    category: 'Waterfowl Decoy Rigging',
    whyUseful: 'Pre-rigged coated steel cable lines and sliding 4 oz anchors speed up decoy deployment and pickup without tangled cord in the dark.',
    url: amazonDp('B0FLXWQ3QV'),
    verifiedOn: '2026-12-28',
    matchSpecies: ['duck', 'goose', 'geese', 'rail', 'snipe', 'coot', 'waterfowl'],
    priority: 24
  },
  {
    id: 'waterfowl-game-strap',
    name: '12-Drop Paracord Waterfowl Game Strap',
    category: 'Waterfowl Field Care',
    whyUseful: 'Heavy-duty slip-ring bird tote keeps harvested ducks and geese separated for airflow and hands-free carrying out of marshes.',
    url: amazonDp('B07HGNSXGV'),
    verifiedOn: '2026-12-28',
    matchSpecies: ['duck', 'goose', 'geese', 'rail', 'snipe', 'coot', 'waterfowl'],
    priority: 25
  },
  {
    id: 'upland-briar-chaps',
    name: 'High-N-Dry Briarproof Waterproof Chaps',
    category: 'Upland Bird Hunting',
    whyUseful: 'U.S.-made brush chaps shield legs against thorny briars, multiflora rose, and wet grass when pushing thick pheasant, quail, and rabbit cover.',
    url: amazonDp('B08C81BMR2'),
    verifiedOn: '2026-12-28',
    matchSpecies: ['pheasant', 'quail', 'grouse', 'woodcock', 'rabbit', 'hare'],
    priority: 26
  },
  {
    id: 'upland-blaze-orange-dog-vest',
    name: 'Reflective Blaze-Orange Dog Safety Vest',
    category: 'Hunting Dog Safety',
    whyUseful: 'High-visibility blaze-orange vest keeps bird dogs easy to spot in thick cover while adding a protective layer against briars and brush.',
    url: amazonDp('B00HHGW2LA'),
    verifiedOn: '2026-12-28',
    matchSpecies: ['pheasant', 'quail', 'grouse', 'woodcock'],
    priority: 27
  },
  {
    id: 'upland-dog-safety-bell',
    name: 'Extra-Loud Upland Dog Collar Bell (Medium)',
    category: 'Hunting Dog Safety',
    whyUseful: 'Lets handlers track a bird dog audibly in dense grouse thickets or tall pheasant grass—and immediately hear when the dog goes on point.',
    url: amazonDp('B0BJQNLH14'),
    verifiedOn: '2026-12-28',
    matchSpecies: ['pheasant', 'quail', 'grouse', 'woodcock', 'rabbit'],
    priority: 28
  },
  {
    id: 'upland-collapsible-water-bowl',
    name: 'Collapsible Dog Water Bowls (4-Pack w/ Clips)',
    category: 'Hunting Dog Field Care',
    whyUseful: 'Lightweight foldable bowls clip to an upland vest so dogs stay hydrated on dry prairie walks and early-season hunts.',
    url: amazonDp('B07568NGHM'),
    verifiedOn: '2026-12-28',
    matchSpecies: ['pheasant', 'quail', 'grouse', 'woodcock', 'dove', 'rabbit'],
    priority: 29
  },
  {
    id: 'dove-hunting-bucket',
    name: 'Muddy Spin-Top 5-Gallon Swivel Bucket Seat',
    category: 'Dove Hunting',
    whyUseful: 'Complete 5-gallon field storage bucket with a snap-off lid and padded 360° swivel seat for comfortable field-edge dove hunts.',
    url: amazonDp('B0GPSP76QF'),
    verifiedOn: '2026-12-29',
    matchSpecies: ['dove'],
    priority: 30
  },
  {
    id: 'dove-swivel-blind-stool',
    name: '360° Swivel Folding Hunting Blind Stool',
    category: 'Dove Hunting & Blind Seating',
    whyUseful: 'Compact swivel stool lets hunters track fast-flying doves or waterfowl smoothly without standing up and flaring incoming birds.',
    url: amazonDp('B0D1DFLFR7'),
    verifiedOn: '2026-12-28',
    matchSpecies: ['dove', 'duck', 'goose', 'geese'],
    priority: 31
  },
  {
    id: 'small-game-dressing-shears',
    name: 'Outdoor Edge Spring-Loaded Game Shears',
    category: 'Small-Game Field Dressing',
    whyUseful: 'Serrated spring-loaded shears with a bone-breaking notch and nylon belt sheath cleanly dress squirrels, rabbits, and upland birds.',
    url: amazonDp('B000KOQ0ZK'),
    verifiedOn: '2026-12-28',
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
