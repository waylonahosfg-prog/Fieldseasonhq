/**
 * Source-backed natural-history and fieldcraft notes for Field Season HQ state guides.
 * Biological timing and tactics are general; local regulations, access rules, and current conditions always control.
 */
export interface SpeciesFieldGuide {
  species: string;
  scientificName: string;
  category: 'Big Game' | 'Upland & Small Game' | 'Waterfowl & Migratory' | 'Predator & Feral';
  overview: string;
  peakActivityWindow: string;
  habitatAndScouting: string[];
  fieldTactics: string[];
  regionalNotes: {
    northeastAndMidwest?: string;
    southeastAndGulf?: string;
    westAndMountains?: string;
  };
  fieldCareAndPrep: string;
}

export const SPECIES_GUIDES: SpeciesFieldGuide[] = [
  /**
   * Sources:
   * - U.S. Department of Agriculture, Forest Service — Odocoileus virginianus: https://www.fs.usda.gov/database/feis/animals/mammal/odvi/all.html
   * - Indiana Department of Natural Resources — White-tailed Deer Biology: https://www.in.gov/dnr/fish-and-wildlife/wildlife-resources/animals/white-tailed-deer-biology/
   * - Maine Department of Inland Fisheries and Wildlife — White-tailed Deer: https://www.maine.gov/ifw/fish-wildlife/wildlife/species-information/mammals/deer.html
   * - Penn State Extension — Field Dressing Deer Pocket Guide: https://extension.psu.edu/field-dressing-deer-pocket-guide
   */
  {
    species: "White-Tailed Deer",
    scientificName: "Odocoileus virginianus",
    category: "Big Game",
    overview: "White-tailed deer range across most of the United States and southern Canada, using a remarkably broad mix of forests, shrublands, riparian cover, farms, wetlands, and suburban edges. They are chiefly crepuscular but adjust movement to weather, disturbance, season, and local food, and hunters pursue them for challenging, highly accessible big-game hunting, sustainable venison, and the management of abundant herds.",
    peakActivityWindow: "Daily movement commonly crests around dawn and dusk, with weather and human disturbance shifting the visible window. The strongest seasonal increase in buck travel comes during the fall rut: shortening day length initiates the reproductive cycle, and bucks search for, chase, and tend estrous does; peak breeding is often in October-November in the Midwest and Northeast but can range from late summer into winter farther south, so latitude and local conditions matter more than a fixed calendar date. In northern or mountainous country, the onset of severe snow and cold can also concentrate deer along traditional routes toward winter cover.",
    habitatAndScouting: [
      "Prioritize edges where secure woody cover meets high-value forage—crop margins, clearcuts, old fields, shrub thickets, browse-rich young timber, and mast-producing hardwoods—because deer favor close access to both food and concealment.",
      "Find travel corridors that connect bedding cover to feeding areas: creek bottoms, benches, saddles, narrow timber strips, fence gaps, old logging roads, and terrain pinch points. Confirm use with fresh tracks, droppings, trails, and rubbed or scraped vegetation rather than relying on a single sign.",
      "Scout water and thermal or security cover in relation to wind and disturbance. Riparian cover is especially important in drier western country, while dense young stands, wetlands, and reverting farmland can be the key daytime refuge in eastern and southern landscapes.",
      "In northern or high-elevation areas, identify connected wintering cover—mature conifers with substantial canopy, south-facing or wind-sheltered timber, and browse nearby—and inspect traditional transition routes because some deer migrate seasonally while others remain resident.",
    ],
    fieldTactics: [
      "Set an ambush downwind of a confirmed bedding-to-feed route, with a screened approach and a legal, safe backstop. Favor the first or last light periods when crepuscular movement is most predictable, but adjust for heat, wind, rain, and recent human pressure.",
      "During the pre-rut and rut, hunt doe-rich cover, scrape lines, and terrain funnels rather than only the largest rub. A buck may travel well outside its usual core area while searching for receptive does, so monitor fresh sign and shift stands when the pattern changes.",
      "Use prevailing wind and thermals as the primary stand-placement constraint: enter and leave without crossing likely trails, keep scent off bedding cover, and avoid bumping deer from the very security cover you intend to hunt.",
      "In farm country, focus on the narrowest wooded connection between crops and bedding cover; in broken forest, use saddles, benches, creek crossings, and logging-road intersections that reduce the animal's route choices. Verify the funnel with current tracks or camera observations where lawful.",
      "Choose a broadside or slightly quartering-away presentation that clearly exposes the vital chest cavity, and pass on frontal, sharply quartering-toward, obscured, or running shots. Match a well-sighted centerfire rifle, muzzleloader, or slug setup to the range and local rules; know the rifle's drop and impact at the actual distance rather than stretching a marginal shot.",
    ],
    regionalNotes: {
      northeastAndMidwest: "In the Northeast and upper Midwest, mixed forest, reverting farmland, wetlands, mast stands, and agricultural edges are especially productive. Expect the rut to center broadly in autumn, with peak breeding commonly around November in the Northeast, while deep snow can push deer toward connected conifer-dominated wintering cover and traditional yards; track seasonal transition without assuming every deer migrates.",
      southeastAndGulf: "Southern deer often use an open-and-woodland mosaic: pine plantations, hardwood bottoms, browse-rich regeneration, agricultural openings, and prescribed-fire or timber-harvest regrowth. Rut timing is substantially more variable than in the Northeast and may occur from late summer through winter depending on location, so fresh scrapes, chasing, and doe activity are more reliable cues than a generalized regional date; heat and hunting pressure can make nocturnal movement especially pronounced.",
      westAndMountains: "In the arid West and mountain country, concentrate on mesic riparian strips, creek bottoms, brushy draws, aspen or mixed-forest edges, and migration corridors linking summer and winter ranges. Elevation, snowpack, aspect, and forage availability can change movement quickly; glass transition routes and sheltered browse, then set up with wind discipline where a crossing or bottleneck can be covered safely.",
    },
    fieldCareAndPrep: "After a confirmed recovery, field-dress promptly to release body heat, prevent contamination, and improve venison quality; wear disposable gloves, use a clean sharp knife, and sanitize it between cuts. Avoid puncturing the stomach or intestines, trim away hair, dirt, feces, and bloodshot tissue, ventilate the cavity, and chill the carcass with ice or frozen containers while keeping it shaded and aired. Remove the hide and refrigerate the carcass below 40°F as soon as possible; do not eat meat from an animal with abnormal organs, foul odor, green discharge, clots, or other signs of illness, and follow all local disease-testing, tagging, transport, and processing requirements. For the shot itself, use a properly sighted legal deer cartridge, muzzleloader, or slug and take only a clear broadside or quartering-away vital-zone shot with a safe backstop; recover and cool the animal without unnecessary dragging through dirt or warm conditions.",
  },
  /**
   * Sources:
   * - Texas Parks and Wildlife Department — Mule Deer Management in Texas: https://tpwd.texas.gov/publications/pwdpubs/media/pwd_bk_w7000_0303.pdf
   * - Nevada Department of Wildlife — Mule Deer - Nevada Department of Wildlife: https://www.ndow.org/species/mule-deer/
   * - U.S. Geological Survey / Ecosphere — Timing of seasonal migration in mule deer: effects of climate, plant phenology, and life-history characteristics: https://pubs.usgs.gov/publication/70003958
   * - Colorado Parks and Wildlife — Deer - In the Field: https://cpw.state.co.us/activities/hunting/big-game/hunting-deer/deer-field
   */
  {
    species: "Mule Deer",
    scientificName: "Odocoileus hemionus",
    category: "Big Game",
    overview: "Mule deer occupy a broad western North American range, from desert shrublands and sagebrush steppe through foothills, grasslands, aspen, and subalpine forests, and many herds move between seasonal ranges. Hunters pursue them for challenging glass-and-stalk and stand hunting, substantial table fare, and mature bucks’ distinctive antlers, while their preference for broken terrain rewards careful reading of wind, cover, and elevation.",
    peakActivityWindow: "Daily activity is strongest around dawn and dusk, with additional daytime movement during the rut and when weather shifts. Breeding is generally concentrated from late fall into winter, but its peak varies with latitude, elevation, and local herd; Texas guidance places the rut broadly from mid-November through mid-February with a mid- to late-December peak. In migratory herds, autumn movement is cued chiefly by snow depth, cold, and worsening winter weather, while spring movement tracks advancing plant green-up and snow conditions, so watch fresh snow, the elevation of green forage, and the first pronounced rut sign rather than assuming a fixed calendar date.",
    habitatAndScouting: [
      "Prioritize broken country that combines open feeding benches or sagebrush with nearby rocky escape cover, timber edges, brushy draws, or steep folds; Nevada’s agency describes mule deer use of arid open areas, rocky hillsides, sagebrush, grasslands, and upland forests.",
      "Glass transition zones where nutritious spring and summer forbs or grasses meet security cover, then shift toward south-facing, lower-elevation slopes and sagebrush as cold and snow reduce high-country forage.",
      "Map migration corridors, bottlenecks, stopovers, and crossings at fences, saddles, creek bottoms, and highway or canyon pinch points; migratory deer use connected routes between seasonal ranges and may travel hundreds of miles in some western herds.",
      "Look for fresh tracks, beds, droppings, rubs, pawed feeding spots, and trails crossing contour lines, and confirm them with wind-safe observation points overlooking feed-to-cover routes rather than walking through bedding cover.",
    ],
    fieldTactics: [
      "Begin with long glassing sessions from a concealed, wind-consistent overlook at first and last light; dissect shade lines, brush edges, avalanche chutes, benches, and the pockets between feeding and bedding cover before moving.",
      "Hunt the wind, not the trail: approach from the downwind or crosswind side, keep the sun behind or quartering behind you when possible, and use terrain folds to break your outline while avoiding skyline movement.",
      "During the rut, check doe concentrations, fresh rubs, scrapes, and travel corridors linking bedding and feeding areas; bucks may expose themselves or cross openings more readily, but rut intensity and timing vary by herd and elevation.",
      "After a cold front or fresh snow, glass lower, sheltered slopes and the first usable green or browse near cover, then intercept movement only after confirming the route; do not assume every herd migrates or that weather guarantees a move.",
      "Take only a clearly identified deer with a safe backstop and a broadside or modest quartering-away presentation that permits a vital-zone hit; use a rifle, muzzleloader, or archery setup with sufficient, practiced penetration for the distance, and pass on obscured, frontal, extreme-angle, or beyond-capability shots.",
    ],
    regionalNotes: {
      westAndMountains: "This is the core mule deer region, but it is not uniform: desert mule deer use arid shrublands and rugged canyon country, Rocky Mountain animals often move between high summer range and lower winter range, and black-tailed forms occupy wetter coastal and forested country. In the Great Basin and interior West, prioritize sagebrush winter range, migration corridors, water, and fire- or timber-created forage mosaics; in the Rockies, elevation, snow, aspect, and access to sheltered winter range often determine where deer concentrate. Verify the local herd’s migration behavior, access boundaries, and current disease guidance with the state or provincial wildlife agency before hunting.",
    },
    fieldCareAndPrep: "Make the recovery and shot decision with meat preservation in mind: after a lethal hit, confirm the deer is down, then field dress or use a legal gutless quartering method promptly, keep hair, dirt, and digestive contents off the meat, and hang or pack quarters in clean game bags with rapid airflow. Cool the meat as quickly as conditions allow; in warm weather, debone or quarter for transport and use ice or a cooler without sealing warm meat in an airtight container. Wear disposable gloves, wash hands and tools, avoid animals that appear sick or were found dead, and follow local CWD sampling and carcass-transport requirements; minimize contact with brain, spinal cord, eyes, and lymphoid tissues where CWD is a concern. Trim bloodshot meat, chill before cutting and wrapping, and cook wild venison thoroughly to at least 165°F; choose a controlled broadside or quartering-away shot with a proven load and adequate penetration rather than risking a marginal hit that ruins meat or requires a long recovery.",
  },
  /**
   * Sources:
   * - Washington Department of Fish and Wildlife — The Basics of Deer Hunting in Washington: https://wdfw.wa.gov/sites/default/files/publications/01806/wdfw01806.pdf
   * - Alaska Department of Fish and Game — Sitka Black-tailed Deer Hunting Information: https://www.adfg.alaska.gov/index.cfm?adfg=deerhunting.main
   * - Alaska Department of Fish and Game — Annual Migratory Cycle of a Southeast Deer: https://www.adfg.alaska.gov/index.cfm?adfg=deer.migration
   * - Alaska Department of Fish and Game — In Pursuit of the Sitka Black-tailed Deer: https://www.adfg.alaska.gov/static/home/library/pdfs/wildlife/research_pdfs/pursuit_sitka_black_tailed_deer.pdf
   */
  {
    species: "Black-Tailed Deer",
    scientificName: "Odocoileus hemionus columbianus; Odocoileus hemionus sitkensis",
    category: "Big Game",
    overview: "Black-tailed deer occupy the Pacific Northwest coast and coastal British Columbia, including forested western Washington and Southeast Alaska, with Columbian and Sitka forms adapted to different coastal forest conditions. They are primarily browsers that use dense security cover and shift elevation or range as forage, frost, and snow change; hunters pursue them for excellent venison, challenging close-cover hunting, and, for bucks, antlers.",
    peakActivityWindow: "Daily movement is strongest before dawn and again in late afternoon to evening, with feeding often continuing for a time after sunrise before deer bed in cover. The most useful biological window is the rut, generally late October through November for Sitka black-tails and varying by latitude and elevation for Columbian black-tails: bucks travel more while searching for estrous does, and both sexes may respond to a fawn-like call. In Southeast Alaska, first high-country frosts in mid-to-late September kill upper-elevation forage and begin downward movement; later snow can concentrate deer in lower, timbered winter range and sometimes along beaches.",
    habitatAndScouting: [
      "In western Washington, prioritize brushy logged ground and conifer forest, especially roughly five- to seven-year-old clearcuts where young trees combine abundant browse with concealment.",
      "Find the seam between dense cover and a clearcut, meadow, field, or forest edge; black-tails commonly hug these edges for quick escape into cover and use openings more during rut movement.",
      "In Southeast Alaska, inspect uneven-aged old-growth stands with a broken canopy, particularly below about 1,500 feet in winter and on southern exposures where reduced snow exposes evergreen forbs such as bunchberry and trailing bramble.",
      "After a high-country frost or accumulating snow, check the elevation transition and travel routes between summer openings or subalpine meadows and lower timber; fresh tracks, pellets, browse tips, beds, and repeated trails are more useful than a single isolated sign. During deep snow, also examine low-elevation timber and upper beaches where deer may browse.",
    ],
    fieldTactics: [
      "Still-hunt slowly through thick cover, stopping often to glass small openings and shadowed lanes; the species’ camouflage and habit of bedding in vegetation make fast walking a poor search method.",
      "Set a concealed stand or ground blind overlooking a heavily used trail, funnel, bedding approach, or edge of a clearcut, with the wind carrying your scent away from likely cover and travel routes.",
      "During the rut, focus on doe-use areas and connecting cover rather than only obvious feeding openings; bucks may travel farther and expose themselves briefly in clearcuts, meadows, and muskeg fringes while seeking estrous does.",
      "Use fresh weather as a movement cue: after frost or rising snow, scout the contour where deer leave high country for forested winter cover, then hunt slowly along tracks and browse lines rather than crossing open ground indiscriminately.",
      "In large clearcuts or alpine openings, use optics from a stable vantage and make a patient spot-and-stalk only when the route offers a controlled shot; in dense understory, favor still-hunting or an ambush because long-range glassing is inefficient.",
    ],
    regionalNotes: {
      westAndMountains: "In western Washington, Columbian black-tails favor brushy logged lands and conifer forests, especially young clearcuts beside secure cover. In Southeast Alaska, Sitka black-tails use coastal rain forest and islands, with summer movement into subalpine meadows and frost- or snow-driven shifts toward old-growth winter range. Across mountainous country, elevation, snowpack, aspect, and access to sheltered winter cover shape movement; verify identification where black-tails overlap other deer and follow current local access, weapon, and legal-animal rules.",
    },
    fieldCareAndPrep: "Choose a broadside or slightly quartering-away shot through the vital chest cavity only when a safe backstop and positive target identification are assured; avoid marginal rear-angle shots and do not shoot through heavy brush. Use a suitable deer cartridge and bullet that provides reliable penetration for the distance and angle, while staying within the hunter’s demonstrated accuracy. After recovery, field-dress promptly, keep hair, dirt, rumen contents, and hands that touched the hide off exposed meat, and cool the carcass quickly with airflow and clean ice or by quartering/boning when pack-out demands it. In warm or wet conditions, separate quarters so heat can escape; in cold alpine or island country, plan meat transport before shooting and follow all local requirements for edible meat. In bear country, blood and gut odor can attract bears: do not leave meat unattended near camp, keep any temporary cache visible and away from camp, approach a disturbed cache cautiously, and never confront a bear or assume game meat can legally be defended with a firearm.",
  },
  /**
   * Sources:
   * - National Park Service, Rocky Mountain National Park — Elk: https://www.nps.gov/romo/learn/nature/elk.htm
   * - National Park Service, Yellowstone National Park — Elk: https://www.nps.gov/yell/learn/nature/elk.htm
   * - Kentucky Department of Fish and Wildlife Resources — Elk basics — Habitat & Movement: https://app.fw.ky.gov/elk101/courses/course1/chapter3.aspx
   * - Colorado Parks and Wildlife — Handling and Eating Game Meat: https://cpw.state.co.us/activities/hunting/handling-and-eating-game-meat
   */
  {
    species: "Elk",
    scientificName: "Cervus canadensis",
    category: "Big Game",
    overview: "North American elk occupy a broad but uneven range, from western mountain and high-elevation summer country to lower winter ranges, with localized restored herds in parts of the Appalachians; they are social grazers that shift elevation and distribution with forage, snow, and cover. Hunters pursue them for substantial, lean venison and demanding big-game encounters, especially when the autumn rut concentrates bulls and cows and makes bulls more vocal and territorial.",
    peakActivityWindow: "The biological peak is the autumn rut, broadly September into October but advancing or retreating with latitude, elevation, weather, and herd; in Tennessee, agency observations place peak bugling mainly in late September–early October with another mid-October pulse, while Yellowstone describes the rut as early September–mid-October. Listen and glass hardest at first and last light, when elk commonly feed, and key on cool weather, fresh snow or changing forage, dawn/evening bugling, fresh rubs, wallows, and the movement of bulls into cow groups; these are biological cues, not a statement of legal season dates.",
    habitatAndScouting: [
      "Find the food-cover edge: open montane meadows, alpine or subalpine grass, burns, clearings, or reclaimed openings adjacent to timber where elk can feed and retreat into security cover.",
      "Map elevation transitions and migration pinch points rather than scouting only a single basin; seasonal movement follows green-up, forage quality, snow depth, and access to lower winter range, so saddles, benches, creek crossings, and narrow valley exits deserve attention.",
      "Glass dawn and evening feeding areas, then inspect the shaded timber, north-facing slopes, brush, and broken benches nearby for beds and midday security; elk commonly feed morning and evening and seek shelter to digest during the day.",
      "During pre-rut and rut, verify fresh rubs, wallows, churned trails, tracks, droppings, hair, and concentrated cow use around meadows; in eastern restoration country, prioritize a mosaic of grass or herbaceous openings, hardwood cover, reclaimed mine benches, and dependable water.",
    ],
    fieldTactics: [
      "Start with a disciplined dawn/evening glassing plan: watch open feed areas from a concealed, downwind vantage, then mark the exact timbered bedding or escape route elk use after sunrise instead of crossing the basin after them.",
      "Use bugles and cow calls sparingly during the rut, first locating the herd and wind before calling; a bull may answer from a satellite position or move to defend cows, but repeated aggressive calling can educate pressured elk and pull animals through unsafe terrain.",
      "Hunt the wind and thermals continuously. Set up where a rising morning thermal or evening drainage pull carries your scent away from a meadow-to-cover route, and abandon the setup when the wind becomes variable rather than trying to overpower it with scent products.",
      "After the rut, reduce calling and hunt food, cover, and security: glass open forage from a distance, then still-hunt or ambush the short route between dense bedding cover and the safest nearby feeding site, adjusting for pressure and snow.",
      "Before any shot, positively identify elk by the whole animal—not antlers alone—and choose a broadside or slightly quartering-away heart-lung presentation with a safe backstop; distinguish elk from moose where ranges overlap and follow all local weapon, access, and tag rules.",
    ],
    regionalNotes: {
      southeastAndGulf: "Elk in the Southeast are localized restoration herds rather than a uniform Gulf-Coast game animal. Kentucky’s elk zone is a large Appalachian mosaic of deciduous forest, active or reclaimed surface mines, and agricultural or cleared openings, while Tennessee emphasizes semi-open forest, mountain meadows, foothills, and valleys; scout grass-herb openings beside hardwood security cover and expect generally shorter, more habitat-driven movements than in western mountain herds.",
      westAndMountains: "The West offers the classic elevation-gradient hunt: elk may use high meadows and alpine forage in summer, descend toward montane valleys and lower winter range, and concentrate around meadow-forest edges during the rut. Migration timing is flexible—snow depth, green-up, drought, fire-created forage, recreation pressure, and access can move elk earlier, later, or onto private land—so current sign and glassing should outrank a fixed calendar or remembered migration date.",
    },
    fieldCareAndPrep: "Treat an elk as a large, heat-retaining carcass: begin field dressing promptly, keep hair, dirt, and digestive contents off the meat, use disposable gloves, and quarter or bone it out when a whole-carcass drag would delay cooling. Get meat into shade and airflow, then refrigeration or ice as soon as practical; Utah State University Extension recommends refrigerating a skinned carcass within about 3–4 hours when air temperature exceeds 45°F and aging only in a clean, dry 34–36°F environment, with wrapped cuts held at 40°F or below. Take only a deliberate heart-lung shot with an adequate, accurate hunting load and a bullet designed for big game; avoid marginal rear or frontal shots and heavily boned impacts that increase wounding and meat damage. Minimize bone-saw contact with the spine and brain, avoid brain, spinal cord, eyes, spleen, tonsils, pancreas, and lymph nodes, and follow the jurisdiction’s CWD-testing and carcass-transport guidance; do not consume meat from a known infected or obviously sick animal. Wash and disinfect knives and surfaces, and cook wild elk thoroughly to at least 165°F.",
  },
  /**
   * Sources:
   * - Wyoming Game and Fish Department — American Pronghorn - A Species Profile: https://wgfd.wyo.gov/wyoming-wildlife/wyoming-wildlife-magazine/american-pronghorn-species-profile
   * - USDA Forest Service — Antilocapra americana: Fire Effects Information System species account: https://www.fs.usda.gov/database/feis/animals/mammal/anam/all.html
   * - Washington Department of Fish and Wildlife — Pronghorn Antelope (Antilocapra americana): https://wdfw.wa.gov/species-habitats/species/antilocapra-americana
   * - Montana Fish, Wildlife & Parks — Pursuing Pronghorn Is as Close as You Can Get: https://fwp.mt.gov/binaries/content/assets/fwp/montana-outdoors/2006/pronghorn23.pdf
   */
  {
    species: "Pronghorn",
    scientificName: "Antilocapra americana",
    category: "Big Game",
    overview: "Pronghorn occupy open grasslands, sagebrush steppe, shrub-grasslands, and desert basins across western and Great Plains North America, where their exceptional eyesight and speed favor wide, unobstructed country. Hunters pursue them for the demanding glass-and-stalk hunt, the distinctive mature buck, and lean, mild meat, while recognizing that their visibility does not make them easy to approach.",
    peakActivityWindow: "Daily movement is commonly strongest around sunrise and sunset, when pronghorn leave or return to feeding and bedding areas, but selective feeding can keep them moving through daylight. The principal biological concentration period is the late-summer-to-fall rut—often mid-September into early October in northern populations, with latitude and elevation shifting the timing—when bucks defend or court groups of does; spring and early summer instead bring fawning, with does using taller shrub and grass cover and young remaining concealed for roughly their first three weeks. Winter severity, drought, snow depth, and changing forage can trigger seasonal movements, and cold-climate herds may follow traditional routes rather than moving on a fixed calendar.",
    habitatAndScouting: [
      "Prioritize expansive, low-rolling country with long sightlines and generally gentle slopes; pronghorn commonly avoid terrain or vegetation that blocks the view for more than brief periods.",
      "Glass mosaics of short grass, forbs, and low sagebrush or other shrubs. Preferred ranges often have roughly 40–60% grasses, 10–30% forbs, 5–20% browse, and low vegetation averaging about 15–24 inches, although local forage composition varies.",
      "Check water sources and wet-season succulent forage, especially in arid country; one Wyoming study found 95% of observed pronghorn within about 3 miles of water, while some apparently suitable range remains unused when summer water is absent.",
      "Mark bedding and travel clues in open cover: low shrubs, shallow washouts, small depressions, taller grass or forbs, and large rocks can provide the limited concealment pronghorn use, while fence crossings and draws can concentrate movement because the animals commonly crawl under rather than jump fences.",
    ],
    fieldTactics: [
      "Begin from a high, concealed observation point and systematically glass with binoculars or a spotting scope; once a herd is located, note its feeding direction, bedding pockets, fence crossings, draws, and the next rise it is likely to skirt.",
      "Plan a route below the skyline and out of the herd’s direct view. Use folds, shallow draws, brush, and terrain undulations as visual screens, and take a wide circling line rather than walking straight at the animals.",
      "Move low, slowly, and intermittently. Freeze when a pronghorn is looking your way, expose only enough of your head to relocate it, and check behind you because nearby animals can appear from the rear and alert the target herd.",
      "Favor a close, supported shooting position—prone, sitting, or kneeling with a bipod or shooting sticks—rather than stretching an uncertain shot across deceptive open-country distances. Range the animal or a landmark, confirm a safe backstop and a clear identification, and shoot only when a calm broadside or slightly quartering presentation gives a reliable vital-zone target.",
      "If the herd bolts, do not chase or fire at running animals. Watch where it settles, record the route and landmarks, and return to glass that country later; pronghorn often run long distances and may reuse the same corridors as weather and forage change.",
    ],
    regionalNotes: {
      northeastAndMidwest: "Pronghorn are chiefly a Great Plains animal in this broad region, with practical opportunity concentrated in open prairie and shrub-grassland west of the tall-crop and forest belt rather than the Northeast. In the Plains, scan large working landscapes, prairie breaks, and accessible water, and expect local or long-distance movement where snow, drought, or forage changes; tall corn, dense woodland, and restricted riparian cover are generally poor places to search.",
      westAndMountains: "This is the species’ core field-guide region, spanning sagebrush basins, Great Basin desert margins, shortgrass prairie, and montane meadows from the northern Rockies to the Southwest. Herds in cold northern country may migrate many miles to escape deep snow, while southern herds often make shorter localized movements; broken mountain country can still hold pronghorn, but search the open benches, broad valleys, parks, and low-slope basins that preserve visibility and running room.",
    },
    fieldCareAndPrep: "Treat the harvest as a rapid-cooling job: after complying with local tagging and evidence-of-sex requirements, bleed and field dress promptly, avoid puncturing the stomach or intestines, and skin, quarter, or bone out without delay in warm or rugged country. Open the neck, shoulders, and hip areas to promote cooling; hang clean meat in breathable, fly-proof game bags in shade with good airflow, never seal warm meat in plastic or leave it on a heat-trapping truck bed, and get it below 40°F as quickly as practical. For the cleanest, most humane harvest, use a rifle and load that you have verified on paper at the distances you expect, prefer a supported broadside heart-lung shot, and pass on running, sharply quartered, obscured, or beyond-your-practiced-range shots; a gut shot both prolongs recovery and contaminates meat. Trim bloodshot or contaminated tissue, refrigerate or freeze promptly, and cook wild game thoroughly rather than eating it raw.",
  },
  /**
   * Sources:
   * - Alaska Department of Fish and Game — Moose Hunting in Alaska: More on Moose & Moose Hunting: https://www.adfg.alaska.gov/index.cfm?adfg=moosehunting.moremoose
   * - Alaska Department of Fish and Game — Moose Hunting in Alaska: Life History: https://www.adfg.alaska.gov/index.cfm?adfg=moosehunting.main
   * - Minnesota Department of Natural Resources — Moose: https://www.dnr.state.mn.us/mammals/moose.html
   * - Maine Department of Inland Fisheries and Wildlife — Moose Hunting Guide: https://www.maine.gov/ifw/docs/Moose-Hunting-Guide.pdf
   */
  {
    species: "Moose",
    scientificName: "Alces alces",
    category: "Big Game",
    overview: "Moose occupy the northern forests and associated wetlands, river valleys, burns, and shrublands of Alaska and Canada and extend into parts of the northeastern and north-central United States; some are local residents while others make substantial seasonal movements. They browse willow, birch, aspen, maple, and other woody plants, use aquatic vegetation in the growing season, and are pursued primarily for their exceptionally large yield of lean, useful meat as well as the demanding North Woods hunting experience.",
    peakActivityWindow: "Biologically, the strongest fall concentration and calling opportunity is the rut, generally from late September into early October in Maine and Minnesota, with timing shifting by latitude, elevation, and local population; bulls shed velvet and move toward rutting areas as they seek cows. Moose are chiefly crepuscular, so prioritize the first and last hours of daylight, especially on cool mornings and evenings; during warm parts of the day, bulls may hold on higher, shaded terrain, while post-rut animals continue moving to find cows and browse.",
    habitatAndScouting: [
      "Prioritize 5- to 15-year-old clear-cuts, burns, windthrows, and other young stands with abundant wrist-sized saplings; these provide the willow, birch, aspen, maple, and other browse that supports moose through the growing season and winter.",
      "Work the edges of shallow ponds, marshes, lakes, rivers, and wet stream bottoms, where aquatic plants and shoreline browse concentrate feeding activity; look for feeding bays, muddy entries, and trails through wet ground.",
      "Read fresh sign rather than relying on a summer sighting: clipped browse or a 6- to 8-foot browse line, pellet groups, large two-part tracks with dewclaws, wallows, and freshly rubbed or thrashed trees all help identify current use.",
      "Use aerial imagery and topographic maps to connect food, cover, and travel: old clear-cuts with remaining softwood cover, low passes, creek and river crossings, and sheltered rutting or bedding cover are productive places to glass and to plan a realistic pack-out route.",
    ],
    fieldTactics: [
      "Hunt with the wind in your face and continually test it; moose have acute smell and hearing, and a backwind can contaminate an otherwise good approach well before the animal is visible.",
      "Glass from below the skyline and from cover such as stumps or trees. Hold binoculars steadily on small sectors instead of sweeping continuously, and search for an ear, antler flash, dark shoulder, or moving leg in dense vegetation.",
      "During the rut, use restrained calling only where legal and appropriate, then set up where a bull must cross a shoreline, creek, low pass, or opening between cover and browse. Listen at dawn and dusk for grunts, antler clashes, and breaking branches before moving.",
      "Still-hunt slowly along fresh tracks and browse in wet margins and young forest, pausing often; wear quiet wool or fleece and let the wind and terrain dictate each short move rather than covering ground quickly.",
      "Before taking a shot, confirm the animal, sex and any applicable legal requirement, establish a safe backstop, and choose a broadside or slight quartering-away vital-zone shot with a rifle, bow, or crossbow setup appropriate for moose and practiced at the actual distance. Avoid head, neck, frontal, or heavily quartering shots; a hit moose may travel well over 100 yards with little immediate blood, so mark the last-seen point and recover methodically.",
    ],
    regionalNotes: {
      northeastAndMidwest: "In Maine and northeastern Minnesota, focus on regenerating commercial forest, young stands after logging or wind damage, and the dense network of ponds, lakes, rivers, and wetlands. The regional rut commonly begins in late September and runs into early October, but local conditions and latitude shift the peak; in warm weather, check higher or shaded terrain and hunt the cooler dawn and late-afternoon periods.",
      westAndMountains: "In Alaska and the western mountain states, moose are strongly associated with recently burned shrublands, timberline plateaus, major river corridors, willow-filled valleys, and low mountain passes; they generally avoid open tundra and seldom occupy the highest mountain elevations. Seasonal movement can range from a few miles to many tens of miles, and in some populations bulls move from mountain summer range toward lowland or subalpine rut areas, so scout current fall range rather than assuming summer locations persist.",
    },
    fieldCareAndPrep: "Plan the extraction before the shot: a mature moose can yield hundreds of pounds of meat, so favor an animal within a practical pack, sled, boat, or vehicle plan. Once the animal is confirmed dead and tagged as required, approach from behind because post-mortem leg movement can injure a hunter; field-dress promptly, keep hair, dirt, rumen contents, and urine off the meat, remove the hide and quarter when necessary, place each quarter in clean breathable game bags, and get the meat into shade and onto ice or refrigeration quickly. Maine IFW emphasizes that meat temperature—not merely air temperature—controls spoilage and recommends rapid quartering, especially in warm conditions; use a processor or experienced butcher when the scale of the animal exceeds your equipment. For the shot, use a practiced, adequate big-game combination with a controlled-expansion projectile and wait for a clear broadside or quartering-away presentation; after the shot, wait briefly, mark the last point seen, and follow sign carefully rather than assuming a lack of immediate blood means a miss.",
  },
  /**
   * Sources:
   * - New Hampshire Fish and Game Department — Black Bear: https://www.wildlife.nh.gov/wildlife-and-habitat/species-occurring-nh/black-bear
   * - North Carolina State University Cooperative Extension — Black Bear: https://content.ces.ncsu.edu/black-bear
   * - Kentucky Department of Fish & Wildlife Resources — Black Bears: https://fw.ky.gov/Wildlife/Pages/Black-Bears.aspx
   * - Massachusetts Division of Fisheries and Wildlife — How to prepare and cook black bear meat: https://www.mass.gov/info-details/how-to-prepare-and-cook-black-bear-meat
   */
  {
    species: "Black Bear",
    scientificName: "Ursus americanus",
    category: "Big Game",
    overview: "The American black bear ranges across much of Canada, the United States, and parts of Mexico, occupying habitats from coastal swamps and broadleaf forests to mountain timber and, locally, arid country where food and cover persist. It is generally solitary, secretive, and omnivorous, and hunters pursue it for challenging close-range big-game hunting, substantial table fare and fat, and participation in carefully managed harvests; local regulations and population objectives always govern whether, where, and how it may be hunted.",
    peakActivityWindow: "Activity is strongest from spring emergence through fall, with timing shifting by latitude, elevation, weather, sex, and food conditions. After den emergence—often late March or early April in colder eastern populations—bears key on newly green vegetation and carrion; summer brings berries, insects, and breeding movements, while late summer into autumn produces hyperphagia as bears intensively seek calorie-dense mast such as acorns, beechnuts, hickory nuts, fruits, and residual crops before denning. Dawn and dusk are reliable movement periods, although bears in heavily settled areas may shift more movement into darkness; in warmer regions some bears remain active through much of winter.",
    habitatAndScouting: [
      "Prioritize large, relatively unfragmented forest blocks that combine mature mast-producing hardwoods with young cuts, dense understory, and low human disturbance; these provide both seasonal food and security cover.",
      "Glass or still-hunt the edges of oak, beech, and hickory stands, fruiting shrubs, berry patches, orchards, and residual-grain or corn fields, then confirm current use with fresh tracks, scat containing mast or fruit, overturned logs, clawed trees, and feeding sign.",
      "Map wetlands, beaver ponds, stream bottoms, seeps, and riparian corridors adjoining thick cover; bears need regular water and commonly use these moist travel routes, especially where they connect feeding areas and bedding cover.",
      "Look for rugged escape cover and denning or bedding structure—rock outcrops, hollow or downed trees, logging slash, laurel/rhododendron thickets, and brushy understory—near food, but avoid assuming a den or bedding site is occupied without current sign and lawful access.",
    ],
    fieldTactics: [
      "Scout food first and hunt the freshest food source, not a generic ‘bear woods’: relocate cameras, glassing points, and stands as berry, crop, and mast availability changes, and treat a mast failure as a reason to search wider rather than cling to an old pattern.",
      "Set up downwind of a heavily used feeding edge or travel corridor with a clear, safe view into the food and adjacent cover; bears rely strongly on smell, so control human odor and minimize access noise without sacrificing a safe shooting position.",
      "Hunt the first and last light movement windows, while checking local rules before using any bait, hounds, bait-site placement, or other method; never let a tactic place a hunter between a bear and dense escape cover or create an unsafe close encounter.",
      "Identify the bear carefully before the shot, especially where cubs may be present; use optics, wait for an unobstructed broadside or quartering-away presentation, and pass on an uncertain age, sex, or target rather than forcing a shot through brush.",
      "After a hit, mark the exact last-seen location, allow an appropriate recovery interval, and approach cautiously with the firearm ready and a partner if possible; a wounded bear can be dangerous, and local wildlife officers or a qualified tracking/recovery professional should be involved when recovery is uncertain.",
    ],
    regionalNotes: {
      northeastAndMidwest: "In the Northeast and Great Lakes, extensive mixed forest, wetlands, and thick understory are core habitat; spring bears often concentrate on newly emerged greens, while autumn scouting should follow the year’s acorn, beechnut, and hickory-nut crop. Bears commonly move at dawn and dusk, but human pressure can push activity later; rugged, remote cover and unfragmented travel routes are often more valuable than a single food tree.",
      southeastAndGulf: "Southern Appalachian, Gulf-coast, and Florida populations use a broader mix of forests, swamps, bays, pocosins, riparian corridors, orchards, and agricultural edges. Denning and winter activity are less synchronized than in the North—some bears may remain active through winter—and warm-season breeding and fruit pulses can keep bears moving at times that differ substantially from northern patterns; use current sign, not a calendar assumption.",
      westAndMountains: "In the Rockies, Sierra, and other western mountain country, elevation and snow can shift denning, green-up, berry ripening, and mast timing by weeks or more. Focus on productive drainages, avalanche chutes and burns with succulent regrowth, berry slopes, oak or other mast pockets where present, and secure escape cover; glass from a distance and account for long travel routes, steep terrain, and rapid weather changes.",
    },
    fieldCareAndPrep: "Follow the jurisdiction’s legal tagging, reporting, salvage, and transport requirements, and use a qualified wildlife officer or experienced professional processor when local rules or field conditions are unclear. After the animal is confirmed dead and tagged, field-dress promptly, skin as soon as practical, and cool the carcass rapidly; if skinning is delayed, pack the body cavity with ice while keeping meat clean. Trim insulating fat from the red meat if desired and reserve clean fat for rendering. For the shot, favor a broadside or quartering-away vital-zone hit with a legal, adequate-penetration big-game setup; avoid head shots, frontal shots, and marginal angles through heavy shoulder or brush. Bear meat can carry Trichinella, so freezing, smoking, curing, or color is not a substitute for heat: cook the thickest portion to at least 165°F for 3 minutes (170°F is an easy safety margin), with no pink meat or raw fluid near bone or joints.",
  },
  /**
   * Sources:
   * - U.S. Geological Survey — Wild Turkey Talk: https://www.usgs.gov/news/featured-story/wild-turkey-talk
   * - National Wild Turkey Federation — Wild Turkey Habitat: https://www.nwtf.org/content-hub/wild-turkey-habitat
   * - Montana Fish, Wildlife & Parks — Hunt By Species: Turkey: https://fwp.mt.gov/hunt/regulations/turkey
   * - Oregon Department of Fish and Wildlife — Turkey Hunter’s Bounty: https://myodfw.com/articles/turkey-hunters-bounty
   */
  {
    species: "Wild Turkey",
    scientificName: "Meleagris gallopavo",
    category: "Upland & Small Game",
    overview: "Wild Turkey is broadly distributed across much of North America, using a mosaic of mature and regenerating woodland, openings, grass, and riparian cover rather than unbroken forest alone. It is a wary, ground-feeding omnivore that roosts in trees, travels between food, water, and cover, and is pursued because its spring courtship, vocal gobbling, challenging fieldcraft, and excellent table meat make it one of the continent’s premier game birds.",
    peakActivityWindow: "Courtship activity builds in spring, but its onset varies with latitude, elevation, weather, and subspecies: winter flocks begin to loosen, gobblers display and gobble to attract hens, and hens shift toward nesting cover. Daily vocal activity is usually strongest from the pre-dawn roost period through the first hours after sunrise, while feeding and movement often increase after fly-down and again later in the day; clear, calm, warming conditions can stimulate display, whereas cold, heavy snow, strong wind, or rain can suppress gobbling. In fall and winter, acorn and other mast availability, snow depth, and access to water shift where birds concentrate, so biological activity should not be confused with variable legal season dates.",
    habitatAndScouting: [
      "Locate mature trees with large, usable limbs—often the biggest trees available and, in western country, sheltered ponderosa pine or cottonwood-type roost structure—then inspect the ground below for concentrated droppings and feathers.",
      "Prioritize edges where open fields, pastures, forest clearings, burns, or grass meet woodland; these transition zones provide feeding space, visibility, and travel routes between roosts and daytime cover.",
      "Find fresh scratching in leaf litter, acorn or other mast beneath oaks and hickories, waste grain or green forage in openings, and insect-rich grass or low vegetation; freshness matters more than a historic sign pile.",
      "Check seeps, springs, streams, ponds, and wet riparian ground for tracks and crossings, and map nearby brushy nesting cover, open understory, and protected escape or travel cover; dust bowls and regularly used strut areas are additional indicators of repeated use.",
    ],
    fieldTactics: [
      "Scout from a distance before hunting and mark the roost, likely fly-down route, feeding area, water, and strut ground; birds commonly reuse productive areas, but abandon or change them after disturbance.",
      "For a spring gobbler, set up before daylight within reasonable calling distance of the roost, using a large-backed tree or other natural concealment; begin with soft tree calls and adjust to the bird’s response rather than overcalling.",
      "Favor an uphill or same-ridge setup when terrain permits, with a fairly open shooting lane and a natural obstacle, field edge, or topographic feature that encourages the bird to approach where it can be identified safely.",
      "Call from cover and remain exceptionally still—mask face, hands, bow or shotgun glare, and unnecessary movement—because turkeys have keen vision and hearing; if a bird hangs up, reposition only when terrain or vegetation hides the movement.",
      "Pattern the shotgun and load/choke combination before hunting, establish a conservative maximum ethical range, and take only a clearly identified bird with the bead or sight centered on the small head-and-neck target area; do not stalk or move toward a turkey while calling because another hunter may be present.",
    ],
    regionalNotes: {
      northeastAndMidwest: "Eastern Wild Turkeys dominate much of this region. Concentrate on oak-hickory mast, hardwood roosts, field and pasture edges, riparian corridors, and spring green-up; in northern areas, deep snow can push birds toward conifer cover, south-facing slopes, exposed travel routes, and remaining food. Spring flocks may shift substantially from winter locations as hens seek nesting cover, so early-season observations are not a guarantee of later distribution.",
      southeastAndGulf: "Eastern birds are common across much of the Southeast, with Osceola birds in peninsular Florida and Rio Grande influence in portions of Texas and adjacent areas. Pine savannas, prescribed-burn openings, managed fields, river bottoms, and mixed hardwoods can be more useful than dense, closed pine stands; in hot or dry conditions, water, shade, and green forage become particularly important. Expect breeding behavior and green-up to arrive earlier in the lowlands than at northern or upland sites, and treat rainfall and local mast production as major movement cues.",
      westAndMountains: "Merriam’s and Rio Grande birds use a more open landscape than many eastern birds, often combining ponderosa or other roost trees with grassy parks, meadows, creek bottoms, agricultural edges, and brushy escape cover. In mountain country, elevation, snowpack, aspect, and spring green-up can move birds between wintering and breeding areas; glass open slopes from a high vantage in late afternoon, then approach a roosted bird quietly without crossing exposed terrain. Private-land access and local subspecies distribution vary widely, so verify access and identification before hunting.",
    },
    fieldCareAndPrep: "Use a safe, deliberate shot rather than body shooting: pattern the shotgun, keep range within the tested pattern, and target the head and neck only on a positively identified bird; follow-up shots must be made with the firearm controlled and the bird clearly safe to approach. After recovery, unload and secure the firearm, comply with local tagging and carcass-identification requirements, and cool the turkey promptly by field dressing it, removing the crop and entrails carefully, and allowing air into the body cavity. Transport it in a clean cooler with sealed ice so meltwater does not soak the carcass; keep the meat clean and dry, and avoid bruising it by dragging or tossing the bird. Pluck and retain the skin for roasting if desired, or skin and separate breast, leg, and thigh meat; remove tough connective tissue from breast portions, and cook wild turkey thoroughly without overcooking the lean breast. Check current local rules for any required attached head, wing, or other identifying parts and for approved methods of dispatching a wounded bird.",
  },
  /**
   * Sources:
   * - Georgia Department of Natural Resources — Waterfowl 101: https://georgiawildlife.com/sites/default/files/wrd/pdf/hunting/Waterfowl%20Hunting%20101-DNR%20web%20version.pdf
   * - Florida Fish and Wildlife Conservation Commission — Guide to Hunting Waterfowl in Florida: https://myfwc.com/media/16814/waterfowlguide.pdf
   * - Ducks Unlimited — Tactics for Migrating Ducks: https://www.ducks.org/hunting/waterfowl-hunting-tips/tactics-for-migrating-ducks
   * - Ducks Unlimited — Waterfowler’s World: Game Care and Processing: https://www.ducks.org/hunting/waterfowl-hunting-tips/waterfowlers-world-game-care-and-processing
   */
  {
    species: "Ducks",
    scientificName: "Anatidae (ducks; multiple species)",
    category: "Waterfowl & Migratory",
    overview: "“Ducks” covers a diverse North American group rather than one uniform quarry: dabbling ducks commonly work shallow marshes, flooded timber and grain, while diving ducks favor deeper lakes, rivers, estuaries and coastal bays. Many species migrate along major flyways, but routes, timing and habitat use vary with latitude, weather, water levels and food, so hunters must identify birds positively before shooting. Hunters pursue them for challenging wing-shooting, excellent table fare when handled well, and the direct connection between harvest and wetland conservation funding.",
    peakActivityWindow: "Daily movement is usually strongest from the pre-sunrise roost flight into feeding habitat, with another feeding movement often developing late in the day; avoid disturbing the roost itself. Seasonal movement is species- and latitude-dependent: blue-winged teal are relatively calendar-driven by shortening day length and may begin southbound movement in late summer or early fall, whereas mallards and many divers often move when cold fronts, freezing temperatures and ice remove feeding or resting habitat. Watch for a strong front, falling temperatures, clear post-front skies, favorable winds, newly arrived birds on large water, and changing water levels; a thaw can produce a shorter reverse movement, so these are biological cues, not fixed legal-season dates.",
    habitatAndScouting: [
      "At first light, glass the water from a distance and mark the actual roost-to-feed flight rather than assuming that attractive habitat is being used; note the direction, height and species mix of birds.",
      "For dabblers, prioritize shallow water with exposed mud, emergent cover, moist-soil seed plants, flooded crop residue or mast-producing timber; rising water can open new feeding edges, while falling water can concentrate food in remaining pools.",
      "For divers such as scaup, redheads, ring-necks and canvasbacks, check larger, deeper lakes, rivers, coastal bays and brackish lagoons, especially where open water borders submerged vegetation, mollusk-rich bottom or protected loafing areas.",
      "Track weather and water conditions with repeated visits: a cold front, freeze-up, thaw, tide or reservoir-level change can relocate birds quickly, and a fresh concentration of ducks on a field or shoreline is stronger evidence than habitat appearance alone.",
    ],
    fieldTactics: [
      "Classify the birds before choosing a setup: build a shallow-water, edge or timber ambush for dabblers and a deeper-water, open shoreline or point setup for divers; do not treat a mixed Anatidae flock as one species with one pattern.",
      "Set decoys where scouting shows ducks want to land, leaving a visible landing pocket and placing the hide with the prevailing wind at the hunter’s back or quartering across the pocket; keep the spread appropriate to the local mix instead of relying on a large generic display.",
      "Hunt the first usable feeding flight after the roost and, when scouting confirms a second movement, reposition for the later feed; never set up in or shoot toward the roost, and do not keep hunting a spot after birds have shifted because of pressure.",
      "Use calls sparingly and match the birds’ behavior: light, responsive calling can finish interested dabblers, while divers often need less calling and more precise concealment, positioning and decoy placement; stop calling when birds are already committed or veering away.",
      "Pattern the shotgun with the exact legal nontoxic load and choke, establish a personal maximum range, and take only a clear species-identified bird inside that pattern; favor a controlled crossing or slightly quartering shot, then mark the fall and retrieve immediately with a trained dog, boat or safe wading plan.",
    ],
    regionalNotes: {
      northeastAndMidwest: "The Atlantic and Mississippi flyways can produce rapidly changing mixtures of local birds and migrants. In prairie and agricultural portions of the Midwest, scout shallow staging wetlands, flooded grain and nearby refuge water, then check large water again after a cold front; in the Northeast and Great Lakes, freeze-up, wind and open-water pockets can shift dabblers and divers between bays, rivers, reservoirs and flooded timber. Local species composition may include mallards, black ducks, wood ducks, teal, wigeon, scaup and ring-necks, so identification and species-specific limits matter.",
      southeastAndGulf: "Wintering ducks use cypress and bottomland timber, shallow marsh, rice or other flooded agriculture, coastal bays, brackish lagoons and large reservoirs. Dabblers commonly use shallow vegetated edges, while redheads, scaup and other divers may stage on open Gulf water or deeper lakes; tides, wind, water-level management and submerged vegetation can matter as much as a cold front. Resident or regional birds such as mottled ducks and wood ducks may be present alongside migrants, making careful identification essential.",
      westAndMountains: "The Pacific, Central and Pacific Flyways span coastal estuaries, inland marshes, valley reservoirs, prairie potholes and high-elevation or mountain basins, so elevation and freeze-up can make timing highly local. In the West, check shallow marsh and flooded agricultural habitat for dabblers, and larger deep reservoirs, rivers and estuaries for divers; drought, irrigation, reservoir drawdown and managed wetlands can concentrate birds or erase otherwise promising habitat. Species mixtures may include mallards, pintails, wigeon, teal, gadwalls, canvasbacks, redheads and scaup, with local composition changing sharply along the flyway.",
    },
    fieldCareAndPrep: "Recover every bird promptly and cool it immediately: keep birds shaded, hang them or lay them breast-up, and do not pile warm carcasses because trapped heat can sour meat. In warm conditions, clean or chill birds as soon as possible; if a pellet has entered the abdomen, gutting can speed cooling, and during processing remove feathers, bloodshot tissue and every accessible pellet or damaged wound channel. Pluck teal and grain-fed puddle ducks when the skin and fat are clean, but skin or breast out badly shot birds, older birds or birds with off-colored fat; species, age and diet affect flavor. Use a thin flexible knife, rinse cleaned meat with cold water, refrigerate promptly, and freeze in labeled airtight packages. Use only federally and locally legal nontoxic shotshells, match load and choke to the bird and pattern the combination before hunting; never stretch beyond the gun’s effective pattern or shoot at an unidentified bird, and follow current local transport, tagging and possession rules.",
  },
  /**
   * Sources:
   * - Ducks Unlimited — Canada Goose species profile: https://www.ducks.org/hunting/waterfowl-id/canada-goose
   * - Ducks Unlimited — The Ultimate Guide to Hunting Canada Geese: https://www.ducks.org/hunting/goose-hunting-tips-tactics/the-ultimate-guide-to-hunting-canada-geese
   * - Washington Department of Fish & Wildlife — Canada Geese (Branta canadensis): https://wdfw.wa.gov/species-habitats/species/branta-canadensis
   * - Penn State Extension — Proper Field Dressing and Handling of Wild Game and Fish: https://extension.psu.edu/proper-field-dressing-and-handling-of-wild-game-and-fish
   */
  {
    species: "Canada Goose",
    scientificName: "Branta canadensis",
    category: "Waterfowl & Migratory",
    overview: "Canada Geese range across North America from Arctic breeding grounds to the Gulf of Mexico, using wetlands, reservoirs, pastures, lawns, and agricultural fields; some populations migrate long distances while others remain resident. Hunters pursue them for abundant, challenging flights, strong table fare when handled well, and the chance to intercept predictable movements between secure roost water and feeding grounds.",
    peakActivityWindow: "The most pronounced hunting activity generally occurs during fall migration and wintering, but the biological window shifts with latitude, weather, subspecies, and resident-versus-migrant status: far-northern breeders begin southbound movement in late August or September, commonly reach wintering areas in October-November, and spring movement follows the retreating snow line, beginning as early as February in some populations. Daily flights are often strongest around dawn and dusk between roost water and feeding fields, while late-summer post-molt flocking increases as adults and young regain flight and concentrate at reliable food; open water, fresh snow, freezing temperatures, and newly exposed waste grain can redirect birds locally.",
    habitatAndScouting: [
      "Locate secure roost water first—marshes, reservoirs, river bends, coastal wetlands, or ponds—and watch the exact flight line to feeding ground rather than assuming the nearest field is the destination.",
      "Prioritize harvested corn and other grain fields, winter cereal, pasture, short grass, and mowed areas adjacent to water; fresh droppings, clipped vegetation, tracks, and concentrated grain hulls identify active feeding spots.",
      "Scout from a distance after birds leave, then mark the freshest feeding concentration and note wind direction, approach height, landing side, and any field-edge ditch, hedgerow, stubble row, or terrain dip that conceals hunters.",
      "Check for population-specific movement: resident flocks may use the same urban or suburban park, golf-course, lawn, or reservoir complex year-round, while migrants may appear suddenly after cold fronts and shift as snow or food availability changes.",
    ],
    fieldTactics: [
      "Hunt the verified feeding X when permission allows, but favor the best concealed position over a mathematically exact center; set blinds in crop stubble, tall grass, a shallow depression, or a field edge where approaching birds cannot silhouette the hunters.",
      "Build the spread around the birds actually observed: use mostly relaxed feeder postures with a smaller number of active sentries or walkers, place the likely landing hole upwind, and vary size and layout when educated local geese stop finishing.",
      "Keep calling purposeful and responsive rather than constant; use a flag or call to gain attention, then reduce movement and sound once the flock commits, especially with wary late-season birds.",
      "Arrange a clear, safe shooting lane and designate one caller or leader to control communication and the group’s shooting decision; take only close, identifiable birds inside each hunter’s effective pattern, with all muzzles and zones managed safely.",
      "When decoys fail or access is limited, scout the entry and exit flight lanes and hide beneath them, or use fencerows and topographic cover for a patient jump approach; pass- and jump-shoot only at ethical range and never at marginal or unsafe angles.",
    ],
    regionalNotes: {
      northeastAndMidwest: "Atlantic and interior populations use a mix of coastal marshes, inland reservoirs, river systems, pasture, and grain fields. In the Midwest, Mississippi Flyway concentrations and waste-corn fields can produce repeatable roost-to-feed flights, but resident giant geese may remain near city lakes and park lawns; expect timing to vary with latitude, snow cover, and the arrival of northern migrants.",
      southeastAndGulf: "Wintering Canada Geese occur broadly in the Southeast and Gulf region, with some resident flocks present year-round. Focus scouting on reservoirs, city lakes, irrigation or drainage ponds, coastal and freshwater marshes, pasture, lawns, and grain fields; warm-weather resident birds may pattern more consistently than migrants, while cold fronts can add new flights and alter field use.",
      westAndMountains: "Western populations use mountain lakes and wetlands, river valleys, reservoirs, coastal marshes, irrigated agriculture, and urban park water. Alaska-breeding birds can winter from western Canada into the southern United States, whereas some western subspecies and resident flocks move little; identify the local population before hunting, and take extra care with look-alike smaller Canada/Cackling Geese and any locally protected or specially managed population.",
    },
    fieldCareAndPrep: "Choose a clean, close shot and avoid gut shots; use only legal non-toxic waterfowl ammunition, pattern the shotgun with the intended load and choke, and do not stretch beyond the range at which the pattern retains reliable pellet density. Retrieve promptly, wear gloves, remove visible feces, dirt, feathers, and bloodshot tissue, and eviscerate carefully without rupturing the intestines or gallbladder. Prop the cavity open, keep birds out of sun, separate warm carcasses rather than piling them, and cool them quickly to about 35–40°F on ice; clean and dry the cavity with paper towels, and keep heart and liver separately chilled if retained. Plucking with the skin on preserves moisture for roasting, while cleanly breasting or legging suits quick processing; discard birds with offensive odor, green discharge, or abnormal black blood or clots, and cook thoroughly while following all local identification and possession requirements.",
  },
  /**
   * Sources:
   * - Pennsylvania Game Commission — Ring-necked Pheasant: https://www.pa.gov/agencies/pgc/wildlife/discover-pa-wildlife/ring-necked-pheasant
   * - Minnesota Department of Natural Resources — Ring-necked pheasant: https://www.dnr.state.mn.us/birds/ringneckedpheasant.html
   * - Pheasants Forever — Pheasant Facts: https://www.pheasantsforever.org/what-we-do/habitat-conservation/pheasant-facts/
   * - USDA Forest Service, Fire Effects Information System — Phasianus colchicus: https://www.fs.usda.gov/database/feis/animals/bird/phco/all.html
   */
  {
    species: "Ring-Necked Pheasant",
    scientificName: "Phasianus colchicus",
    category: "Upland & Small Game",
    overview: "An introduced but well-established North American game bird, the Ring-Necked Pheasant is most abundant in agricultural country where grasslands, grain fields, wetlands, and brushy edges occur together, from the Prairie provinces and Great Lakes region west into the Great Plains and locally through the Intermountain West. It is a ground-foraging, wary bird that usually runs into cover before flushing explosively, and hunters pursue it for challenging short-range flight shots, strong table meat, and the appeal of working productive upland habitat with a dog or walking partners.",
    peakActivityWindow: "Biological activity is most conspicuous from spring into early summer, when roosters defend territories and crow most at dawn and dusk, and again in fall and winter when birds concentrate around waste grain, weedy feeding areas, and secure cover. For field scouting, use the autumn shift from dispersed nesting and brood habitat toward grain fields, cattail marshes, shelterbelts, and dense brush; cold, snow, and strong wind can further push birds into thick thermal cover, while exact timing varies with latitude, crop harvest, weather, and elevation rather than tracking a fixed migration.",
    habitatAndScouting: [
      "Prioritize farms and old fields where undisturbed grass or forb cover meets corn, wheat, soybean, or other grain fields; pheasants need these adjacent food and concealment resources rather than a single uniform cover type.",
      "Check grassy roadsides, fence lines, drainage ditches, wetlands, hayfields, and overgrown pastures for nesting and brood habitat, especially where vegetation is tall, leafy, and structurally diverse.",
      "In fall and winter, inspect cattail marshes, brushy sloughs, shelterbelts, conifer pockets, creek bottoms, and stiff-stemmed native-grass stands near waste grain; these are likely refuge and roosting sites during severe weather.",
      "Look for tracks, droppings, dusting bowls, scratch marks in litter, feathers, and feeding sign along field edges, then glass likely escape routes and the downwind side of cover where a running bird may turn before flushing.",
    ],
    fieldTactics: [
      "Hunt the edge mosaic rather than the middle of a monoculture: walk the seam between dense grass or cattails and standing grain, brush, or a weedy ditch, where pheasants can feed while remaining close to escape cover.",
      "Use a steady, deliberate push with one or more hunters and keep blockers on likely end routes; pheasants often run ahead through cover and flush at the boundary or when pressured toward the last thick escape strip.",
      "Work a pointing or flushing dog into the wind through cover that is dense enough to hide birds but open enough for the dog to penetrate, and be ready for a sudden, steep flush at close range.",
      "After the first flush, mark the bird's direction and hunt the next piece of connected cover rather than assuming the covey or scattered birds are gone; pheasants commonly run, land, and hold in the nearest heavy cover.",
      "When birds are wary or heavily pressured, approach quietly and use natural terrain, wind, and cover to avoid showing yourself; concentrate on safe, clearly identified crossing shots and pass on low birds or shots toward people, livestock, roads, or buildings.",
    ],
    regionalNotes: {
      northeastAndMidwest: "This is the core practical region, especially the agricultural and prairie portions of the Midwest and southern Canadian Prairie/Great Lakes country. Focus on alfalfa or mixed hay, grass waterways, cattail wetlands, brushy fencerows, shelterbelts, and harvested grain; in Minnesota and similar northern areas, birds make seasonal movements between breeding cover and wintering cover in response to food and weather even though they are not true long-distance migrants.",
      westAndMountains: "In the West, distribution is patchier and often tied to irrigated agriculture, river bottoms, CRP or other planted grasslands, wheat stubble, sagebrush-steppe grasslands, and brush or cattail cover rather than continuous pheasant range. Elevation and local water availability matter: scout productive valley farms and riparian edges first, then use dense winter cover adjacent to grain or other high-energy food; do not assume every mountain basin or dry upland holds birds.",
    },
    fieldCareAndPrep: "Retrieve birds promptly, keep them shaded, and cool them as soon as practical; avoid leaving a warm carcass compressed in a game vest or vehicle. Pluck or skin according to the intended recipe, remove the entrails while minimizing puncture of the gut, trim away bloodshot or contaminated tissue, and separate breast and leg meat if convenient; chill clean meat on ice and refrigerate or freeze it promptly. Pheasant breasts are lean and dry easily, so gentle cooking with moisture or a protective wrap helps, while legs benefit from slower cooking. Use a properly patterned shotgun and shot size/load suited to the range, take only a safe, fully identified bird, and follow the jurisdiction's current rules on species, sex, non-toxic shot, transport, and tagging; no field tactic overrides those requirements.",
  },
  /**
   * Sources:
   * - U.S. Fish and Wildlife Service — February 2025, Bird of the Month - Mourning Dove: https://www.fws.gov/story/2025-02/february-2025-bird-month-mourning-dove
   * - Iowa Department of Natural Resources — Mourning Dove: https://www.iowadnr.gov/media/6995/download
   * - U.S. Department of Agriculture, Forest Service, Rocky Mountain Research Station — Zenaida macroura - Fire Effects Information System: https://www.fs.usda.gov/database/feis/animals/bird/zema/all.html
   */
  {
    species: "Mourning Dove",
    scientificName: "Zenaida macroura",
    category: "Waterfowl & Migratory",
    overview: "Mourning Doves occupy open and semi-open country across the lower 48 states, southern Canada, Mexico, the Caribbean, and Central America, with many northern birds moving south for winter. They are ground-feeding seed specialists that use scattered trees, field edges, utility wires, and dependable water, and hunters pursue them for fast, challenging pass-shooting and excellent table fare in a widely distributed migratory game bird.",
    peakActivityWindow: "Biological movement is most evident from late summer into early fall, when young birds begin southward movement and adults follow; the timing shifts with latitude, weather, and local food availability rather than occurring on one fixed date. Within a day, doves commonly make concentrated feeding flights in the morning and again late afternoon, with midday loafing or watering; spring return and courtship begin earlier in the South and later farther north, while breeding and repeated nesting can continue through much of the warm season.",
    habitatAndScouting: [
      "Prioritize harvested or low-standing grain fields, especially corn, sorghum, wheat, millet, and sunflower, where waste seed is exposed on bare soil; doves pick food from the ground rather than cling to stalks.",
      "Find the seam between feeding ground and scattered roost or nesting cover: shelterbelts, conifers, hedgerows, woodland edges, fence rows, and isolated trees or utility wires are reliable loafing and staging structure.",
      "Check water sources with a bare, gently accessible shoreline or open mud margin, including stock tanks, ponds, livestock troughs, and small pools; doves require water daily and may travel several miles between food and water.",
      "Look for fresh droppings, feather piles, tracks in dust, and repeated flight lines crossing field corners, hedgerows, or roads. Confirm use by glassing at first and last light and by watching where birds leave roost cover and where they settle after feeding.",
    ],
    fieldTactics: [
      "Scout the actual flight line rather than assuming the biggest field is best, then set up beneath a crossing route between food, water, and roost cover while keeping a safe, unobstructed shooting lane.",
      "Use a low-profile blind, natural vegetation, or existing structure and keep movement minimal; Mourning Doves have excellent eyesight, and sudden motion is often more damaging than imperfect camouflage.",
      "Set up on the downwind or crosswind side of a feeding field or water approach when practical, because birds commonly offer crossing or quartering targets there; avoid positioning where missed shots could endanger roads, buildings, livestock, or other hunters.",
      "Use decoys sparingly on an open patch, bare shoreline, or field edge where arriving birds can see them, but let observed bird traffic determine placement. Do not scatter feed or otherwise bait birds; comply with the applicable law and landowner rules.",
      "Pattern the exact shotgun and load before hunting and practice incoming, crossing, and departing targets with clays. A light 20- or 12-gauge load with an open-to-moderate choke is commonly effective at ordinary dove ranges, but take only birds inside the range at which the pattern gives a dense, ethical hit.",
    ],
    regionalNotes: {
      northeastAndMidwest: "In the Northeast and Midwest, concentrate on harvested grain, sunflower or weed-seed fields, mown hay or grass areas, and bare-edged water near shelterbelts and farmstead trees. Northern birds generally show stronger late-summer and fall movement, and local concentrations can change quickly after harvest, cold fronts, or crop disturbance; Iowa agency guidance also documents both eastern and western forms in the central region, so migration timing is not uniform across the area.",
      southeastAndGulf: "The Southeast and Gulf Coast hold resident or semi-resident birds alongside migrants, so wintering and local birds may remain available where open fields, pine or hardwood edges, roadsides, yards, and livestock water are interspersed. In this warmer region, nesting and multiple broods can extend later than in the north; scout current seed and water use rather than relying on a single migration peak.",
      westAndMountains: "Across the West, Mourning Doves use irrigated agriculture, desert washes and river bottoms, open woodland edges, sagebrush or grassland openings, ranch fields, and scattered trees around stock water. Elevation, aridity, and cold fronts create sharp local differences: birds may move from higher breeding areas toward valleys and desert wintering habitat, while reliable water and recently disturbed ground can matter more than broad landscape acreage.",
    },
    fieldCareAndPrep: "Retrieve birds promptly, keep them shaded, and cool them on ice as soon as practical; do not leave a warm pile of birds in a closed vehicle or direct sun. Breast the birds or pluck and clean them while still cold, remove feathers and shot fragments, trim bloodshot or damaged tissue, and prevent raw meat or dirty hands from contacting ready-to-eat food. Refrigerate promptly and cook thoroughly; because small dove breasts dry quickly, short, hot cooking or wrapping with a little fat works well. Use a load and choke that are legal where you hunt, pattern the combination beforehand, and recover only birds hit cleanly—never stretch the shot beyond a range that provides an adequate pattern and a safe background.",
  },
  /**
   * Sources:
   * - Quail Forever — Quail Facts: https://quailforever.org/what-we-do/habitat-conservation/quail-facts/
   * - Cornell Lab of Ornithology — Northern Bobwhite Life History: https://www.allaboutbirds.org/guide/Northern_Bobwhite/lifehistory
   * - Georgia Department of Natural Resources, Wildlife Resources Division — Quail Management Booklet: https://georgiawildlife.com/sites/default/files/wrd/pdf/quail/Quail%20Management%20Booklet.pdf
   * - Iowa Department of Natural Resources — Iowa DNR Northern Bobwhite Quail Brochure: https://www.iowadnr.gov/media/6993/download?inline=
   */
  {
    species: "Quail",
    scientificName: "Odontophoridae (New World quails; multiple species)",
    category: "Upland & Small Game",
    overview: "North American “quail” are a regional group rather than one uniform species: northern bobwhites occupy early-successional fields, pine country, brushy rangeland, and farm edges across much of the East, South, and central Plains, while California, mountain, Gambel’s, scaled, and Montezuma quail use western chaparral, riparian cover, desert washes, grasslands, oak savannas, and mountain slopes. Most are nonmigratory, social ground-foragers that form coveys outside the nesting period, and hunters pursue them for fast close-range flushes, challenging dog work, and high-quality table birds where habitat and local populations support a sustainable harvest.",
    peakActivityWindow: "Expect the most useful daily activity in the cool periods—early morning and late afternoon—when bobwhites and other quail leave roost or loafing cover to feed; desert Gambel’s quail are especially tied to these cooler hours because of heat. Biologically, coveying is most evident from late summer through winter, after broods have grown and before spring territorial calling and nesting; spring’s male bobwhite whistle signals breeding rather than a legal hunting window. Timing shifts with latitude, elevation, snow depth, drought, and rainfall: winter storms can push mountain quail downslope, while winter and early-spring precipitation can improve desert quail food and reproduction.",
    habitatAndScouting: [
      "For bobwhites, prioritize a tight mosaic of clumped native warm-season grasses, ragweed and other broadleaf forbs, bare ground, and briar or shrub thickets; the best cover has open movement lanes beneath overhead vegetation rather than dense, matted grass.",
      "Check field borders, brushy ravines, hedgerows, fencerows, creek and ditch banks, brush piles, shrubby woodlot edges, and idle field corners—especially where several cover types meet within a short walking distance.",
      "In the West, key on brushy corridors, desert washes, mesquite, acacia, cactus, sagebrush, chaparral, and riparian thickets with nearby open feeding ground; water or moist soils matter more in arid country, and mountain quail favor steep brushy slopes near springs and streams.",
      "Scout for fresh tracks, droppings, dusting or feeding disturbance, feathers, covey calls, and birds moving between roosting, feeding, and escape cover; an oblong cluster of droppings can reveal a bobwhite roost, while recent rain, seed availability, and snow or drought conditions help explain where coveys have shifted.",
    ],
    fieldTactics: [
      "Use a steady pointing or flushing dog to work the edges of cover and locate birds before they run; a trained retriever materially improves recovery in tangled brush, tall grass, and thorny western cover.",
      "Hunt the transitions rather than the middle of uniform cover: walk field borders, brushy draws, hedgerows, creek bottoms, and the narrow links between feeding openings and dense escape cover, adjusting the route after the first covey flush.",
      "After a covey rises, mark the direction of the flight and circle or pause before relocating singles; dispersed birds often hold tight in nearby brush, and western quail may run or make a short, low flight into the next patch of cover rather than climb immediately.",
      "Match the approach to the regional bird: move deliberately through bobwhite cover, hunt cooler dawn or late afternoon in desert country, and be prepared to climb and glass brushy slopes for mountain quail that favor running uphill and dense understory.",
      "Carry a light 20-gauge or comparable upland shotgun with an open choke for typical close shots; Iowa DNR identifies 7½–9 shot as adequate for bobwhite work. Keep the muzzle controlled and shoot only at a clearly identified bird with a safe background, especially when coveys flush low through brush or dogs and hunters are nearby.",
    ],
    regionalNotes: {
      northeastAndMidwest: "Northern bobwhite is the relevant wild quail in this region, but its distribution is patchy and strongest toward southern portions of the Midwest; Cornell places the species in open habitats as far north as Massachusetts and southern Ontario, while Iowa DNR describes present-day Iowa opportunity as concentrated in southern counties. Favor small farms and prairie-timber edges with hedgerows, brushy ravines, weedy borders, and interspersed crops; extensive clean farming, removed fencelines, and severe snow reduce carrying capacity.",
      southeastAndGulf: "Bobwhite is the principal quail, using pine savannas, managed pine stands, coastal and brushy rangelands, field edges, and early-successional openings. Georgia’s wildlife guidance describes productive cover as an interspersion of roughly one-third weeds and legumes, one-third clumped native warm-season grass, and one-third brush, with brood habitat open at ground level; Texas also emphasizes nesting, overhead screening, loafing, and roosting structure, while noting that plant species change by region.",
      westAndMountains: "Western hunts are species- and terrain-specific: California quail favor chaparral, sagebrush, hedgerows, and riparian thickets; Gambel’s and scaled quail use desert scrub, washes, mesquite, thorny vegetation, and grass-shrub country; Montezuma quail are associated with higher-elevation oak woodland and savanna; mountain quail use steep, brushy slopes and riparian understory. Rainfall, drought, snow depth, elevation, and water availability can move birds substantially, so recent conditions matter more than a fixed calendar assumption.",
    },
    fieldCareAndPrep: "Treat quail as small, lean game: recover every bird promptly, keep it shaded and ventilated, and cool it rapidly on clean ice or in a chilled game bag without letting meltwater soak the meat. Pluck or skin soon after chilling, remove the entrails if field conditions require it, and trim away bloodshot tissue, feathers, dirt, and any meat damaged by pellets; inspect carefully for shot before cooking. Because quail are normally taken at close range, an open-choke upland setup and suitable light-to-medium bird shot can reduce excessive meat damage, but shot size and load must follow the firearm, local rules, and the actual species; never take a marginal or unsafe shot. Refrigerate promptly and cook breast and leg meat thoroughly, avoiding cross-contamination from feathers, hands, knives, and raw juices.",
  },
  /**
   * Sources:
   * - U.S. Department of Agriculture, Forest Service, Rocky Mountain Research Station — Bonasa umbellus, ruffed grouse — Fire Effects Information System species review: https://research.fs.usda.gov/feis/species-reviews/boum
   * - Pennsylvania Game Commission — Ruffed grouse — Species Profile and Biology: https://www.pa.gov/agencies/pgc/wildlife/discover-pa-wildlife/ruffed-grouse
   * - Ohio Department of Natural Resources — Ruffed Grouse: https://ohiodnr.gov/discover-and-learn/animals/birds/ruffed-grouse
   * - Missouri Department of Conservation — Ruffed Grouse Management: https://mdc.mo.gov/your-property/improve-your-property/wildlife-management/ruffed-grouse-management
   */
  {
    species: "Ruffed Grouse",
    scientificName: "Bonasa umbellus",
    category: "Upland & Small Game",
    overview: "Ruffed Grouse are year-round woodland residents distributed broadly across Canada and much of the northern and Appalachian United States, with isolated western mountain populations; they are most consistently tied to forests containing young regeneration, dense understory, and suitable seasonal food. Solitary, quick-flushing birds that walk more than they fly, they are pursued for demanding close-cover wingshooting and for the excellent table quality of properly handled breast meat.",
    peakActivityWindow: "Biological activity is most conspicuous from spring into early summer, when males drum most persistently during March and April and hens nest and raise broods; the exact timing shifts with latitude and elevation. For field observation and hunting, feeding commonly concentrates in the early morning and late afternoon, while early fall brings brood breakup and juvenile dispersal ('crazy flight'); autumn mast, fruit, and leaf fall can redirect birds toward food-rich edges and openings, whereas winter snow, cold, and changing bud availability favor dense thermal cover and short movements.",
    habitatAndScouting: [
      "Prioritize young to middle-aged aspen or mixed hardwood regeneration with a dense shrub and sapling layer; the best cover is structurally thick above but sufficiently open at ground level for birds to move and watch for predators.",
      "Work the junctions of cover types: small clearcuts or other 5–15-year regeneration, brushy edges, moist shrub-filled bottoms, and nearby mature trees that supply buds, catkins, mast, or fruit. Mature unbroken forest alone is generally lower-value habitat.",
      "Look for drumming sites on fallen logs, stumps, rocks, or earthen rises roughly 9–15 inches above ground, usually on upper slopes or beside young forest with clear ground-level visibility and overhead cover; these are strongest spring indicators and useful habitat clues even when birds are not present.",
      "Seasonally inspect alder lowlands, dogwood and fruiting-shrub patches, aspen and birch stands, hophornbeam or other bud-producing trees, and winter conifer pockets or red cedars on upper slopes; fresh droppings, tracks, feeding nips on buds, and dust-bathing depressions help confirm use.",
    ],
    fieldTactics: [
      "Hunt slowly through dense cover with a dog or partner, keeping the gun ready but the muzzle controlled; grouse often hold until close and then flush explosively, commonly gliding less than about 100 yards after the initial burst.",
      "Plan a zigzag or quartering route along young-forest edges, brushy fingers, alder bottoms, and small openings rather than marching through uniform mature timber; pause at cover transitions and likely escape lanes to let a bird hold or reposition.",
      "Use the day's conditions as a cue: after rain, wind, or cold, check sheltered lee-side cover and conifer pockets; in milder feeding periods, concentrate on fruiting shrubs, mast, and bud-producing trees near thick escape cover.",
      "In early fall, cover more ground and check adjacent regeneration because newly independent young birds may disperse several miles from natal cover; later, return to compact, high-quality cover where resident adults often maintain small home ranges.",
      "On spring scouting walks, locate drumming logs without treating the display as a shot opportunity; use the site to map the surrounding cover mosaic, then hunt only during the applicable legal season and with positive identification and a safe shooting lane.",
    ],
    regionalNotes: {
      northeastAndMidwest: "This is the core of the species' range. In the Great Lakes, upper Midwest, and New England, prioritize aspen-birch succession, alder lowlands, and mixed-age forest mosaics; snow can provide subnivean roosting, while winter birds often key on woody buds and dense conifer or shrub shelter. Northern populations may be abundant where young forest is continually renewed, but local density still tracks habitat age and weather.",
      southeastAndGulf: "Ruffed Grouse are primarily an Appalachian and upland species here, not a uniform lowland-South bird; the strongest context is mature mountain hardwood landscapes broken by young regeneration, rhododendron or other dense understory, moist coves, and oak-hickory food sources. Southern birds can occupy larger or more rugged home ranges where suitable cover is scarce, and late-winter nutritional stress and disturbance can matter more than in productive northern aspen country.",
      westAndMountains: "Western populations are geographically patchier, occurring in suitable forest in parts of the Cascades, Pacific Northwest, northern Rockies, interior mountains, and isolated Black Hills areas rather than throughout every western mountain range. Scout deciduous or mixed stands with dense shrub layers, riparian or moist pockets, and young regeneration; elevation, snowpack, and forest composition shift timing and may make birds more localized than in the broad northern range.",
    },
    fieldCareAndPrep: "Retrieve birds promptly, keep feathers and debris off the meat, and begin cooling immediately in a clean, ventilated game bag; do not seal warm birds in plastic or leave them in a vehicle. Pluck or skin and breast the bird as local practice and recipe require, then chill the meat rapidly and refrigerate or freeze it without delay. For the shot, use a well-patterned upland shotgun and a load appropriate to the gun and local rules, favoring a deliberate broadside or crossing presentation at a safe, ethical range rather than stretching distance through brush; identify the bird, dog, and background before firing, and never shoot at a low bird toward people, roads, or buildings. Remove pellets carefully during processing and cook grouse thoroughly; discard meat contaminated by gut contents or badly damaged by shot.",
  },
  /**
   * Sources:
   * - Pennsylvania Game Commission — Squirrels: https://www.pa.gov/agencies/pgc/wildlife/discover-pa-wildlife/squirrels
   * - Missouri Department of Conservation — Getting Started Squirrel Hunting: https://mdc.mo.gov/hunting-trapping/species/squirrel/getting-started-squirrel-hunting
   * - Massachusetts Division of Fisheries and Wildlife — Squirrel hunting tips: https://www.mass.gov/info-details/squirrel-hunting-tips
   * - Washington Department of Fish & Wildlife — Living with wildlife: Tree squirrels: https://wdfw.wa.gov/species-habitats/living/species-facts/tree-squirrels
   */
  {
    species: "Squirrel",
    scientificName: "Sciuridae (multiple North American tree-squirrel species)",
    category: "Upland & Small Game",
    overview: "“Squirrel” is a species-group entry spanning regionally different huntable tree squirrels, chiefly eastern and western gray squirrels, fox squirrels, and red/Douglas squirrels; flying squirrels are nocturnal and may be protected, so identification is essential. Across North America they occupy deciduous, mixed, oak-pine, and conifer woods, forage on mast and other plant foods, and cache provisions, making them a pursued small-game quarry valued for close-range woodsmanship, marksmanship, and edible meat.",
    peakActivityWindow: "Diurnal tree squirrels are generally most visible from dawn through the first active morning feeding period and again in late afternoon, with exact timing shifting by latitude, elevation, weather, and species; fox squirrels often remain active later into the morning or around midday than gray squirrels. Biological peaks are tied to mast availability and caching—hickory, beech, acorn, walnut, and conifer-seed harvest in fall, followed by retrieval of buried food in winter—and to breeding periods that vary by species from late winter into spring, with some gray/tree squirrels producing a later litter; hot, humid, stormy, or very cold conditions suppress above-ground movement.",
    habitatAndScouting: [
      "Prioritize mature hardwoods with active mast—oak, shagbark or pignut hickory, beech, walnut, maple, and mixed species—rather than uniform stands; fresh nut hulls, opened shells, and dropped twig cuttings identify current feeding trees.",
      "Match habitat to the regional species: gray squirrels favor extensive, diverse deciduous forest and bottomlands, while fox squirrels favor open, park-like timber, woodland edges, isolated woodlots, hedgerows, and timbered ridges with sparse understory.",
      "Look for den trees and nest structure: sound mature trees with small cavity entrances, abandoned woodpecker holes, and spherical leaf nests or dreys high in forks; cavity use increases in cold weather and during spring reproduction.",
      "In western conifer country, inspect cone-scale middens beneath fir, pine, cedar, or other conifers for red or Douglas squirrels; in snow, follow tracks between trees and small excavations where cached food has been recovered.",
    ],
    fieldTactics: [
      "Hunt the food sign, not just the cover: sit near a productive mast tree or fresh cutting area, use binoculars to scan limbs and canopy, and let feeding squirrels resume rather than repeatedly pushing through the stand.",
      "Move slowly and quietly, then stop every 30–40 yards for several minutes to search for a twitching tail, an odd back-line silhouette, branch movement, bark chatter, or the sound of nut hulls and cone scales falling.",
      "Approach from an angle and use terrain, trunks, and understory as concealment; if a squirrel detects you, freeze or settle into cover for roughly 20–30 minutes instead of advancing directly, because resumed feeding often brings it back into view.",
      "Set up by species and time of day: work extensive bottomland or mixed hardwoods at first light for grays, and check open woods, edges, hedgerows, and ridges later in the morning for fox squirrels; adjust for local weather and elevation rather than treating these as fixed rules.",
      "Take only a clearly identified squirrel with a safe, solid backstop. A precise head or neck shot with a suitable .22 rimfire or a small-game shotgun load preserves meat; never shoot into a leaf nest or at an animal hidden in a cavity, and do not fire at an uncertain silhouette or without accounting for what lies beyond.",
    ],
    regionalNotes: {
      northeastAndMidwest: "Eastern gray, fox, and red squirrels occupy different but overlapping niches. Diverse oak-hickory and beech-maple woods, bottomlands, and mature cavity-bearing trees favor grays; open park-like timber, farm edges, and isolated woodlots favor fox squirrels; red squirrels are more associated with conifers and defend concentrated food stores. Fall hickory and beech crops can concentrate activity, while winter hunting improves visibility after leaf drop and reveals tracks or cache excavations in snow.",
      southeastAndGulf: "Eastern gray squirrels are common in mature mixed hardwoods, creek bottoms, and pine-hardwood mosaics, while fox squirrels are more strongly associated with open mature pine-oak woods, longleaf systems, woodland edges, and agricultural interfaces; local subspecies and habitat availability matter. Scout mast species and den trees, then key daily timing to heat: early morning and late afternoon are usually strongest, with reduced movement during hot, humid midday conditions.",
      westAndMountains: "Western regions contain a different squirrel assemblage, including western gray squirrels in suitable low-elevation oak/conifer woods and red or Douglas squirrels in conifer forests; habitat, elevation, and local law determine what is huntable. Use cone-scale middens, cuttings beneath conifers, winter nests, and snow tracks as species clues, and distinguish these diurnal tree squirrels from nocturnal flying squirrels, which may be protected and should not be assumed legal quarry.",
    },
    fieldCareAndPrep: "Recover squirrels promptly, wear clean disposable or washable gloves while skinning and gutting, and keep carcasses shaded and rapidly chilled in a clean bag or cooler; do not leave meat warming in a vest or vehicle. Remove hair, scent glands, and damaged tissue, inspect carefully for shot and discard any meat struck by pellets or contaminated by gut contents, then refrigerate or ice promptly and process into clean pieces for braising, stewing, pressure-cooking, or other thorough cooking. Use a safe, accurate small-game setup and a solid backstop; head or neck shots reduce meat loss, while a shotgun is useful only when the pattern is verified at hunting distance and the background is safe. Follow local wildlife-health, transport, and game-preparation guidance, and never eat an animal that appears diseased or contaminated.",
  },
  /**
   * Sources:
   * - Illinois Natural History Survey, Prairie Research Institute — Rabbit Species & Ecology: https://hunt.inhs.illinois.edu/hunting-trapping/rabbit-hunting/rabbit-species-ecology/
   * - Utah Division of Wildlife Resources — Biology and ecology of Utah rabbits and hares: https://wildlife.utah.gov/rabbits-hares
   * - Utah Division of Wildlife Resources — Hunting tips for rabbits, hares, forest grouse and doves: https://wildlife.utah.gov/uplandgame/tips
   * - Michigan Department of Natural Resources — Rabbit/hare: https://www.michigan.gov/dnr/education/michigan-species/mammals/rabbit-hare
   */
  {
    species: "Rabbit",
    scientificName: "Leporidae (multiple North American rabbits and hares)",
    category: "Upland & Small Game",
    overview: "“Rabbit” is a species-group field category covering cottontails, swamp rabbits, jackrabbits, and snowshoe hares across much of North America; the exact animal changes sharply by region, from eastern cottontails and swamp rabbits to western desert cottontails, jackrabbits, and mountain snowshoes. Most are wary, cover-dependent herbivores that rest by day and feed around low light, and hunters pursue them for challenging close-range shots, productive winter outings, and mild, excellent table fare.",
    peakActivityWindow: "The dependable biological window is dawn through mid-morning and late afternoon into dusk, when rabbits and many hares leave daytime forms, thickets, burrows, or brush for feeding; some western cottontails and jackrabbits extend activity well into the night. Seasonal cues shift the details by latitude and elevation: breeding and young production commonly begin in late winter or spring and continue into summer, while winter concentrates feeding on buds, bark, twigs, and conifer browse; fresh snow exposes tracks and travel lanes, and snowshoe hares may change from brown to white as winter conditions develop.",
    habitatAndScouting: [
      "Prioritize the food-cover seam: brushy fencerows, blackberry or rose thickets, shelterbelts, field edges, gullies, and tall grass beside openings rather than large, uniform open ground or closed mature woods with little understory.",
      "Look for escape structure that allows an immediate bolt—brush piles, cut tops, boulder fields, dense sagebrush, cane, young conifers, cedar or spruce understory, and nearby burrow mouths or protected forms.",
      "Confirm use with sign: four-to-five-inch travel tunnels or trails, four-toed tracks with hind prints much longer than front prints, clustered round pellets in feeding areas, clipped stems, and bark or twig browsing; fresh snow makes these indicators easier to read.",
      "Match the group to the landscape: eastern cottontails favor prairie, agricultural, suburban, and edge cover; swamp rabbits key on bottomland forest, cane, and wet ground; western cottontails and jackrabbits use sagebrush, juniper, prairie, foothill, or desert margins; snowshoe hares favor dense conifer, aspen, alder, willow, cedar, and spruce cover, often at higher elevations or in snowy northern country.",
    ],
    fieldTactics: [
      "Hunt the low-light feeding periods and work the edge of cover, but slow down and stop often; rabbits may freeze or move quietly, and a pause can reveal an ear, eye, or white tail before the flush.",
      "Use a deliberate push through likely cover with a safe, widely spaced line when hunting with partners; keep muzzle control and firing lanes disciplined because a cottontail can zigzag through brush and cross a shooting lane quickly.",
      "Post one or more hunters at likely bolt points—brush-pile corners, field-edge openings, narrow trail junctions, or the downwind side of a thicket—while another person or a trained legal dog works the cover; cottontails commonly use familiar escape routes and looping paths.",
      "For snowshoe hares, move slowly through young conifer, aspen, willow, cedar, or spruce cover and key on fresh snowshoe-shaped tracks; a cluster of tracks often means the hare is close in dense vegetation because its home range is relatively small.",
      "In open western country, glass from a slightly elevated position during the morning or late-day feeding movement, especially around sagebrush bottoms, rock piles, foothill cover, and burrowable soils; use a shotgun for close flushing and a small-caliber rifle only where a safe, dependable backstop and positive target identification are assured.",
    ],
    regionalNotes: {
      northeastAndMidwest: "Eastern cottontails dominate much of the agricultural and brush-edge landscape, while swamp rabbits are localized to southern bottomlands and wet cane habitats; snowshoe hares shift the hunt northward into dense conifer, cedar bog, spruce swamp, and thick understory. New England also requires careful identification because native New England cottontails and introduced eastern cottontails can look similar, and local conservation status can differ; verify the species and current rules before hunting.",
      southeastAndGulf: "Expect eastern cottontails in brushy field edges, hedgerows, pine or farm cover, and suburban margins, but look for swamp rabbits in river bottoms, swamps, cane, and wet lowlands where they may use aquatic vegetation and even swim. The “rabbit” label is therefore not interchangeable across the region: swamp rabbits are larger and more water-associated than cottontails, so scouting should follow bottomland cover and dry escape hummocks rather than upland thickets alone.",
      westAndMountains: "Western country contains a different mix, including desert, mountain, Nuttall’s, and pygmy cottontails plus black-tailed or white-tailed jackrabbits and snowshoe hares; habitat and legal status can differ substantially among them. Cottontails key on sagebrush, juniper, foothills, rock piles, cliffs, and valley cover, jackrabbits favor open prairie or sagebrush and are often crepuscular or nocturnal, and snowshoes concentrate in high-elevation conifer/aspen or willow cover where fresh tracks and seasonal camouflage are especially useful clues.",
    },
    fieldCareAndPrep: "Dress rabbits promptly and hygienically: wear disposable or washable gloves, avoid unnecessary contact with blood or organs, skin and eviscerate with a clean knife, and cool the meat immediately in a clean, ventilated game carrier rather than soaking it in water. Do not eat an animal that appeared unusually sluggish, failed to flush, or had swollen organs or numerous white spots on the liver, lungs, or spleen; tularemia can pass through handling or contaminated meat, so isolate and discard a suspect carcass safely, wash hands and tools thoroughly, and seek medical advice after possible exposure. For sound meat, remove damaged or parasite-affected tissue, keep the carcass cold and clean, and cook rabbit thoroughly. Select a shotgun and small-game load for close, fast shots in cover, or a small-caliber rifle only with a clear field of fire, positive identification, and a safe backstop; never shoot at a partially seen animal or toward roads, homes, livestock, or unseen ground beyond the target.",
  },
  /**
   * Sources:
   * - U.S. Geological Survey — Invasive Species We Study: Feral Pigs: https://www.usgs.gov/programs/biological-threats-and-invasive-species-research-program/science/invasive-species-we-6?page=1
   * - U.S. Department of Agriculture, Forest Service — The Land Manager's Guide to Mammals of the South: Feral Pig, Sus scrofa: https://www.nrs.fs.usda.gov/pubs/jrnl/2007/nrs_2007_chapman_002.pdf
   * - Texas Parks and Wildlife Department — The Feral Hog in Texas: https://tpwd.texas.gov/publications/pwdpubs/media/pwd_bk_w7000_0195.pdf
   * - South Carolina Department of Natural Resources — Feral Hog - Safe Handling: https://www.dnr.sc.gov/wildlife/hog/safehandle.html
   */
  {
    species: "Feral Hog",
    scientificName: "Sus scrofa (feral population)",
    category: "Predator & Feral",
    overview: "Feral hogs are widespread, invasive populations of Sus scrofa across much of the Southeast and parts of the West, with scattered populations elsewhere in the United States; they occupy habitats from bottomland forests and marshes to brush country, mountain hardwoods, and agricultural edges. They are adaptable omnivores that usually travel as sow-led sounders, while mature boars are more solitary, and they are pursued for lean meat, tusks and challenge, as well as for localized damage reduction where permitted.",
    peakActivityWindow: "Expect the most consistent feeding and movement from dusk through the first hours of darkness and again around dawn; hot weather generally pushes activity later and more nocturnal, while cold or wet conditions can make daylight movement more likely. Biological timing is not a single rut: well-nourished feral hogs can breed year-round, with regional birth pulses often concentrated in late winter or early spring and another late-spring-to-early-summer pulse in parts of the South; acorn and crop availability can shift activity toward the current food source, and timing varies with latitude, weather, and nutrition.",
    habitatAndScouting: [
      "Start where permanent water, dense escape cover, and travel corridors meet: creek bottoms, drainages, marsh edges, wet depressions, and thick brush are recurring focal areas, especially in hot or dry weather.",
      "Fresh rooting is the clearest feeding sign: look for newly overturned soil, exposed roots, tubers, invertebrate disturbance, and tracks along field edges, mast-producing timber, and crop margins.",
      "Check muddy wallows and adjacent rubs on trees, posts, or rocks; fresh mud, hair, wet tracks, and sharply defined edges indicate recent use, while wallows also flag heat-related concentration near water.",
      "Glass and track crossings, narrow trails, fence gaps, and bedding cover downwind of mast or crop patches; sounders commonly use short, repeatable routes between food, water, and security cover, while large solitary tracks or long-distance sign can indicate a boar.",
    ],
    fieldTactics: [
      "Set an ambush downwind of fresh sign where a trail, crossing, or field edge funnels movement between food and cover; confirm the wind at setup and again as thermals change near dawn or dusk.",
      "Key a sit to the current food pulse rather than a fixed calendar: shift toward acorn-producing hardwoods in mast periods, crop edges when agricultural food is available, and water-walllow complexes during heat or drought.",
      "Use a quiet still-hunt or spot-and-stalk approach only when wind, ground noise, and visibility favor it; move slowly through cover, pause often, and avoid crossing the animal's likely downwind escape route.",
      "When hunting a sounder, identify the whole group before shooting and keep a safe backstop and clear follow-up lane; adult boars may be solitary, more mobile, and more likely to circle or travel beyond the main group.",
      "Choose a rifle and bullet combination with adequate penetration for a hog's dense shoulder tissue, and favor a deliberate broadside heart-lung shot rather than a marginal angle; use only equipment, bait, light, dogs, and shooting hours lawful in the local jurisdiction.",
    ],
    regionalNotes: {
      northeastAndMidwest: "Feral hogs are less uniformly distributed here than in the Southeast, so verify current local presence before scouting. In established or expanding pockets, concentrate on mixed forest-agriculture mosaics, scrub-shrub wetlands, riparian cover, and mast stands, and treat fresh sign as more informative than generalized range maps.",
      southeastAndGulf: "This is the core field-guide region: bottomland hardwoods, swamps, marshes, pine or mixed hardwood cover, river corridors, and agricultural edges commonly provide the needed combination of water, food, and escape cover. Acorns can pull activity into hardwood bottoms in fall and winter, while summer fruits, crops, and wet cover can shift use toward upland thickets, drainages, or wet margins; dense cover is especially important for pressured animals.",
      westAndMountains: "Western populations are patchier and often limited by water, but feral hogs use oak woodland, grassland, chaparral or brush country, riparian corridors, and agricultural interfaces where food and cover overlap. In arid country, map reliable water first, then inspect shaded bedding cover, wallows, and routes to mast or irrigated crops; expect larger movements when water or food is scarce.",
    },
    fieldCareAndPrep: "Treat every carcass as a potential disease source even when the hog looks healthy. Do not handle visibly ill or dead-found animals; wear rubber or latex gloves and eye protection, avoid bare-skin contact with blood, fluids, and organs, use clean sharp knives, keep cuts covered, and disinfect knives, gloves, clothing, and work surfaces after processing. Cool the carcass promptly, keep raw meat separate from ready-to-eat food, and cook feral pork to at least 160°F measured with a food thermometer; freezing, smoking, drying, or pickling does not substitute for safe cooking. For a clean kill and recoverable meat, use a controlled broadside heart-lung shot with an adequately penetrating hunting load, avoid marginal rearward or frontal angles, and approach a wounded hog cautiously because tusks and a cornered sow with young can cause serious injury.",
  },
  /**
   * Sources:
   * - Florida Fish and Wildlife Conservation Commission — American Alligator: https://myfwc.com/wildlifehabitats/profiles/reptiles/alligator/
   * - U.S. Geological Survey — American Alligator Ecology and Monitoring for the Comprehensive Everglades Restoration Plan: https://pubs.usgs.gov/fs/2004/3105/
   * - Florida Fish and Wildlife Conservation Commission — Processing, Preserving and Cooking: https://myfwc.com/wildlifehabitats/wildlife/alligator/harvest/hunt-guide/processing-and-cooking/
   * - Florida Fish and Wildlife Conservation Commission — Guide to Hunting Florida Alligators: https://myfwc.com/media/16675/alligator-hunting-guide.pdf
   */
  {
    species: "Alligator",
    scientificName: "Alligator mississippiensis",
    category: "Big Game",
    overview: "The American alligator ranges from coastal North Carolina through Florida and west across the Deep South to central Texas and southeastern Oklahoma, occupying freshwater lakes, slow rivers, marshes, canals, ponds, and some brackish wetlands. Hunters pursue it as a challenging, closely managed wetland big-game animal valued for its size, hide, and edible tail and jowl meat, but its power and dangerous bite demand disciplined boat handling and an experienced, legally authorized team.",
    peakActivityWindow: "Activity is governed more by temperature and water conditions than by a fixed calendar: alligators are most active around 82–92°F, feeding declines below about 70°F, and many become dormant below about 55°F, with occasional warm-weather basking during winter. Spring courtship begins in early April and mating occurs in May or June; late spring through early summer therefore brings increased surface visibility and vocal/display activity, while late summer dry-down can concentrate prey and alligators around persistent water. Exact timing shifts with latitude, weather, and water levels and must not be confused with a jurisdiction’s legal hunting season.",
    habitatAndScouting: [
      "Prioritize freshwater lakes, slow-moving rivers, marsh edges, canals, ponds, and connected wetlands; brackish margins can hold alligators, but saltwater is atypical habitat.",
      "Mark permanent deep-water refuges, excavated alligator holes, and nearby den or bank locations that retain water as surrounding marshes fall during dry conditions; these sites concentrate prey and can hold resident adults.",
      "Scan sunny shorelines, floating mats, exposed banks, and levees during warm weather, then check adjacent deep water when an animal slips under; basking is a thermoregulation cue, not proof that the animal has left the area.",
      "Use repeated low-disturbance observation to identify large adults: they are territorial and often remain within a relatively confined home range when food and habitat are adequate, while a large animal in deeper open water or one that submerges quickly under a bright light warrants extra caution and careful size assessment.",
    ],
    fieldTactics: [
      "Scout well before a hunt from a quiet, stable boat or bank position and log exact sightings, water depth, access, and escape routes; revisit productive water because established adults can remain near the same home range when undisturbed.",
      "Approach with minimal wake and noise, using paddles or a quiet electric motor where lawful; avoid repeatedly sweeping a bright beam across the animal, and use only the subdued illumination and night methods permitted by the local authority.",
      "Choose only a clearly identified, legal target with a safe backstop and a plan for restraining, dispatching, and recovering it before making contact; never improvise a capture from an unstable boat or pursue an animal into dense cover without trained assistance.",
      "For line- or point-based methods where authorized, maintain constant control of the line and avoid slack; an alligator’s thick hide and bony head and back can defeat or deflect points, while softer side, leg, and jowl areas are more penetrable, but shot or point placement must follow the jurisdiction’s approved method and a trained operator’s plan.",
      "Treat every hooked, harpooned, or restrained alligator as live and capable of explosive movement until a qualified handler has completed the jurisdictionally approved humane dispatch and confirmed death; use a licensed or experienced alligator guide when local training, equipment, or boat control is lacking.",
    ],
    regionalNotes: {
      northeastAndMidwest: "The native range reaches coastal North Carolina, but the species is not a regular Midwestern or northeastern quarry; do not generalize southern alligator tactics to isolated reports or non-native occurrences outside established range.",
      southeastAndGulf: "This is the core region for the species and the most varied hunting context, from Florida and the Everglades to Gulf Coast marshes, Louisiana bayous, Texas wetlands, and inland reservoirs. In southern Florida, persistent alligator holes and canals can remain important dry-season refuges; across the Gulf and Atlantic Coastal Plain, warm-weather basking, marsh edges, and slow water are more useful scouting cues than a single statewide pattern. Local authorities differ substantially in permits, hours, equipment, tagging, dispatch, size rules, and processor requirements, so use the current state or tribal regulations and a qualified local guide.",
    },
    fieldCareAndPrep: "Alligator meat spoils quickly in warm conditions: begin cooling immediately after a lawful, confirmed harvest and get the carcass below 45°F within four hours, using wet coverings during transport and then complete ice coverage or a walk-in cooler. Work on a stable, clean table with sharp tools, wash hands and all food-contact surfaces thoroughly after raw-meat handling, and use a permitted processor where required; in Florida guidance, sale requires a licensed alligator processing facility and packages require the applicable tag and license-holder information. Refrigerate fresh meat near 32°F for up to two days or wrap tightly and freeze at 0°F for up to six months; tail and jowls are mild, tender cuts, while legs and ribs are darker and suit grinding or slow cooking. Because an alligator can move and bite after apparent incapacitation, only a trained, legally authorized professional or experienced guide should restrain, dispatch, tag, bleed, load, and process it; follow the local agency’s approved humane-dispatch procedure rather than relying on generic firearm or knife advice.",
  },
  /**
   * Sources:
   * - Alaska Department of Fish and Game — Coyote (Canis latrans) Species Profile: https://www.adfg.alaska.gov/index.cfm?adfg=coyote.main
   * - South Carolina Department of Natural Resources — Coyote: Biology and Control in South Carolina: https://www.dnr.sc.gov/wildlife/coyote/coyoteinfo.pdf
   * - Pennsylvania Game Commission — Eastern Coyote: https://www.pa.gov/agencies/pgc/wildlife/discover-pa-wildlife/eastern-coyote
   * - USDA Animal and Plant Health Inspection Service — Coyote Ecology and Damage Management: https://www.aphis.usda.gov/sites/default/files/coyotes-wdm-technical-series.pdf
   */
  {
    species: "Coyote",
    scientificName: "Canis latrans",
    category: "Predator & Feral",
    overview: "Coyotes occupy nearly every North American habitat, from prairie and rangeland to farm edges, forest openings, wetlands, mountains, and settled country; they are adaptable, territorial canids that hunt alone or in pairs and exploit rodents, lagomorphs, carrion, insects, fruit, and vulnerable ungulates. Hunters pursue them for predator control, challenging calling and tracking, and, in suitable regions, winter pelts, while recognizing that removing one animal may be followed by rapid recolonization of the vacant area.",
    peakActivityWindow: "Biological movement and vocal activity generally build from late winter into the breeding period, with breeding typically occurring from January through March; the exact timing shifts with latitude, elevation, and local climate. Twilight and night are consistently important, while the first hours after sunrise can be productive, and clear, moderate nights often favor calling; pups are commonly born in spring and juveniles begin dispersing in autumn, so family-group behavior and travel patterns change through the year rather than following fixed legal-season dates.",
    habitatAndScouting: [
      "Prioritize edges where brushy cover meets agricultural fields, pasture, clearcuts, young timber, prairie, or marsh; coyotes use these transition zones because prey and concealment occur together.",
      "Walk or glass dirt roads, two-tracks, ridgelines, field corners, fence crossings, creek or dam crossings, and prominent rocks or posts for compact, long-strided tracks and territorial scat containing hair, bone, berries, or seeds.",
      "Inspect brush piles, gullies, banks, abandoned barns, overturned trees, stump piles, and tall-grass pockets for denning or bedding potential, especially when spring vegetation shows repeated traffic around a suspected den.",
      "Map carcasses, road-killed deer, livestock-kill sites, rodent-rich cover, and regularly used trails, then note prevailing wind, livestock, homes, occupied buildings, and likely approach routes before choosing a stand.",
    ],
    fieldTactics: [
      "Set up downwind or crosswind of the likely approach and enter from a different route when possible; a coyote's keen nose can defeat an otherwise excellent stand before the call begins.",
      "Use a restrained sequence of prey-distress sounds such as rabbit, rodent, bird, or young-ungulate distress, and vary with coyote howls or whines during the late-winter breeding period; place a remote caller away from the shooter when terrain and local rules permit.",
      "Choose a concealed position with a view into the downwind edge, brush opening, trail junction, or field corner, and remain motionless after calling because coyotes may approach silently and may not answer a howl.",
      "Favor the first hours after sunrise or the last light before sunset, and consider twilight-to-night activity only where darkness, artificial-light, thermal, and night-vision rules are expressly verified; scout the entire area in daylight first.",
      "Match the firearm to distance, cover, and a safe backstop: a suitable centerfire rifle can serve open country, while a shotgun is more practical at close range in heavy cover; take only a clearly identified coyote on a safe broadside or quartering-away angle and pass on shots toward roads, homes, livestock, pets, or skyline.",
    ],
    regionalNotes: {
      northeastAndMidwest: "Eastern and Midwestern coyotes commonly use farm-forest edges, clearcuts, brushy draws, wetlands, and suburban margins, often traveling roads, hedgerows, and field borders. Snow can make tracks and travel corridors unusually legible, but dense cover and human presence favor quiet setups and careful backstop selection; Pennsylvania agency material also notes frequent morning daylight activity despite predominantly nocturnal habits.",
      southeastAndGulf: "In the Southeast and Gulf states, coyotes use agricultural land, pine and hardwood edges, swamps, mountains, brush, and even peri-urban cover. Rabbit and rodent abundance, carrion, and localized fawn vulnerability can concentrate activity, while warm weather and thick vegetation make wind management, short-range shot planning, and confirmation of coyote-versus-dog identity especially important.",
      westAndMountains: "Western and mountain coyotes occupy open plains, sagebrush, rangeland, montane forest openings, valleys, and high-elevation basins, with home-range size and visibility changing sharply with prey, snow, terrain, and elevation. Open country rewards long-range glassing and a downwind calling setup, but rifle choice, bullet performance, and a reliable backstop must be matched to actual distance rather than assumed from the landscape.",
    },
    fieldCareAndPrep: "Treat every coyote as a wild canid with possible external parasites, mange, rabies, distemper, and other pathogens: wear disposable gloves, avoid contact with blood, saliva, feces, and open wounds, and keep hands and tools away from the face. For a pelt, cool the carcass promptly, keep it shaded and dry, and have skinning, fleshing, and tanning done by a knowledgeable trapper or processor; do not leave a carcass warm in a vehicle. If local practice and personal choice call for retaining meat, separate it from visibly diseased tissue with clean equipment, chill it rapidly, prevent cross-contamination with household food, and cook it thoroughly; discard any animal that appears sick or abnormal and contact wildlife or public-health authorities after a possible rabies exposure. Use a clearly identified vital-area shot with a safe backstop, not a risky running, frontal, or skyline shot, and follow up every hit while observing all current local firearm, night-operation, toxicant, transport, and carcass-disposal rules.",
  },
  /**
   * Sources:
   * - Pennsylvania Game Commission — American Woodcock: https://www.pa.gov/agencies/pgc/wildlife/discover-pa-wildlife/american-woodcock
   * - U.S. Department of Agriculture, Forest Service, Fire Effects Information System — Scolopax minor: American Woodcock: https://www.fs.usda.gov/database/feis/animals/bird/scmi/all.html
   * - Louisiana Department of Wildlife and Fisheries — Woodcock Research and Management: https://www.wlf.louisiana.gov/page/woodcock-research-and-management
   * - U.S. Geological Survey Bird Banding Laboratory — Notes from the Field: American Woodcock Migration: https://www.usgs.gov/labs/bird-banding-laboratory/news/notes-field-american-woodcock-migration
   */
  {
    species: "Woodcock",
    scientificName: "Scolopax minor",
    category: "Waterfowl & Migratory",
    overview: "The American woodcock ranges across eastern North America, breeding from the Great Lakes and New England into southeastern Canada and wintering chiefly in the South Atlantic and Gulf states. It is a solitary, ground-feeding migrant that moves and feeds most actively around dawn and dusk, then flushes explosively from dense cover when approached. Hunters pursue it for the demanding close-range wing-shooting challenge, its distinctive behavior, and the seasonal influx of birds into suitable cover.",
    peakActivityWindow: "Biologically, fall movement begins in the northern range as early as September, with much of the migration occurring in October; cold fronts, northwest winds, shortening day length, and falling temperatures can trigger concentrated flights, while warm years may push heavy movement later into November. Birds begin reaching the Gulf states in late October and are generally on wintering grounds by mid-December to mid-January, although latitude, weather, food, age, and sex shift the timing. Spring movement can begin in February, with most northern arrivals progressing through March and early to mid-April; local courtship activity is strongest at calm, above-freezing dawns and dusks on open singing grounds.",
    habitatAndScouting: [
      "Prioritize moist, fertile soils near streams, springs, marsh edges, alder swales, and wet bottomlands; probe holes and fresh feeding sign in soft soil are useful confirmation that birds are using a cover block.",
      "Look for young second-growth hardwoods, alder, aspen, hawthorn, dogwood, or mixed shrub thickets with moderate sapling and overhead cover, sparse low ground cover, and scattered bare soil rather than mature, even-aged forest.",
      "Hunt the edges and transitions between brushy fields, young forest, old fields, young conifer stands, and wetter feeding cover; woodcock commonly use separate daytime feeding/resting cover and more open nighttime fields or roosts.",
      "Identify small clearings or old fields with scattered brush and an unobstructed launch lane, especially near young cover; spring singing grounds and fall roost fields can reveal how birds connect open and wooded habitats.",
    ],
    fieldTactics: [
      "Use a steady pointing dog when available, working slowly through moist thickets and alder or young-forest edges; keep the dog close enough for a safe, controlled flush because a woodcock may rise nearly at your feet and then level out unpredictably.",
      "Concentrate effort after weather changes rather than assuming a fixed date: check likely cover after a cold autumn front or northwest wind, then revisit nearby pockets because migrating birds can shift between small activity centers as soil moisture and food change.",
      "Walk the downwind or crosswind edge of a covert and let the dog quarter into the cover, leaving room for the bird to flush into an open lane; anticipate a short, twisting flight followed by a rapid drop into another patch of cover.",
      "In migration areas, scout the moist feeding pocket first and then map adjacent dry resting cover, brushy field edges, and roost openings; birds often move between these habitat types rather than remaining in one uniform stand.",
      "Choose a light, open-choked shotgun and moderate small-game load suited to short-range shooting, and take only a clearly identified bird with a safe sky and background; avoid forcing a shot through dense brush or at a low bird over a road, house, person, or dog.",
    ],
    regionalNotes: {
      northeastAndMidwest: "This is the core breeding and migration region. In the Northeast, focus on alder swales, damp young hardwoods, old fields, and regenerating cuts; in the Great Lakes and upper Midwest, productive cover is often a patchwork of young forest, shrub wetlands, and brushy edges. Fall concentrations are commonly most noticeable after cold fronts, but migration timing differs by latitude and may run later in warm years.",
      southeastAndGulf: "The region provides important wintering habitat, particularly in bottomland hardwoods, pine-hardwood mixtures, shrublands, and managed old fields. Louisiana and Mississippi can receive birds from both major eastern and central migration populations; seek moist, worm-rich daytime thickets with sparse ground-level vegetation and protective overhead cover, plus nearby open fields with scattered brush for nocturnal feeding and courtship. Winter distribution shifts with cold severity and food conditions.",
    },
    fieldCareAndPrep: "Cool each bird promptly in shade and airflow, then pluck or skin and remove the entrails without rupturing the crop or digestive tract; keep feathers, dirt, and gut contents off the meat. Because woodcock are small, breast meat is often the practical yield, while carefully handled legs can also be used; chill meat on clean ice, drain meltwater, and refrigerate or freeze as soon as possible. Inspect for shot damage and discard meat contaminated by pellets, feathers, or intestinal material. Use only a safe, clearly identified shot opportunity and a load appropriate to the short ranges typical of woodcock cover; follow all applicable local requirements for ammunition and migratory-bird hunting, and do not let field technique substitute for species identification or a safe backstop.",
  },
];

