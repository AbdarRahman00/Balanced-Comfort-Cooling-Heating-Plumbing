export interface ServiceArea {
  slug: string;
  name: string;
  county: string;
  zipCodes: string[];
  description: string;
  highlights: string[];
}

export const serviceAreasData: ServiceArea[] = [
  {
    slug: "visalia",
    name: "Visalia",
    county: "Tulare County",
    zipCodes: ["93277", "93291", "93292"],
    description: "As our home base, we provide premium 24/7 heating, cooling, and plumbing services directly to homeowners and businesses throughout the Visalia community.",
    highlights: ["Same-Day Emergency Dispatch", "Local Visalia Office Location", "Discounted Maintenance Plans"]
  },
  {
    slug: "fresno",
    name: "Fresno",
    county: "Fresno County",
    zipCodes: ["93701", "93710", "93720", "93722"],
    description: "Serving the Fresno metro area, our dispatch team brings rapid-response HVAC and plumbing diagnostics directly to Fresno households.",
    highlights: ["Licensed & Insured Crews", "Complete Sewer hydro-jetting", "High-SEER AC replacements"]
  },
  {
    slug: "clovis",
    name: "Clovis",
    county: "Fresno County",
    zipCodes: ["93611", "93612", "93619"],
    description: "Balanced Comfort provides high-efficiency comfort upgrades, smart thermostat installs, and premium plumbing services to homeowners in Clovis.",
    highlights: ["Eco-Friendly Tankless Systems", "NATE-certified technicians", "Upfront Flat-Rate Pricing"]
  },
  {
    slug: "tulare",
    name: "Tulare",
    county: "Tulare County",
    zipCodes: ["93274", "93275"],
    description: "Providing Tulare homeowners with highly rated heating repairs, water damage drying, and rapid drain unclogging since day one.",
    highlights: ["Slab Leak Detection experts", "Fast Furnace repairs", "Water heater installations"]
  },
  {
    slug: "madera",
    name: "Madera",
    county: "Madera County",
    zipCodes: ["93636", "93637", "93638"],
    description: "From AC replacements to garbage disposal repairs, our crews travel throughout Madera to ensure home systems operate flawlessly.",
    highlights: ["Free new system quotes", "Duct cleaning services", "24/7 emergency response"]
  },
  {
    slug: "selma",
    name: "Selma",
    county: "Fresno County",
    zipCodes: ["93662"],
    description: "Providing top-tier central heating repairs, PEX repiping, and seasonal HVAC tune-ups throughout Selma.",
    highlights: ["Highly Rated Plumbers", "AC maintenance care", "Emergency service access"]
  },
  {
    slug: "reedley",
    name: "Reedley",
    county: "Fresno County",
    zipCodes: ["93654"],
    description: "Keeping Reedley families comfortable in hot summers and chilly winters with professional, honest heating and cooling care.",
    highlights: ["Family-first company values", "Heat pump specialists", "Honest diagnostic checks"]
  },
  {
    slug: "sanger",
    name: "Sanger",
    county: "Fresno County",
    zipCodes: ["93657"],
    description: "We are proud to serve the Sanger community with expert plumbing installations, air purification setups, and immediate leak location.",
    highlights: ["Smart home thermostat setup", "Clean workmanship guaranteed", "Full-line plumbing fixes"]
  },
  {
    slug: "dinuba",
    name: "Dinuba",
    county: "Tulare County",
    zipCodes: ["93618"],
    description: "Providing Dinuba residents with same-day plumbing repairs, water heater tank flushes, and central AC installations.",
    highlights: ["Financing options available", "Carbon monoxide checks", "24/7 call centers"]
  }
];
