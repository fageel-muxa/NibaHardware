// NIBA Hardware built-in catalog: categories (with subcategories) and sample products.
// The store shows these until the database answers. Admin → Products → "Add sample products"
// copies anything missing into the database. supabase/seed.sql is made from this file.
// Prices and stock are sample figures: change them in Admin.
(function () {
  const C = (id, name, desc, img, subs) => ({ id, name, desc, img: 'img/' + img + '.jpg', subs });
  const cats = [
    C('mirrors', 'Mirrors & vanities', 'Stylish designs for modern spaces', 'c_mirror', ['Bathroom mirrors', 'LED mirrors', 'Mirror cabinets', 'Vanity units']),
    C('showers', 'Shower sets', 'Premium hot & cold shower sets', 'c_shower', ['Rain shower sets', 'Concealed shower sets', 'Shower mixers']),
    C('columns', 'Shower columns', 'Premium quality selections', 'c_column', ['Thermostatic columns', 'Standard columns']),
    C('faucets', 'Faucets & taps', 'Kitchen & bathroom', 'c_faucet', ['Kitchen faucets', 'Basin mixers', 'Bib & pillar taps']),
    C('toilets', 'Toilets & sanitary ware', 'Durable & water efficient', 'c_toilet', ['One-piece toilets', 'Smart toilets', 'Wash basins', 'Seats & flush parts']),
    C('tiles', 'Tiles & wall panels', 'Modern designs for your walls', 'c_tiles', ['PVC wall panels', 'Wall tiles', 'Floor tiles']),
    C('bathacc', 'Bathroom accessories', 'For your perfect bathroom', 'c_bath', ['Shower heads & arms', 'Hoses & bidet sprays', 'Towel rails & drains']),
    C('fittings', 'Hardware fittings', 'Quality fittings for every project', 'c_fitting', ['PVC pipes & fittings', 'Stainless steel fittings', 'Valves', 'Cabinet hardware']),
  ].map((c, i) => ({ ...c, order: i }));

  // [name, cat, sub, photo, price, old price, stock, new?, description, specs "Label: value|Label: value"]
  const P = [
    ['Black square rain shower set', 'showers', 'Rain shower sets', 'p_shower_black', 2450, 2850, 12, 1, 'Matte black rain shower set with square overhead, hand shower and hot & cold mixer.', 'Finish: Matte black|Overhead: 250 × 250 mm square, anti-lime nozzles|Hand shower: 3 spray modes|Mixer: Hot & cold, ceramic cartridge|Height: Adjustable 900–1,250 mm|Warranty: 1 year'],
    ['Chrome round rain shower set', 'showers', 'Rain shower sets', 'p_shower_chrome', 1950, 0, 9, 0, 'Round chrome rain head, adjustable slide bar and hand shower.', 'Finish: Polished chrome|Overhead: 250 mm round|Hand shower: 3 spray modes|Slide bar: Height adjustable|Connection: 1/2" BSP|Warranty: 1 year'],
    ['Thermostatic shower column, black', 'columns', 'Thermostatic columns', 'p_column_black', 3650, 0, 5, 1, 'Thermostatic mixer with shelf, rain head and handheld shower.', 'Finish: Matte black|Control: Thermostatic, 38 °C safety stop|Outlets: Rain head, hand shower, spout|Shelf: Built-in tempered glass shelf|Height: 1,150 mm|Warranty: 2 years'],
    ['Shower column, black & chrome', 'columns', 'Standard columns', 'c_column', 2890, 3200, 7, 0, 'Complete wall-mounted column in mixed finishes.', 'Finish: Black and chrome|Overhead: 230 mm square|Diverter: 2-way|Hand shower: 3 spray modes|Height: 1,100 mm|Warranty: 1 year'],
    ['Pull-down kitchen faucet, white', 'faucets', 'Kitchen faucets', 'p_faucet_white', 1290, 0, 8, 1, 'High-arc swan neck with pull-down spray, hot & cold.', 'Finish: Matte white|Spray: 2 modes, pull-down|Spout: High arc, 360° swivel|Height: 420 mm|Fits: Single-hole sinks|Warranty: 1 year'],
    ['Brushed steel kitchen faucet', 'faucets', 'Kitchen faucets', 'p_faucet_steel', 1150, 0, 14, 0, 'Stainless steel high-arc faucet for kitchen sinks.', 'Material: SUS304 stainless steel|Finish: Brushed|Spout: High arc, 360° swivel|Height: 400 mm|Hoses: 2 × 50 cm included|Warranty: 1 year'],
    ['Basin mixer tap', 'faucets', 'Basin mixers', 'p_basin_mixer', 650, 750, 25, 0, 'Single-lever basin mixer in black or brushed steel.', 'Finish: Matte black or brushed steel|Lever: Single, ceramic cartridge|Height: 160 mm|Fits: Standard basins|Hoses: Included|Warranty: 1 year'],
    ['Black frame mirror with shelf', 'mirrors', 'Bathroom mirrors', 'p_mirror_black', 890, 0, 10, 0, 'Rectangular bathroom mirror with matching black shelf.', 'Size: 500 × 700 mm|Frame: Black aluminium|Shelf: 500 mm, black metal|Glass: 5 mm, copper-free silver|Mounting: Wall, screws included'],
    ['Oval wall mirror', 'mirrors', 'Bathroom mirrors', 'p_mirror_oval', 750, 0, 6, 1, 'Slim-frame oval mirror for modern bathrooms.', 'Size: 500 × 800 mm|Frame: Slim metal|Glass: 5 mm, moisture resistant|Mounting: Portrait or landscape'],
    ['Vanity cabinet with basin', 'mirrors', 'Vanity units', 'p_vanity', 4200, 0, 3, 0, 'Wall-hung vanity with ceramic basin and storage.', 'Width: 800 mm|Cabinet: Moisture-resistant board, 2 soft-close drawers|Basin: Ceramic, integrated|Colour: Dark grey|Tap: Not included'],
    ['One-piece toilet', 'toilets', 'One-piece toilets', 'p_toilet', 3950, 4400, 6, 0, 'Square one-piece WC with soft-close seat, dual flush.', 'Type: One-piece, floor mounted|Flush: Dual 3/6 litre|Seat: Soft-close, quick release|Outlet: S-trap, 250 mm rough-in|Material: Glazed ceramic|Warranty: 2 years'],
    ['Bidet spray & hand shower set', 'bathacc', 'Hoses & bidet sprays', 'p_hand_shower', 285, 0, 40, 0, 'Handheld bidet spray with hose and holder.', 'Spray: ABS, chrome finish|Hose: 1.2 m stainless steel|Holder: Wall mounted|Connection: 1/2" BSP'],
    ['PVC wall panel, damask', 'tiles', 'PVC wall panels', 'p_panel_damask', 165, 0, 120, 1, 'Waterproof decorative wall panel. Price per panel.', 'Size: 250 mm × 2.9 m|Thickness: 8 mm|Finish: Damask print, glossy|Use: Bathrooms, kitchens, ceilings|Fixing: Tongue and groove'],
    ['PVC wall panel, grey', 'tiles', 'PVC wall panels', 'p_panel_grey', 145, 0, 140, 0, 'Plain grey waterproof wall panel. Price per panel.', 'Size: 250 mm × 2.9 m|Thickness: 8 mm|Finish: Plain grey, matte|Use: Bathrooms, kitchens, ceilings|Fixing: Tongue and groove'],
    ['Square rain shower head, black', 'bathacc', 'Shower heads & arms', 'p_head_square', 420, 0, 18, 1, 'Large square overhead shower head with anti-lime nozzles.', 'Size: 250 × 250 mm|Finish: Matte black|Nozzles: Silicone, anti-lime|Connection: 1/2" BSP'],
    ['Round rain shower head, chrome', 'bathacc', 'Shower heads & arms', 'p_head_round', 380, 0, 20, 0, 'Round chrome overhead shower head.', 'Size: 250 mm round|Finish: Polished chrome|Nozzles: Silicone, anti-lime|Connection: 1/2" BSP'],
    ['Flexible shower hose 1.5 m', 'bathacc', 'Hoses & bidet sprays', 'p_hose', 95, 0, 60, 0, 'Stainless steel braided hose, standard fittings.', 'Length: 1.5 m|Material: Stainless steel double lock|Inner tube: EPDM|Connection: 1/2" both ends'],
    ['Stainless steel fittings', 'fittings', 'Stainless steel fittings', 'p_steel_fit', 45, 0, 200, 0, 'Rods, handles and brackets in assorted sizes. Price each.', 'Material: Stainless steel|Types: Rods, handles, brackets|Sizes: Assorted, ask in store|Price: Each'],
    ['PVC pipe fittings', 'fittings', 'PVC pipes & fittings', 'p_pvc_fit', 12, 0, 500, 0, 'Elbows, tees and sockets for plumbing. Price each.', 'Types: Elbows, tees, sockets, reducers|Sizes: 20–110 mm|Pressure: PN10|Price: Each'],

    // new sample products
    ['LED oval mirror with anti-fog', 'mirrors', 'LED mirrors', 'p_mirror_oval', 1650, 1850, 8, 1, 'Backlit oval mirror with touch switch, three light colours and anti-fog pad.', 'Size: 500 × 800 mm|Light: Warm, neutral and cool white LED|Switch: Touch, with memory|Anti-fog: Built-in heating pad|Power: 220–240 V|Warranty: 1 year'],
    ['Mirror cabinet, 2 doors', 'mirrors', 'Mirror cabinets', 'c_mirror', 1890, 0, 5, 0, 'Wall-mounted storage cabinet with mirrored doors and adjustable shelves.', 'Size: 700 × 650 × 140 mm|Doors: 2 mirrored, soft-close|Shelves: 2 adjustable glass shelves|Body: Moisture-resistant board, white'],
    ['Double basin vanity unit', 'mirrors', 'Vanity units', 'p_vanity', 7450, 7990, 2, 0, 'Wide vanity with two ceramic basins, four drawers and matching mirrors.', 'Width: 1,200 mm|Basins: 2 ceramic, integrated|Storage: 4 soft-close drawers|Mirrors: 2 × 500 × 700 mm included|Colour: Dark grey'],

    ['Concealed rain shower set, 2-way', 'showers', 'Concealed shower sets', 'c_shower', 3250, 0, 4, 1, 'In-wall mixer with ceiling-style rain head and hand shower for a clean, built-in look.', 'Finish: Matte black|Overhead: 300 × 300 mm, wall arm|Diverter: 2-way, concealed body|Hand shower: 3 spray modes|Installation: Built into the wall|Warranty: 2 years'],
    ['Hot & cold shower mixer', 'showers', 'Shower mixers', 'p_hand_shower', 590, 0, 22, 0, 'Wall-mounted single-lever mixer for showers, with hand-shower outlet.', 'Finish: Chrome|Lever: Single, ceramic cartridge|Centres: 150 mm, with adjustable S-unions|Outlet: 1/2" for hose|Warranty: 1 year'],
    ['Gun-metal square rain shower set', 'showers', 'Rain shower sets', 'p_shower_chrome', 2690, 0, 6, 1, 'Square rain shower set in a brushed gun-metal finish.', 'Finish: Brushed gun-metal|Overhead: 250 × 250 mm|Hand shower: 3 spray modes|Mixer: Hot & cold, ceramic cartridge|Warranty: 1 year'],

    ['Thermostatic shower column, chrome', 'columns', 'Thermostatic columns', 'hero', 3450, 3790, 6, 0, 'Chrome thermostatic column with rain head, hand shower and spout.', 'Finish: Polished chrome|Control: Thermostatic, 38 °C safety stop|Outlets: Rain head, hand shower, spout|Overhead: 250 mm round|Height: 1,150 mm|Warranty: 2 years'],
    ['Shower column with bath spout, black', 'columns', 'Standard columns', 'p_column_black', 2590, 0, 9, 0, 'Black column with 3-way diverter, rain head, hand shower and bath spout.', 'Finish: Matte black|Diverter: 3-way|Overhead: 230 mm square|Spout: Swivel bath spout|Height: 1,100 mm|Warranty: 1 year'],

    ['Pull-out kitchen faucet, black', 'faucets', 'Kitchen faucets', 'c_faucet', 1390, 1590, 10, 1, 'Matte black kitchen faucet with pull-out spray and magnetic docking.', 'Finish: Matte black|Spray: 2 modes, pull-out|Hose: 1.5 m|Height: 380 mm|Fits: Single-hole sinks|Warranty: 1 year'],
    ['Tall basin mixer for vessel sinks', 'faucets', 'Basin mixers', 'p_basin_mixer', 890, 0, 12, 0, 'Raised single-lever mixer for countertop basins.', 'Finish: Brushed steel or black|Height: 300 mm|Lever: Single, ceramic cartridge|Fits: Countertop and vessel basins|Warranty: 1 year'],
    ['Wall-mounted kitchen tap', 'faucets', 'Bib & pillar taps', 'c_faucet', 420, 0, 18, 0, 'Cold-water wall tap with swivel spout for kitchens and laundries.', 'Finish: Chrome|Spout: 200 mm swivel|Handle: Quarter turn|Connection: 1/2" BSP'],
    ['Brass bib tap 1/2"', 'faucets', 'Bib & pillar taps', 'p_steel_fit', 145, 0, 60, 0, 'Solid brass outdoor and garden tap with hose connector.', 'Material: Brass, chrome plated|Handle: Quarter turn|Connection: 1/2" BSP|Extra: Hose connector included'],

    ['Smart toilet with bidet & heated seat', 'toilets', 'Smart toilets', 'c_toilet', 12900, 13900, 2, 1, 'Tankless smart toilet with warm-water bidet, heated seat, night light and remote.', 'Type: One-piece, tankless|Functions: Bidet wash, warm air dryer, heated seat|Flush: Auto and manual|Control: Side panel and remote|Power: 220–240 V|Warranty: 2 years'],
    ['Back-to-wall one-piece toilet', 'toilets', 'One-piece toilets', 'p_toilet', 4650, 0, 4, 0, 'Rimless one-piece toilet that sits flush to the wall, with soft-close seat.', 'Type: One-piece, back to wall|Bowl: Rimless, easy clean|Flush: Dual 3/4.5 litre|Seat: Soft-close, quick release|Outlet: S-trap or P-trap'],
    ['Ceramic countertop basin', 'toilets', 'Wash basins', 'p_vanity', 990, 0, 9, 0, 'Rectangular countertop basin in glossy white ceramic.', 'Size: 480 × 370 × 140 mm|Material: Glazed ceramic|Tap hole: None (use wall or tall tap)|Waste: Pop-up waste not included'],
    ['Soft-close toilet seat', 'toilets', 'Seats & flush parts', 'p_toilet', 390, 0, 25, 0, 'Replacement seat with soft-close hinges and quick-release for cleaning.', 'Material: Urea-formaldehyde|Hinges: Stainless steel, soft-close|Shape: Square (measure your bowl)|Release: One-button quick release'],
    ['Dual flush valve kit', 'toilets', 'Seats & flush parts', 'p_pvc_fit', 240, 0, 30, 0, 'Replacement fill valve and dual flush valve with push button.', 'Includes: Fill valve, flush valve, push button|Flush: Dual 3/6 litre|Fits: Most two-piece cisterns|Button: Chrome, round'],

    ['PVC wall panel, white marble', 'tiles', 'PVC wall panels', 'c_tiles', 175, 0, 100, 1, 'Waterproof panel with a white marble look. Price per panel.', 'Size: 250 mm × 2.9 m|Thickness: 8 mm|Finish: White marble print, glossy|Use: Bathrooms, kitchens, ceilings|Fixing: Tongue and groove'],
    ['PVC wall panel, light oak', 'tiles', 'PVC wall panels', 'p_panel_grey', 160, 0, 90, 0, 'Waterproof panel with a light oak wood look. Price per panel.', 'Size: 250 mm × 2.9 m|Thickness: 8 mm|Finish: Light oak print, matte|Use: Walls and ceilings|Fixing: Tongue and groove'],
    ['Ceramic wall tile 30 × 60, white gloss', 'tiles', 'Wall tiles', 'c_tiles', 235, 0, 80, 0, 'Glossy white wall tile for bathrooms and kitchens. Price per box (1.44 m²).', 'Size: 300 × 600 mm|Finish: Gloss white|Box: 8 tiles, 1.44 m²|Use: Walls only'],
    ['Porcelain floor tile 60 × 60, matte grey', 'tiles', 'Floor tiles', 'p_panel_grey', 310, 350, 70, 0, 'Hard-wearing matte grey porcelain tile. Price per box (1.44 m²).', 'Size: 600 × 600 mm|Finish: Matte, anti-slip R10|Box: 4 tiles, 1.44 m²|Use: Floors and walls, indoor'],

    ['Handheld shower, 5 functions', 'bathacc', 'Shower heads & arms', 'c_showacc', 185, 0, 35, 0, 'Lightweight hand shower with five spray modes and anti-lime nozzles.', 'Spray: 5 modes|Finish: Chrome|Nozzles: Silicone, anti-lime|Connection: 1/2" standard hose'],
    ['Wall shower arm 40 cm', 'bathacc', 'Shower heads & arms', 'p_head_square', 165, 0, 28, 0, 'Square wall-mounted arm for overhead rain shower heads.', 'Length: 400 mm|Finish: Matte black or chrome|Material: Stainless steel|Connection: 1/2" BSP'],
    ['Stainless steel towel rail 60 cm', 'bathacc', 'Towel rails & drains', 'p_steel_fit', 320, 0, 20, 1, 'Single towel rail in brushed stainless steel with concealed fixings.', 'Length: 600 mm|Material: SUS304 stainless steel|Finish: Brushed|Fixing: Concealed, screws included'],
    ['Square floor drain 15 cm', 'bathacc', 'Towel rails & drains', 'c_bath', 210, 0, 40, 0, 'Anti-odour square floor drain with removable hair catcher.', 'Size: 150 × 150 mm|Material: Stainless steel|Trap: Anti-odour, anti-insect|Outlet: 50 mm'],

    ['PVC ball valve', 'fittings', 'Valves', 'p_pvc_fit', 38, 0, 150, 0, 'Solvent-weld PVC ball valve for water lines. Price each, 20–50 mm.', 'Sizes: 20, 25, 32, 40, 50 mm|Pressure: PN10|Joint: Solvent weld|Price: From MVR 38 (20 mm)'],
    ['Brass angle valve 1/2"', 'fittings', 'Valves', 'c_fitting', 85, 0, 120, 0, 'Quarter-turn angle valve for basins, toilets and sinks.', 'Material: Brass, chrome plated|Connection: 1/2" × 1/2"|Handle: Quarter turn|Use: Basin, toilet and sink supply'],
    ['PVC pressure pipe 20 mm × 6 m', 'fittings', 'PVC pipes & fittings', 'c_fitting', 65, 0, 300, 0, 'PN10 pressure pipe for cold-water plumbing. Price per 6 m length.', 'Diameter: 20 mm|Length: 6 m|Pressure: PN10|Colour: Grey'],
    ['PTFE thread seal tape', 'fittings', 'PVC pipes & fittings', 'p_pvc_fit', 10, 0, 800, 0, 'Plumber\'s tape for sealing threaded joints. Price per roll.', 'Width: 12 mm|Length: 10 m|Use: Water and gas threads|Price: Per roll'],
    ['Stainless steel cabinet handle 128 mm', 'fittings', 'Cabinet hardware', 'p_steel_fit', 35, 0, 400, 0, 'Bar handle for kitchen and vanity cabinets. Price each.', 'Centres: 128 mm|Length: 188 mm|Material: Stainless steel|Finish: Brushed|Screws: Included'],
    ['Soft-close cabinet hinges (pair)', 'fittings', 'Cabinet hardware', 'c_fitting', 75, 0, 150, 1, 'Clip-on concealed hinges with built-in soft-close. Price per pair.', 'Type: 35 mm concealed, full overlay|Opening: 105°|Close: Built-in soft-close|Fixing: Clip-on, 3-way adjustable'],
  ];

  const prods = P.map((a, i) => ({
    id: 'p' + (i + 1), name: a[0], cat: a[1], sub: a[2], img: 'img/' + a[3] + '.jpg', price: a[4], old: a[5], stock: a[6], isNew: !!a[7],
    desc: a[8], specs: a[9].split('|').map(s => { const k = s.indexOf(':'); return [s.slice(0, k).trim(), s.slice(k + 1).trim()]; }),
    pop: i < 19 ? 100 - i * 3 : 60 - (i - 19), created: i < 19 ? '2026-12-' + String(1 + i).padStart(2, '0') : '2026-12-' + String(20 + Math.floor((i - 19) / 3)).padStart(2, '0'),
  }));

  window.NIBA_CATALOG = { cats, prods };
})();