/** Aliases used in state JSONs, regulation headings, and common species searches. */
const SPECIES_ALIASES: Record<string, string[]> = {
  'White-Tailed Deer': ['whitetail', 'whitetail deer', 'white tail deer', 'white-tailed deer'],
  'Mule Deer': ['mule', 'mule deer'],
  'Black-Tailed Deer': ['blacktail', 'blacktail deer', 'sitka black-tailed deer', 'columbian black-tailed deer'],
  Elk: ['wapiti'],
  Pronghorn: ['pronghorn antelope'],
  Moose: [],
  'Black Bear': ['american black bear'],
  'Wild Turkey': ['turkey', 'wild turkey'],
  Ducks: ['duck', 'ducks'],
  'Canada Goose': ['canada geese', 'canada goose'],
  'Ring-Necked Pheasant': ['pheasant', 'ringneck pheasant', 'ring-necked pheasant'],
  'Mourning Dove': ['mourning dove', 'dove', 'doves'],
  Quail: ['bobwhite quail', 'northern bobwhite', 'california quail', 'gambel quail', 'mountain quail', 'scaled quail', 'montezuma quail'],
  'Ruffed Grouse': ['ruffed grouse'],
  Squirrel: ['tree squirrel', 'gray squirrel', 'fox squirrel', 'red squirrel'],
  Rabbit: ['cottontail', 'cottontail rabbit', 'swamp rabbit', 'snowshoe hare', 'jackrabbit', 'hare'],
  'Feral Hog': ['feral pig', 'wild hog', 'wild pig', 'wild boar'],
  Alligator: ['american alligator'],
  Coyote: [],
  Woodcock: ['american woodcock'],
};

function normalizeSpeciesName(value: string): string {
  return value
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
    .replace(/\s+/g, ' ');
}

/** Find a guide by canonical name, URL slug, common alias, or a longer label containing one species name. */
export function getSpeciesFieldGuide(speciesName: string): SpeciesFieldGuide | undefined {
  const query = normalizeSpeciesName(speciesName);
  if (!query) return undefined;

  const exact = SPECIES_GUIDES.find((guide) => normalizeSpeciesName(guide.species) === query);
  if (exact) return exact;

  const paddedQuery = ` ${query} `;
  const matches = SPECIES_GUIDES.filter((guide) => {
    const candidates = [guide.species, ...(SPECIES_ALIASES[guide.species] ?? [])];
    return candidates.some((candidate) => {
      const normalizedCandidate = normalizeSpeciesName(candidate);
      return normalizedCandidate.length > 0 && paddedQuery.includes(` ${normalizedCandidate} `);
    });
  });

  // Combined labels such as "Black Bear / Feral Hog" are ambiguous; let callers use a specific species key.
  return matches.length === 1 ? matches[0] : undefined;
}
