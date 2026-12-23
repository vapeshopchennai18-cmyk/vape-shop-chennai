export interface ChennaiHub {
  slug: string;
  targetSlug?: string;
  name: string;
  eta: string;
  corridor: string;
  zone:
    | "Central Chennai"
    | "South Chennai"
    | "OMR & ECR Corridor"
    | "West & North-West Chennai";
  description: string;
  pincodes: string[];
  keyAreas: string;
}

export interface ChennaiLocality {
  slug: string;
  name: string;
  zone: ChennaiHub["zone"];
  eta: string;
  pincodes: string[];
  landmarks: string;
  hubSlug: string;
  areaContext: string;
}

export interface ZoneProfile {
  riderNote: string;
  popularCategories: string;
  packagingNote: string;
}

export const ZONE_PROFILES: Record<ChennaiHub["zone"], ZoneProfile> = {
  "Central Chennai": {
    riderNote:
      "Central dispatch riders operate continuously along Anna Salai, Valluvar Kottam, TTK Road, and Usman Road to avoid peak-hour bottlenecks.",
    popularCategories:
      "High-puff rechargeable disposables (Elf Bar BC5000, Lost Mary MT35000) and sleek refillable pod systems (Uwell Caliburn G3 Pro, Vaporesso XROS 5) are top choices across Central Chennai.",
    packagingNote:
      "Every Central Chennai residential, studio, and office handover arrives inside plain, unbranded outer boxes with tamper-evident security seals.",
  },
  "South Chennai": {
    riderNote:
      "South Chennai orders route through our Adyar and Velachery express hubs via Sardar Patel Road, Velachery Bypass, and GST Road for rapid doorstep delivery.",
    popularCategories:
      "Adult buyers in South Chennai frequently pair long-lasting 35K–50K disposables with 30ml UK Pod Salt and Elfliq nicotine salts plus factory-sealed replacement pods.",
    packagingNote:
      "Discrete apartment-gate or doorstep handovers are standard across South Chennai gated communities, hostels, and residential lanes.",
  },
  "OMR & ECR Corridor": {
    riderNote:
      "Dedicated IT Corridor and Coastal riders cover Rajiv Gandhi Salai (OMR) and East Coast Road (ECR) with direct dispatch to tech parks, apartments, and beachside villas.",
    popularCategories:
      "USB-C rechargeable high-puff devices (Nasty Bolt 50K, Geek Bar Burj 80000, iGET 10K) and compact leak-proof pod kits lead OMR and ECR orders.",
    packagingNote:
      "Security-gate friendly unbranded parcels include live WhatsApp rider tracking and scratch-off hologram verification before handover.",
  },
  "West & North-West Chennai": {
    riderNote:
      "Our Anna Nagar and Guindy–Porur dispatch lines navigate 2nd Avenue, 100 Feet Road, Arcot Road, and Mount Poonamallee Road for reliable same-day delivery.",
    popularCategories:
      "From starter vape kits and Geekvape Aegis B60 pod mods to popular Elf Bar and Lost Mary flavors, full catalog stock is dispatched daily to West & North-West Chennai.",
    packagingNote:
      "All parcels ship factory-sealed inside discreet, unbranded outer wraps with strict 21+ adult handover compliance.",
  },
};

export const CHENNAI_HUBS: ChennaiHub[] = [
  {
    slug: "t-nagar",
    name: "T. Nagar",
    eta: "25–35 Minutes",
    corridor: "T. Nagar & Pondy Bazaar Express Hub",
    zone: "Central Chennai",
    description:
      "Fastest Central Chennai dispatch route covering Usman Road, Pondy Bazaar, and Panagal Park with QR-verified factory-sealed stock.",
    pincodes: ["600017"],
    keyAreas: "Usman Road, Pondy Bazaar, Panagal Park, North Boag Road",
  },
  {
    slug: "anna-nagar",
    name: "Anna Nagar",
    eta: "30–40 Minutes",
    corridor: "Anna Nagar & 2nd Avenue Dispatch Line",
    zone: "West & North-West Chennai",
    description:
      "Dedicated North-West Chennai rider coverage for Anna Nagar East, West, Tower Park, and Thirumangalam in discreet tamper-evident packaging.",
    pincodes: ["600040", "600102"],
    keyAreas: "2nd Avenue, Tower Park, Anna Nagar Roundtana, Thirumangalam",
  },
  {
    slug: "adyar",
    name: "Adyar",
    eta: "25–35 Minutes",
    corridor: "Adyar & Gandhi Nagar Express Corridor",
    zone: "South Chennai",
    description:
      "Rapid South Chennai same-day delivery covering Adyar, Gandhi Nagar, Indira Nagar, and Kotturpuram with live WhatsApp dispatch updates.",
    pincodes: ["600020", "600085"],
    keyAreas: "Gandhi Nagar, Indira Nagar, LB Road, Sardar Patel Road",
  },
  {
    slug: "nungambakkam",
    name: "Nungambakkam",
    eta: "20–30 Minutes",
    corridor: "Nungambakkam & Khader Nawaz Hub",
    zone: "Central Chennai",
    description:
      "Ultra-fast central dispatch across Nungambakkam High Road, Khader Nawaz Khan Road, and Egmore residential & commercial zones.",
    pincodes: ["600034", "600008"],
    keyAreas: "Khader Nawaz Khan Road, Valluvar Kottam, Sterling Road, Egmore",
  },
  {
    slug: "velachery",
    name: "Velachery",
    eta: "30–45 Minutes",
    corridor: "Velachery & Bypass Road Hub",
    zone: "South Chennai",
    description:
      "Reliable South Chennai express courier coverage for Velachery Main Road, Phoenix Marketcity zone, and Taramani link road.",
    pincodes: ["600042"],
    keyAreas: "Velachery Bypass, Phoenix Marketcity Area, Vijayanagar, Taramani",
  },
  {
    slug: "omr-thoraipakkam",
    name: "OMR (Thoraipakkam)",
    eta: "35–50 Minutes",
    corridor: "OMR IT Corridor Express Line",
    zone: "OMR & ECR Corridor",
    description:
      "Dedicated IT Corridor dispatch covering Perungudi, Thoraipakkam, Karapakkam, and Sholinganallur tech parks & apartments.",
    pincodes: ["600097", "600096", "600119"],
    keyAreas: "Thoraipakkam, Perungudi, Karapakkam, Sholinganallur",
  },
  {
    slug: "alwarpet-mylapore",
    targetSlug: "alwarpet",
    name: "Alwarpet & Mylapore",
    eta: "25–35 Minutes",
    corridor: "TTK Road & Luz Church Road Hub",
    zone: "Central Chennai",
    description:
      "Same-day central delivery across Alwarpet, Mylapore, RA Puram, and Royapettah with plain unbranded outer packaging.",
    pincodes: ["600018", "600004", "600014"],
    keyAreas: "TTK Road, Boat Club, Luz Church Road, RA Puram, Royapettah",
  },
  {
    slug: "besant-nagar-ecr",
    targetSlug: "besant-nagar",
    name: "Besant Nagar & ECR",
    eta: "30–45 Minutes",
    corridor: "Coastal & Thiruvanmiyur Express Route",
    zone: "OMR & ECR Corridor",
    description:
      "Coastal Chennai express coverage for Besant Nagar, Elliot's Beach, Thiruvanmiyur, and Neelankarai along ECR.",
    pincodes: ["600090", "600041", "600115"],
    keyAreas: "Besant Nagar, Thiruvanmiyur, Palavakkam, Neelankarai",
  },
  {
    slug: "guindy-porur",
    targetSlug: "guindy",
    name: "Guindy & Porur",
    eta: "30–50 Minutes",
    corridor: "South-West & Mount Poonamallee Hub",
    zone: "West & North-West Chennai",
    description:
      "Extended West Chennai rider network reaching Guindy, Ekkatuthangal, Vadapalani, and Porur within 30 to 50 minutes.",
    pincodes: ["600032", "600026", "600116"],
    keyAreas: "Guindy, Ekkatuthangal, Vadapalani, Ashok Nagar, Porur",
  },
];

export const CHENNAI_LOCALITIES: ChennaiLocality[] = [
  // Central Chennai
  {
    slug: "t-nagar",
    name: "T. Nagar",
    zone: "Central Chennai",
    eta: "25–35 Minutes",
    pincodes: ["600017"],
    landmarks: "Usman Road, Pondy Bazaar, Panagal Park",
    hubSlug: "t-nagar",
    areaContext:
      "Covering retail streets around Pondy Bazaar, Mambalam Railway Station, North Boag Road, and residential lanes off Habibullah Road with direct central rider dispatch.",
  },
  {
    slug: "nungambakkam",
    name: "Nungambakkam",
    zone: "Central Chennai",
    eta: "20–30 Minutes",
    pincodes: ["600034"],
    landmarks: "Khader Nawaz Khan Road, Sterling Road",
    hubSlug: "nungambakkam",
    areaContext:
      "Our fastest central dispatch zone serving Khader Nawaz Khan Road cafes, Nungambakkam High Road offices, Haddows Road, and residential streets near Loyola College.",
  },
  {
    slug: "alwarpet",
    name: "Alwarpet",
    zone: "Central Chennai",
    eta: "25–35 Minutes",
    pincodes: ["600018"],
    landmarks: "TTK Road, Boat Club Road, Cenotaph Road",
    hubSlug: "alwarpet-mylapore",
    areaContext:
      "Discreet doorstep delivery across TTK Road, Boat Club Road, Poes Garden, and Cenotaph Road apartments with zero external branding on outer parcels.",
  },
  {
    slug: "mylapore",
    name: "Mylapore",
    zone: "Central Chennai",
    eta: "25–35 Minutes",
    pincodes: ["600004"],
    landmarks: "Luz Church Road, Santhome, Kapaleeshwarar Tank",
    hubSlug: "alwarpet-mylapore",
    areaContext:
      "Fast same-day courier access along Luz Church Road, Kutchery Road, Santhome High Road, and Mylapore MRTS station surroundings.",
  },
  {
    slug: "royapettah",
    name: "Royapettah",
    zone: "Central Chennai",
    eta: "25–35 Minutes",
    pincodes: ["600014"],
    landmarks: "Express Avenue Area, Peters Road",
    hubSlug: "alwarpet-mylapore",
    areaContext:
      "Immediate central routing near Express Avenue Mall, Whites Road, Peters Road, and Royapettah High Road commercial and residential pockets.",
  },
  {
    slug: "egmore",
    name: "Egmore",
    zone: "Central Chennai",
    eta: "25–35 Minutes",
    pincodes: ["600008"],
    landmarks: "Pantheon Road, Ethiraj Salai",
    hubSlug: "nungambakkam",
    areaContext:
      "Quick central courier service covering Pantheon Road, Ethiraj Salai, Casa Major Road, and hotels or residences around Chennai Egmore Metro & Railway Hub.",
  },
  {
    slug: "kilpauk",
    name: "Kilpauk",
    zone: "Central Chennai",
    eta: "25–40 Minutes",
    pincodes: ["600010"],
    landmarks: "Poonamallee High Road, New Avadi Road",
    hubSlug: "nungambakkam",
    areaContext:
      "Reliable dispatch along Kilpauk Garden Road, New Avadi Road, Taylor's Road, and Poonamallee High Road via Kilpauk Metro corridor.",
  },
  {
    slug: "kodambakkam",
    name: "Kodambakkam",
    zone: "Central Chennai",
    eta: "25–35 Minutes",
    pincodes: ["600024"],
    landmarks: "Arcot Road, Liberty Bridge",
    hubSlug: "t-nagar",
    areaContext:
      "Serving production studios, apartments, and residences across Arcot Road, Kodambakkam High Road, Trustpuram, and Liberty Bridge.",
  },
  {
    slug: "teynampet",
    name: "Teynampet",
    zone: "Central Chennai",
    eta: "20–35 Minutes",
    pincodes: ["600018"],
    landmarks: "Anna Flyover, Mount Road, Eldams Road",
    hubSlug: "alwarpet-mylapore",
    areaContext:
      "Express delivery centered around Teynampet Metro, Eldams Road, SIET College Road, and Gemini Circle / Anna Salai commercial towers.",
  },
  {
    slug: "gopalapuram",
    name: "Gopalapuram",
    zone: "Central Chennai",
    eta: "25–35 Minutes",
    pincodes: ["600086"],
    landmarks: "Avvai Shanmugam Salai, Conran Smith Road",
    hubSlug: "alwarpet-mylapore",
    areaContext:
      "Prompt central drop-offs across Cathedral Road, Avvai Shanmugam Salai, Conran Smith Road, and Lloyds Road residential avenues.",
  },
  {
    slug: "triplicane",
    name: "Triplicane",
    zone: "Central Chennai",
    eta: "25–40 Minutes",
    pincodes: ["600005"],
    landmarks: "Wallajah Road, Marina Beach Road, Triplicane High Road",
    hubSlug: "alwarpet-mylapore",
    areaContext:
      "Seamless access across Wallajah Road, Bharathi Salai, Chepauk MRTS zone, and Kamarajar Salai near Marina Beach.",
  },
  {
    slug: "chetpet",
    name: "Chetpet",
    zone: "Central Chennai",
    eta: "25–35 Minutes",
    pincodes: ["600031"],
    landmarks: "Chetpet Eco Park, Harrington Road, Spur Tank Road",
    hubSlug: "nungambakkam",
    areaContext:
      "Rapid delivery along Harrington Road, McNichols Road, Spur Tank Road, and residential apartments near Chetpet Eco Park.",
  },
  {
    slug: "nandanam",
    name: "Nandanam",
    zone: "Central Chennai",
    eta: "25–35 Minutes",
    pincodes: ["600035"],
    landmarks: "Anna Salai, CIT Nagar, Chamiers Road",
    hubSlug: "t-nagar",
    areaContext:
      "Fast dispatch covering Nandanam Metro junction, CIT Nagar lanes, Turnballs Road, and Chamiers Road offices.",
  },
  {
    slug: "saidapet",
    name: "Saidapet",
    zone: "Central Chennai",
    eta: "25–40 Minutes",
    pincodes: ["600015"],
    landmarks: "Little Mount, Anna Salai, Jones Road",
    hubSlug: "t-nagar",
    areaContext:
      "Covering Little Mount Metro, Saidapet Bridge, Jones Road, and West Mambalam border streets with same-day local dispatch.",
  },
  {
    slug: "choolaimedu",
    name: "Choolaimedu",
    zone: "Central Chennai",
    eta: "25–35 Minutes",
    pincodes: ["600094"],
    landmarks: "Nelson Manickam Road, Mehta Nagar",
    hubSlug: "nungambakkam",
    areaContext:
      "Easy rider connectivity via Nelson Manickam Road, Gill Nagar, Mehta Nagar, and Choolaimedu High Road near Nungambakkam station.",
  },
  {
    slug: "west-mambalam",
    name: "West Mambalam",
    zone: "Central Chennai",
    eta: "25–35 Minutes",
    pincodes: ["600033"],
    landmarks: "Arya Gowda Road, Lake View Road, Mambalam Station",
    hubSlug: "t-nagar",
    areaContext:
      "Direct central rider access covering Arya Gowda Road, Lake View Road, Brindavan Street, and West Mambalam residential lanes near Ashok Nagar.",
  },
  {
    slug: "purasawalkam",
    name: "Purasawalkam",
    zone: "Central Chennai",
    eta: "30–40 Minutes",
    pincodes: ["600007"],
    landmarks: "Purasawalkam High Road, Kellys Corner, Doveton",
    hubSlug: "nungambakkam",
    areaContext:
      "Fast same-day dispatch across Purasawalkam High Road, Tana Street, Kellys Corner, and residential blocks near Kilpauk and Egmore.",
  },
  {
    slug: "vepery",
    name: "Vepery",
    zone: "Central Chennai",
    eta: "25–40 Minutes",
    pincodes: ["600007"],
    landmarks: "EVK Sampath Salai, Periyar EVR High Road, Ripon Area",
    hubSlug: "nungambakkam",
    areaContext:
      "Prompt central courier delivery along EVK Sampath Salai, Vepery High Road, Choolai, and Poonamallee High Road commercial zones.",
  },
  {
    slug: "mandaveli",
    name: "Mandaveli",
    zone: "Central Chennai",
    eta: "25–35 Minutes",
    pincodes: ["600028"],
    landmarks: "Mandaveli MRTS, St. Mary's Road, South Canal Bank Road",
    hubSlug: "alwarpet-mylapore",
    areaContext:
      "Discreet central-south delivery covering Mandaveli Bus Terminus, St. Mary's Road, Norton Road, and Mylapore–RA Puram border avenues.",
  },
  {
    slug: "aminjikarai",
    name: "Aminjikarai",
    zone: "Central Chennai",
    eta: "25–40 Minutes",
    pincodes: ["600029"],
    landmarks: "Nelson Manickam Road, Ampa Skywalk Area, Shenoy Nagar",
    hubSlug: "nungambakkam",
    areaContext:
      "Rapid delivery near Ampa Skyone Mall, Nelson Manickam Road, Pulla Avenue, and Shenoy Nagar Metro border.",
  },

  // South Chennai
  {
    slug: "adyar",
    name: "Adyar",
    zone: "South Chennai",
    eta: "25–35 Minutes",
    pincodes: ["600020"],
    landmarks: "Gandhi Nagar, LB Road, Sardar Patel Road",
    hubSlug: "adyar",
    areaContext:
      "Dedicated South Chennai express coverage across Gandhi Nagar, Indira Nagar, Kasturba Nagar, LB Road, and Sardar Patel Road near IIT Madras Gate.",
  },
  {
    slug: "velachery",
    name: "Velachery",
    zone: "South Chennai",
    eta: "30–45 Minutes",
    pincodes: ["600042"],
    landmarks: "Velachery Bypass, Phoenix Marketcity Area",
    hubSlug: "velachery",
    areaContext:
      "Full coverage across Velachery Main Road, Vijayanagar Bus Terminus, 100 Feet Bypass Road, Phoenix Marketcity zone, and Taramani Link Road.",
  },
  {
    slug: "besant-nagar",
    name: "Besant Nagar",
    zone: "South Chennai",
    eta: "30–40 Minutes",
    pincodes: ["600090"],
    landmarks: "Elliot's Beach, 4th Main Road",
    hubSlug: "besant-nagar-ecr",
    areaContext:
      "Quick coastal South Chennai drop-offs around Elliot's Beach, 2nd & 4th Main Roads, Kalakshetra Colony, and Tiger Varadachari Road.",
  },
  {
    slug: "kotturpuram",
    name: "Kotturpuram",
    zone: "South Chennai",
    eta: "25–35 Minutes",
    pincodes: ["600085"],
    landmarks: "Anna Centenary Library Area, River View Road",
    hubSlug: "adyar",
    areaContext:
      "Rapid delivery around Anna Centenary Library, Gandhi Mandapam Road, River View Road, and Kottur Gardens residential enclaves.",
  },
  {
    slug: "ra-puram",
    name: "RA Puram",
    zone: "South Chennai",
    eta: "25–35 Minutes",
    pincodes: ["600028"],
    landmarks: "Greenways Road, 2nd Main Road",
    hubSlug: "alwarpet-mylapore",
    areaContext:
      "Serving Greenways Road, Mandaveli, MRC Nagar, and RA Puram 2nd & 3rd Main Roads with discreet same-day courier handover.",
  },
  {
    slug: "madipakkam",
    name: "Madipakkam",
    zone: "South Chennai",
    eta: "35–50 Minutes",
    pincodes: ["600091"],
    landmarks: "Bazaar Main Road, Medavakkam Main Road",
    hubSlug: "velachery",
    areaContext:
      "Consistent South Chennai coverage for Ram Nagar, Sabari Salai, Bazaar Main Road, and Koot Road residential apartments via Velachery hub.",
  },
  {
    slug: "chromepet",
    name: "Chromepet",
    zone: "South Chennai",
    eta: "40–55 Minutes",
    pincodes: ["600044"],
    landmarks: "GST Road, MIT Flyover",
    hubSlug: "velachery",
    areaContext:
      "Express GST Road dispatch reaching Chromepet Railway Station, MIT Flyover, Radha Nagar, and Hasthinapuram residential zones.",
  },
  {
    slug: "tambaram",
    name: "Tambaram",
    zone: "South Chennai",
    eta: "45–60 Minutes",
    pincodes: ["600045"],
    landmarks: "Tambaram Sanatorium, East Tambaram",
    hubSlug: "velachery",
    areaContext:
      "Reliable same-day delivery across East & West Tambaram, Camp Road, Tambaram Sanatorium, and Selaiyur via GST Road express line.",
  },
  {
    slug: "nanganallur",
    name: "Nanganallur",
    zone: "South Chennai",
    eta: "35–50 Minutes",
    pincodes: ["600061"],
    landmarks: "100 Feet Road, Pazhavanthangal, Independence Park",
    hubSlug: "velachery",
    areaContext:
      "Fast South-West routing across Nanganallur 100 Feet Road, Pazhavanthangal subway, and Voltas Colony near Chennai Airport.",
  },
  {
    slug: "pallikaranai",
    name: "Pallikaranai",
    zone: "South Chennai",
    eta: "35–50 Minutes",
    pincodes: ["600100"],
    landmarks: "Velachery-Tambaram Road, Kamakoti Nagar",
    hubSlug: "velachery",
    areaContext:
      "Serving gated apartments and IT commuter residences along Velachery–Tambaram Main Road, Kamakoti Nagar, and Narayanapuram.",
  },
  {
    slug: "medavakkam",
    name: "Medavakkam",
    zone: "South Chennai",
    eta: "40–55 Minutes",
    pincodes: ["600100"],
    landmarks: "Medavakkam Koot Road, Perumbakkam Link",
    hubSlug: "velachery",
    areaContext:
      "Same-day courier access covering Medavakkam Koot Road, Perumbakkam Main Road, Mambakkam Road, and neighboring gated communities.",
  },
  {
    slug: "pallavaram",
    name: "Pallavaram",
    zone: "South Chennai",
    eta: "40–55 Minutes",
    pincodes: ["600043"],
    landmarks: "GST Road, Airport Zone, Cantonment",
    hubSlug: "velachery",
    areaContext:
      "Convenient airport-corridor delivery serving Pallavaram Flyover, Zamin Pallavaram, Tirusulam, and Radial Road apartments.",
  },
  {
    slug: "keelkattalai",
    name: "Keelkattalai",
    zone: "South Chennai",
    eta: "35–50 Minutes",
    pincodes: ["600117"],
    landmarks: "Medavakkam Main Road, Kovilambakkam",
    hubSlug: "velachery",
    areaContext:
      "Direct dispatch along Radial Road, Madipakkam–Keelkattalai junction, and Kovilambakkam residential layouts.",
  },
  {
    slug: "shastri-nagar",
    name: "Shastri Nagar",
    zone: "South Chennai",
    eta: "25–35 Minutes",
    pincodes: ["600020"],
    landmarks: "Lattice Bridge Road, 1st Avenue Shastri Nagar, Adyar",
    hubSlug: "adyar",
    areaContext:
      "Ultra-quick South Chennai delivery across Shastri Nagar 1st–4th Avenues, Lattice Bridge Road, and Besant Nagar border.",
  },
  {
    slug: "perumbakkam",
    name: "Perumbakkam",
    zone: "South Chennai",
    eta: "40–55 Minutes",
    pincodes: ["600100"],
    landmarks: "Global Hospitals Road, Cheran Nagar, Sholinganallur Link",
    hubSlug: "velachery",
    areaContext:
      "Dedicated South Chennai express reach for Perumbakkam high-rise communities, Global Health City corridor, and Medavakkam link road.",
  },
  {
    slug: "selaiyur",
    name: "Selaiyur",
    zone: "South Chennai",
    eta: "45–60 Minutes",
    pincodes: ["600073"],
    landmarks: "Camp Road, Tambaram East Link, Bharath Nagar",
    hubSlug: "velachery",
    areaContext:
      "Same-day local courier delivery across Selaiyur, Camp Road, Velachery Main Road South, and East Tambaram neighborhoods.",
  },
  {
    slug: "madambakkam",
    name: "Madambakkam",
    zone: "South Chennai",
    eta: "45–60 Minutes",
    pincodes: ["600126"],
    landmarks: "Madambakkam Main Road, Rajakilpakkam, Sembakkam",
    hubSlug: "velachery",
    areaContext:
      "Reliable South Chennai doorstep delivery reaching Madambakkam Main Road, Rajakilpakkam, and Sembakkam residential layouts.",
  },
  {
    slug: "st-thomas-mount",
    name: "St. Thomas Mount",
    zone: "South Chennai",
    eta: "30–45 Minutes",
    pincodes: ["600016"],
    landmarks: "Butt Road, Alandur Metro Junction, Kathipara South",
    hubSlug: "velachery",
    areaContext:
      "Fast dispatch around St. Thomas Mount Metro & Railway Station, Butt Road, Alandur, and Officers Training Academy area.",
  },

  // OMR & ECR Corridor
  {
    slug: "omr-thoraipakkam",
    name: "OMR (Thoraipakkam)",
    zone: "OMR & ECR Corridor",
    eta: "35–50 Minutes",
    pincodes: ["600097"],
    landmarks: "OMR IT Expressway, Okkiyampet",
    hubSlug: "omr-thoraipakkam",
    areaContext:
      "Central OMR IT Expressway dispatch covering Thoraipakkam Junction, Okkiyampet, Mettukuppam, and neighboring corporate tech campuses.",
  },
  {
    slug: "perungudi",
    name: "Perungudi",
    zone: "OMR & ECR Corridor",
    eta: "30–45 Minutes",
    pincodes: ["600096"],
    landmarks: "World Trade Center OMR, Kandanchavadi",
    hubSlug: "omr-thoraipakkam",
    areaContext:
      "Fast OMR gate delivery for World Trade Center Chennai, Kandanchavadi, RMZ Millenia, and Perungudi residential high-rises.",
  },
  {
    slug: "sholinganallur",
    name: "Sholinganallur",
    zone: "OMR & ECR Corridor",
    eta: "40–55 Minutes",
    pincodes: ["600119"],
    landmarks: "ELCOT IT Park, Sholinganallur Junction",
    hubSlug: "omr-thoraipakkam",
    areaContext:
      "Dedicated IT Corridor drop-offs across ELCOT SEZ, Sholinganallur Signal, Classic Farms, and ECR link road apartments.",
  },
  {
    slug: "thiruvanmiyur",
    name: "Thiruvanmiyur",
    zone: "OMR & ECR Corridor",
    eta: "30–45 Minutes",
    pincodes: ["600041"],
    landmarks: "Tidel Park, East Coast Road Start",
    hubSlug: "besant-nagar-ecr",
    areaContext:
      "Bridging South Chennai and ECR across Thiruvanmiyur MRTS, Tidel Park junction, Valmiki Nagar, and Kalakshetra Road.",
  },
  {
    slug: "ecr-neelankarai",
    name: "ECR (Neelankarai)",
    zone: "OMR & ECR Corridor",
    eta: "40–60 Minutes",
    pincodes: ["600115"],
    landmarks: "Neelankarai Beach Road, Palavakkam",
    hubSlug: "besant-nagar-ecr",
    areaContext:
      "Coastal ECR delivery reaching Neelankarai Beach lanes, Kapaleeshwarar Nagar, Vettuvankeni, and seaside villas in plain packaging.",
  },
  {
    slug: "navalur",
    name: "Navalur",
    zone: "OMR & ECR Corridor",
    eta: "45–60 Minutes",
    pincodes: ["600130"],
    landmarks: "Marina Mall OMR, Siruseri",
    hubSlug: "omr-thoraipakkam",
    areaContext:
      "South OMR express service covering Marina Mall, Olympia Opaline, Thalambur link road, and Navalur high-rise apartments.",
  },
  {
    slug: "taramani",
    name: "Taramani",
    zone: "OMR & ECR Corridor",
    eta: "30–40 Minutes",
    pincodes: ["600113"],
    landmarks: "IIT Madras Research Park, TIDEL Park, Ascendas",
    hubSlug: "omr-thoraipakkam",
    areaContext:
      "Rapid dispatch for professionals and residents near IIT Madras Research Park, TIDEL Park, Ascendas IT Park, and Taramani 100 Feet Road.",
  },
  {
    slug: "karapakkam",
    name: "Karapakkam",
    zone: "OMR & ECR Corridor",
    eta: "35–50 Minutes",
    pincodes: ["600097"],
    landmarks: "OMR IT Corridor, Dollar Stop, Tech Parks",
    hubSlug: "omr-thoraipakkam",
    areaContext:
      "Quick OMR corridor coverage around Karapakkam Dollar Stop, TCS/Infosys campus zones, and residential towers along OMR.",
  },
  {
    slug: "siruseri",
    name: "Siruseri",
    zone: "OMR & ECR Corridor",
    eta: "45–60 Minutes",
    pincodes: ["603103"],
    landmarks: "SIPCOT IT Park, Egattur, Padur",
    hubSlug: "omr-thoraipakkam",
    areaContext:
      "Same-day express courier reach to SIPCOT IT Park Siruseri, Egattur, Hiranandani Upscale, and Padur residential townships.",
  },
  {
    slug: "palavakkam",
    name: "Palavakkam",
    zone: "OMR & ECR Corridor",
    eta: "35–50 Minutes",
    pincodes: ["600041"],
    landmarks: "ECR Main Road, VGP Layout, Periyar Salai",
    hubSlug: "besant-nagar-ecr",
    areaContext:
      "Coastal ECR delivery along Palavakkam Beach Road, Periyar Salai, and VGP Layout residential neighborhoods.",
  },
  {
    slug: "kottivakkam",
    name: "Kottivakkam",
    zone: "OMR & ECR Corridor",
    eta: "30–45 Minutes",
    pincodes: ["600041"],
    landmarks: "East Coast Road, Venkateswara Nagar",
    hubSlug: "besant-nagar-ecr",
    areaContext:
      "Fast coastal handover covering Kottivakkam ECR Main Road, Venkateswara Nagar, and Journal Colony just south of Thiruvanmiyur.",
  },
  {
    slug: "injambakkam",
    name: "Injambakkam",
    zone: "OMR & ECR Corridor",
    eta: "40–60 Minutes",
    pincodes: ["600115"],
    landmarks: "VGP Golden Beach Road, Akkarai Link",
    hubSlug: "besant-nagar-ecr",
    areaContext:
      "Discreet same-day ECR drop-offs across Injambakkam, VGP Golden Beach zone, Olive Beach, and Akkarai coastal residences.",
  },
  {
    slug: "kelambakkam",
    name: "Kelambakkam",
    zone: "OMR & ECR Corridor",
    eta: "50–60 Minutes",
    pincodes: ["603103"],
    landmarks: "OMR South Junction, Thaiyur, Chettinad Hospital Area",
    hubSlug: "omr-thoraipakkam",
    areaContext:
      "Extended South OMR dispatch reaching Kelambakkam Junction, Thaiyur, Kovalam Road, and Chettinad Health City surroundings.",
  },
  {
    slug: "kandanchavadi",
    name: "Kandanchavadi",
    zone: "OMR & ECR Corridor",
    eta: "30–45 Minutes",
    pincodes: ["600096"],
    landmarks: "OMR SP Infocity, Lifeline Hospital Zone, Perungudi",
    hubSlug: "omr-thoraipakkam",
    areaContext:
      "Rapid OMR IT Expressway dispatch covering Kandanchavadi signal, SP Infocity, Apollo Specialty OMR, and nearby corporate offices.",
  },
  {
    slug: "padur",
    name: "Padur",
    zone: "OMR & ECR Corridor",
    eta: "45–60 Minutes",
    pincodes: ["603103"],
    landmarks: "OMR Padur Junction, Kazhipattur, Hindustan University Area",
    hubSlug: "omr-thoraipakkam",
    areaContext:
      "Same-day South OMR courier service covering Padur Junction, Kazhipattur gated apartments, and Kelambakkam border townships.",
  },
  {
    slug: "semmencherry",
    name: "Semmencherry",
    zone: "OMR & ECR Corridor",
    eta: "40–55 Minutes",
    pincodes: ["600119"],
    landmarks: "OMR Semmencherry, Sathyabama Zone, Classic Farms South",
    hubSlug: "omr-thoraipakkam",
    areaContext:
      "Direct OMR delivery covering Semmencherry tech campuses, residential towers, and Sholinganallur–Navalur corridor.",
  },
  {
    slug: "uthandi",
    name: "Uthandi",
    zone: "OMR & ECR Corridor",
    eta: "45–60 Minutes",
    pincodes: ["600119"],
    landmarks: "Uthandi Toll Plaza, ECR Beachfront Villas, VGP South",
    hubSlug: "besant-nagar-ecr",
    areaContext:
      "Discreet ECR coastal delivery reaching Uthandi Toll Plaza, beach resorts, and coastal residential enclaves along East Coast Road.",
  },

  // West & North-West Chennai
  {
    slug: "anna-nagar",
    name: "Anna Nagar",
    zone: "West & North-West Chennai",
    eta: "30–40 Minutes",
    pincodes: ["600040"],
    landmarks: "2nd Avenue, Tower Park, Roundtana",
    hubSlug: "anna-nagar",
    areaContext:
      "Comprehensive coverage across Anna Nagar East & West, 2nd Avenue, Shanthi Colony, Tower Park Metro, and Thirumangalam Roundtana.",
  },
  {
    slug: "guindy",
    name: "Guindy",
    zone: "West & North-West Chennai",
    eta: "30–40 Minutes",
    pincodes: ["600032"],
    landmarks: "Guindy Industrial Estate, Kathipara",
    hubSlug: "guindy-porur",
    areaContext:
      "Strategic hub coverage around Kathipara Flyover, Guindy Metro, Olympia Tech Park, Ekkatuthangal, and Race Course Road.",
  },
  {
    slug: "porur",
    name: "Porur",
    zone: "West & North-West Chennai",
    eta: "35–50 Minutes",
    pincodes: ["600116"],
    landmarks: "Mount Poonamallee Road, DLF IT Park",
    hubSlug: "guindy-porur",
    areaContext:
      "Fast West Chennai delivery across Porur Roundabout, Mount Poonamallee High Road, DLF IT Park, and Sri Ramachandra Medical Center area.",
  },
  {
    slug: "vadapalani",
    name: "Vadapalani",
    zone: "West & North-West Chennai",
    eta: "30–40 Minutes",
    pincodes: ["600026"],
    landmarks: "Forum Vijaya Mall Area, 100 Feet Road",
    hubSlug: "guindy-porur",
    areaContext:
      "Direct dispatch near Nexus Vijaya Mall, Vadapalani Metro, Arcot Road, and Saligramam residential apartments.",
  },
  {
    slug: "ashok-nagar",
    name: "Ashok Nagar",
    zone: "West & North-West Chennai",
    eta: "30–40 Minutes",
    pincodes: ["600083"],
    landmarks: "Ashok Pillar, 100 Feet Road",
    hubSlug: "guindy-porur",
    areaContext:
      "Covering Ashok Pillar, 100 Feet Road, Jafferkhanpet border, and Ashok Nagar Metro residential avenues in plain packaging.",
  },
  {
    slug: "mogappair",
    name: "Mogappair",
    zone: "West & North-West Chennai",
    eta: "35–50 Minutes",
    pincodes: ["600037"],
    landmarks: "Mogappair East & West, Nolambur",
    hubSlug: "anna-nagar",
    areaContext:
      "Reliable North-West Chennai delivery across Mogappair East, Mogappair West, Nolambur, and Golden George Nagar via Anna Nagar hub.",
  },
  {
    slug: "ambattur",
    name: "Ambattur",
    zone: "West & North-West Chennai",
    eta: "40–55 Minutes",
    pincodes: ["600053"],
    landmarks: "Ambattur Industrial Estate, OT",
    hubSlug: "anna-nagar",
    areaContext:
      "Same-day rider access to Ambattur IT & Industrial Estate, Korattur border, Venkatapuram, and Ambattur OT.",
  },
  {
    slug: "kk-nagar",
    name: "K.K. Nagar",
    zone: "West & North-West Chennai",
    eta: "30–45 Minutes",
    pincodes: ["600078"],
    landmarks: "PT Rajan Salai, Munusamy Salai, Double Tank",
    hubSlug: "guindy-porur",
    areaContext:
      "Quick delivery across K.K. Nagar Sector 1–12, PT Rajan Salai, Munusamy Salai, and Ramasamy Salai residential blocks.",
  },
  {
    slug: "valasaravakkam",
    name: "Valasaravakkam",
    zone: "West & North-West Chennai",
    eta: "35–50 Minutes",
    pincodes: ["600087"],
    landmarks: "Arcot Road, Alwarthirunagar",
    hubSlug: "guindy-porur",
    areaContext:
      "Smooth West Chennai routing covering Arcot Road, Alwarthirunagar, Chowdry Nagar, and Kesavardhini residential zones.",
  },
  {
    slug: "virugambakkam",
    name: "Virugambakkam",
    zone: "West & North-West Chennai",
    eta: "30–45 Minutes",
    pincodes: ["600092"],
    landmarks: "Kaliamman Koil Street, Chinmaya Nagar",
    hubSlug: "guindy-porur",
    areaContext:
      "Express delivery along Kaliamman Koil Street, Chinmaya Nagar, Natesan Nagar, and Koyambedu–Arcot Road link.",
  },
  {
    slug: "koyambedu",
    name: "Koyambedu",
    zone: "West & North-West Chennai",
    eta: "30–45 Minutes",
    pincodes: ["600107"],
    landmarks: "VR Chennai Mall Area, CMBT Junction, 100 Feet Road",
    hubSlug: "anna-nagar",
    areaContext:
      "Fast dispatch covering VR Chennai Mall zone, Koyambedu Metro, CMBT Junction, and 100 Feet Road residences.",
  },
  {
    slug: "ramapuram",
    name: "Ramapuram",
    zone: "West & North-West Chennai",
    eta: "35–50 Minutes",
    pincodes: ["600089"],
    landmarks: "DLF Cybercity, Mount Poonamallee Road",
    hubSlug: "guindy-porur",
    areaContext:
      "Dedicated IT park & residential drop-offs across DLF Cybercity, Manapakkam, SRM Ramapuram, and Mount Poonamallee Road.",
  },
  {
    slug: "perambur",
    name: "Perambur",
    zone: "West & North-West Chennai",
    eta: "35–50 Minutes",
    pincodes: ["600011"],
    landmarks: "Paper Mills Road, Sembium, Jawahar Nagar",
    hubSlug: "anna-nagar",
    areaContext:
      "Same-day North Chennai coverage reaching Perambur Paper Mills Road, Sembium, Jawahar Nagar, and Spectrum Mall area.",
  },
  {
    slug: "kolathur",
    name: "Kolathur",
    zone: "West & North-West Chennai",
    eta: "40–55 Minutes",
    pincodes: ["600099"],
    landmarks: "Retteri Junction, 200 Feet Ring Road",
    hubSlug: "anna-nagar",
    areaContext:
      "Extended North-West Chennai dispatch across Retteri Junction, Poompuhar Nagar, Kumaran Nagar, and 200 Feet Ring Road.",
  },
  {
    slug: "ekkatuthangal",
    name: "Ekkatuthangal",
    zone: "West & North-West Chennai",
    eta: "25–35 Minutes",
    pincodes: ["600032"],
    landmarks: "Ekkatuthangal Metro, Jawaharlal Nehru Salai, Olympia Park",
    hubSlug: "guindy-porur",
    areaContext:
      "Ultra-fast dispatch near Ekkatuthangal Metro, Olympia Tech Park, Tamarai Tech Park, and Guindy Industrial Estate.",
  },
  {
    slug: "saligramam",
    name: "Saligramam",
    zone: "West & North-West Chennai",
    eta: "30–40 Minutes",
    pincodes: ["600093"],
    landmarks: "Arunachalam Road, Dasarathapuram, Kaveri Rangan Nagar",
    hubSlug: "guindy-porur",
    areaContext:
      "Prompt West Chennai rider coverage along Arunachalam Road, Gandhi Nagar Saligramam, and Vadapalani–Virugambakkam borders.",
  },
  {
    slug: "arumbakkam",
    name: "Arumbakkam",
    zone: "West & North-West Chennai",
    eta: "25–40 Minutes",
    pincodes: ["600106"],
    landmarks: "Arumbakkam Metro, 100 Feet Road, MMDA Colony",
    hubSlug: "anna-nagar",
    areaContext:
      "Quick central-west delivery covering Arumbakkam Metro Station, 100 Feet Road, Razack Garden, and MMDA Colony residences.",
  },
  {
    slug: "thirumangalam",
    name: "Thirumangalam",
    zone: "West & North-West Chennai",
    eta: "30–40 Minutes",
    pincodes: ["600040"],
    landmarks: "Thirumangalam Metro, Anna Nagar West Extension, VR Link",
    hubSlug: "anna-nagar",
    areaContext:
      "Fast North-West delivery centered at Thirumangalam Metro, Park Road, Anna Nagar West Extension, and Collector Nagar.",
  },
  {
    slug: "manapakkam",
    name: "Manapakkam",
    zone: "West & North-West Chennai",
    eta: "35–50 Minutes",
    pincodes: ["600125"],
    landmarks: "L&T Infotech Park, MIOT Hospital Zone, Riverview Colony",
    hubSlug: "guindy-porur",
    areaContext:
      "Dedicated Mount Poonamallee corridor delivery covering L&T IT Park, Manapakkam Main Road, and Ramapuram border apartments.",
  },
  {
    slug: "villivakkam",
    name: "Villivakkam",
    zone: "West & North-West Chennai",
    eta: "35–50 Minutes",
    pincodes: ["600049"],
    landmarks: "Villivakkam Railway Station, Sidco Nagar, ICF Colony",
    hubSlug: "anna-nagar",
    areaContext:
      "Reliable same-day delivery across Villivakkam Market, Sidco Nagar, ICF Colony, and Anna Nagar North border.",
  },
];

export const LOCATION_ZONES: ChennaiHub["zone"][] = [
  "Central Chennai",
  "South Chennai",
  "OMR & ECR Corridor",
  "West & North-West Chennai",
];

export function getAllLocationSlugs(): string[] {
  return [
    ...new Set([
      ...CHENNAI_LOCALITIES.map((l) => l.slug),
      ...CHENNAI_HUBS.map((h) => h.slug),
    ]),
  ];
}

export function getNearbyLocations(
  currentSlug: string,
  zone: ChennaiHub["zone"],
  limit = 12
): ChennaiLocality[] {
  const sameZone = CHENNAI_LOCALITIES.filter(
    (l) => l.slug !== currentSlug && l.zone === zone
  );
  const otherZones = CHENNAI_LOCALITIES.filter(
    (l) => l.slug !== currentSlug && l.zone !== zone
  );
  return [...sameZone, ...otherZones].slice(0, limit);
}

export function getLocationBySlug(slug: string) {
  const locality = CHENNAI_LOCALITIES.find((l) => l.slug === slug);
  if (locality) {
    const hub = CHENNAI_HUBS.find((h) => h.slug === locality.hubSlug);
    return {
      slug: locality.slug,
      canonicalSlug: locality.slug,
      isLocality: true,
      name: locality.name,
      zone: locality.zone,
      eta: locality.eta,
      pincodes: locality.pincodes,
      landmarks: locality.landmarks,
      hubSlug: locality.hubSlug,
      areaContext: locality.areaContext,
      corridor: hub?.corridor || `${locality.name} Express Dispatch`,
      description: `Order 100% authentic, QR-verified disposable vapes, refillable pod systems, and imported e-liquids in ${locality.name}, Chennai (${locality.pincodes.join(", ")}). Dispatched via our ${hub?.corridor || `${locality.zone} Express Hub`} near ${locality.landmarks} in ${locality.eta} with plain, tamper-evident packaging.`,
    };
  }

  const hub = CHENNAI_HUBS.find((h) => h.slug === slug);
  if (hub) {
    const canonicalSlug = hub.targetSlug ?? hub.slug;
    return {
      slug: hub.slug,
      canonicalSlug,
      isLocality: !hub.targetSlug,
      name: hub.name,
      zone: hub.zone,
      eta: hub.eta,
      pincodes: hub.pincodes,
      landmarks: hub.keyAreas,
      hubSlug: hub.slug,
      areaContext: hub.description,
      corridor: hub.corridor,
      description: hub.description,
    };
  }

  return undefined;
}
