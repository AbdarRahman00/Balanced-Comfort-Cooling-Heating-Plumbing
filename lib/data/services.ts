export interface FAQ {
  question: string;
  answer: string;
}

export interface Service {
  slug: string;
  title: string;
  category: "hvac" | "plumbing" | "specialized";
  shortDescription: string;
  description: string;
  seoTitle: string;
  seoDesc: string;
  iconName: string;
  problems: string[];
  benefits: string[];
  process: string[];
  faqs: FAQ[];
}

export const servicesData: Record<string, Service> = {
  // ==================== HVAC SERVICES ====================
  "ac-repair": {
    slug: "ac-repair",
    title: "AC Repair",
    category: "hvac",
    shortDescription: "Fast, reliable air conditioning repair services to restore your home's cool comfort.",
    description: "When the Central Valley heat rises, a broken air conditioner is more than an inconvenience—it's an emergency. At Balanced Comfort, our NATE-certified technicians diagnose and repair all brands of air conditioning systems. We arrive in fully-stocked vehicles to ensure most repairs are completed on the first visit, restoring your home to a comfortable, balanced climate in no time.",
    seoTitle: "Air Conditioning Repair Visalia, CA | 24/7 AC Repair Services",
    seoDesc: "Fast & professional air conditioning repair in Visalia, CA & Central Valley. 4.9-Star rated, NATE-certified technicians. Call (559) 314-2471 for same-day repair.",
    iconName: "Snowflake",
    problems: [
      "AC blowing warm air or not cooling sufficiently",
      "Strange noises (squealing, grinding, or banging) from the unit",
      "Frequent cycling or running continuously without cooling",
      "Water pooling around the indoor air handler",
      "Unusually high electric bills during summer months"
    ],
    benefits: [
      "Same-day emergency response in Visalia & surrounding areas",
      "NATE-certified, background-checked, & highly trained technicians",
      "Upfront, honest pricing with absolutely no hidden fees",
      "100% satisfaction guarantee on all AC repairs",
      "Fully stocked diagnostic service vehicles"
    ],
    process: [
      "Schedule your appointment online or call us directly.",
      "Comprehensive system inspection & precise diagnostic testing.",
      "Detailed repair recommendations with transparent upfront quotes.",
      "Professional, efficient repair using high-quality replacement parts.",
      "System verification and post-repair quality assurance check."
    ],
    faqs: [
      {
        question: "How long does a standard AC repair take?",
        answer: "Most minor to moderate AC repairs can be diagnosed and fixed within 1 to 2 hours of our technician's arrival, as our trucks are fully stocked with common parts like capacitors, contactors, and fan motors."
      },
      {
        question: "Should I repair or replace my air conditioner?",
        answer: "If your AC is over 10-15 years old, needs frequent repairs, or the repair cost is more than half the value of a new system, replacement is generally the more cost-effective long-term option."
      }
    ]
  },
  "ac-installation": {
    slug: "ac-installation",
    title: "AC Installation",
    category: "hvac",
    shortDescription: "Premium high-efficiency cooling installations tailored for your home and budget.",
    description: "Installing a new cooling system is a major investment. We walk you through every step, performing custom load calculations to size your new system accurately. Balanced Comfort installs premium, high-efficiency cooling brands that reduce monthly utility bills while delivering perfect temperature control for years to come.",
    seoTitle: "Premium AC Installation Visalia, CA | High-Efficiency Cool Systems",
    seoDesc: "Professional AC installation services in Visalia and Central Valley. Load calculations, energy-efficient units, financing options. Call (559) 314-2471.",
    iconName: "Wind",
    problems: [
      "Inconsistent cooling between different rooms",
      "Existing system cannot keep up with high summer heat",
      "High utility bills caused by an inefficient outdated system",
      "System uses phased-out R-22 refrigerant, making repairs expensive"
    ],
    benefits: [
      "Expert system sizing tailored to Visalia's climate profile",
      "Substantial energy savings with modern high-SEER2 equipment",
      "Industry-leading manufacturer warranties and labor guarantees",
      "Flexible financing options with 0% APR programs available"
    ],
    process: [
      "In-home consultation and professional cooling load calculation.",
      "Custom system recommendation matching your home and budget.",
      "Precision installation by certified technicians.",
      "Complete system testing, air balancing, and thermostat training."
    ],
    faqs: [
      {
        question: "What is SEER2 and why does it matter?",
        answer: "SEER2 stands for Seasonal Energy Efficiency Ratio 2. It measures cooling efficiency. Higher SEER2 ratings indicate more efficient systems that cost less to operate."
      },
      {
        question: "Can I get financing for a new air conditioning installation?",
        answer: "Yes, we offer multiple flexible financing solutions, including 0% APR programs for qualified buyers, to make your installation affordable."
      }
    ]
  },
  "ac-replacement": {
    slug: "ac-replacement",
    title: "AC Replacement",
    category: "hvac",
    shortDescription: "Seamless replacement of outdated air conditioning systems with advanced comfort systems.",
    description: "When it's time to replace your old, inefficient air conditioner, Balanced Comfort ensures a seamless transition. We remove your outdated equipment and integrate state-of-the-art cooling systems that boast excellent reliability, quiet operation, and enhanced energy savings.",
    seoTitle: "Energy-Efficient AC Replacement Visalia | Upgrade Your Cooling System",
    seoDesc: "Seamless air conditioner replacement in Visalia, CA. Trade-in your old system for a high-efficiency model. Call (559) 314-2471 for a free estimate.",
    iconName: "RefreshCw",
    problems: [
      "AC is older than 12-15 years and frequently breaks down",
      "Extremely loud operations or structural rattling noises",
      "Rising cost of electricity making old system operation expensive",
      "Repeated compressor or coil failures"
    ],
    benefits: [
      "Free in-home replacement consultations",
      "Eco-friendly system disposal of old units",
      "Instant improvement in indoor air filtration and comfort",
      "Professional system matching for multi-zone homes"
    ],
    process: [
      "Free detailed property assessment and cooling load analysis.",
      "Selection of the ideal replacement system.",
      "Clean, efficient removal of old equipment.",
      "Installation and rigorous multi-point verification testing."
    ],
    faqs: [
      {
        question: "How long does a replacement project typically take?",
        answer: "Most residential AC replacements are completed within a single day, minimizing disruption to your household routine."
      }
    ]
  },
  "ac-maintenance": {
    slug: "ac-maintenance",
    title: "AC Maintenance",
    category: "hvac",
    shortDescription: "Comprehensive tune-ups to extend your air conditioner's lifespan and boost efficiency.",
    description: "Preventative AC maintenance is key to avoiding costly summer breakdowns. Our multi-point cooling tune-up cleans internal components, tightens connections, checks refrigerant levels, and ensures your system operates at peak capacity, saving you money on monthly utility bills.",
    seoTitle: "AC Tune-Up & Maintenance Visalia, CA | Annual Cooling Care",
    seoDesc: "Keep your air conditioner running smoothly with professional AC maintenance in Visalia. Prevent breakdowns, save on bills. Book a tune-up today.",
    iconName: "Settings",
    problems: [
      "System blowing dust or stale air when turned on",
      "Decreased airflow strength from vents",
      "Minor electrical issues that could lead to complete system failures",
      "Neglected system maintenance voiding manufacturer warranties"
    ],
    benefits: [
      "Drastically reduced likelihood of mid-summer system breakdowns",
      "Lower monthly cooling bills through optimized efficiency",
      "Extended overall operational lifespan of the compressor",
      "Ensured compliance with original manufacturer warranty requirements"
    ],
    process: [
      "Complete cleaning of condenser coils and blower assemblies.",
      "Refrigerant charge level checks and electrical connection testing.",
      "Airflow analysis and filter replacement.",
      "Lubrication of moving parts and calibration of the thermostat."
    ],
    faqs: [
      {
        question: "How often should my air conditioner receive maintenance?",
        answer: "We recommend scheduling a professional AC tune-up once a year, ideally in the spring before the intense summer heat begins."
      }
    ]
  },
  "heating-repair": {
    slug: "heating-repair",
    title: "Heating Repair",
    category: "hvac",
    shortDescription: "Rapid heating repair services to keep your family warm during chilly winter nights.",
    description: "When winter temperatures drop in the Central Valley, a functioning heater is essential. Balanced Comfort provides fast, high-quality heating repairs for furnaces, heat pumps, and ductless systems. Our experienced technicians diagnose issues quickly and provide lasting solutions.",
    seoTitle: "Heating & Furnace Repair Visalia, CA | 24/7 Emergency Warmth",
    seoDesc: "Fast heating and furnace repair in Visalia, CA. Trust our certified HVAC techs to restore your home's warmth quickly. Call (559) 314-2471.",
    iconName: "Flame",
    problems: [
      "Heater blowing cold air or not turning on at all",
      "Unusual sulfur, burning, or musty smells from vents",
      "Frequent cycles or constant unit clicks without starting",
      "Yellow or flickering pilot light instead of a clean blue flame"
    ],
    benefits: [
      "Prompt response to emergency heating calls",
      "Thorough carbon monoxide safety checks on every visit",
      "Transparent diagnostics and flat-rate repair pricing",
      "Experienced with all makes, models, and fuel sources"
    ],
    process: [
      "Rigorous electrical, gas line, and heat exchanger diagnostics.",
      "Safety inspection to verify no carbon monoxide leaks exist.",
      "Clear explanation of the problem with visual proof and repair estimate.",
      "Quality repair backed by parts and labor warranties."
    ],
    faqs: [
      {
        question: "What should I do if my furnace is blowing cold air?",
        answer: "First, verify that your thermostat is set to 'Heat' and 'Auto' rather than 'On'. If the setting is correct, check your air filter. A severely clogged filter can overheat the system and cause it to blow cold air as a safety measure. If these check out, call us for professional diagnostics."
      }
    ]
  },
  "furnace-installation": {
    slug: "furnace-installation",
    title: "Furnace Installation",
    category: "hvac",
    shortDescription: "High-performance gas and electric furnace installations for ultimate winter comfort.",
    description: "Upgrade your home heating with a modern, high-efficiency gas or electric furnace. We perform precise sizing analysis to ensure your new furnace heats your home evenly, keeping utility costs low and comfort levels exceptionally high.",
    seoTitle: "High-Efficiency Furnace Installation Visalia, CA | Warm Solutions",
    seoDesc: "Professional furnace installation services in Visalia. High AFUE gas furnaces, electric options, professional sizing. Free installation estimates.",
    iconName: "ThermometerSnowflake",
    problems: [
      "Cold spots in rooms furthest from the heating unit",
      "Heater is over 15 years old and constantly requires repair",
      "Unreasonably high gas or electricity heating bills",
      "Cracked heat exchanger presenting a serious safety hazard"
    ],
    benefits: [
      "Excellent heating efficiency with high AFUE furnaces",
      "Quiet, whisper-soft blower operation",
      "Safe, code-compliant gas and electrical connections",
      "Substantial long-term savings on winter utility bills"
    ],
    process: [
      "Home heating load and vent duct sizing assessment.",
      "Selecting the perfect furnace with optimal AFUE ratings.",
      "Meticulous, professional removal and new system installation.",
      "Rigorous combustion testing, safety check, and thermostat calibration."
    ],
    faqs: [
      {
        question: "What does AFUE stand for?",
        answer: "AFUE stands for Annual Fuel Utilization Efficiency. A furnace with a 96% AFUE converts 96% of the fuel it uses directly into heat for your home, wasting only 4%."
      }
    ]
  },
  "furnace-repair": {
    slug: "furnace-repair",
    title: "Furnace Repair",
    category: "hvac",
    shortDescription: "Expert diagnosis and repair for all makes and models of residential furnaces.",
    description: "If your furnace is making strange noises, cycling frequently, or failing to heat your home, the specialists at Balanced Comfort are here to help. We repair ignition systems, heat exchangers, blowers, and controls to ensure safe and efficient operation.",
    seoTitle: "Furnace Repair Services Visalia | Safe & Certified Technicians",
    seoDesc: "Get professional furnace repair in Visalia, CA. Safe diagnostics, gas valve repairs, ignition fixes. 4.9-Star rated service. Call (559) 314-2471.",
    iconName: "Wrench",
    problems: [
      "Furnace ignition or pilot control failures",
      "Dirty or failing flame sensor causing the system to shut off",
      "Screeching or rattling blower motor bearings",
      "Thermostat communication faults"
    ],
    benefits: [
      "NATE-certified combustion safety experts",
      "Extensive inventory of OEM replacement parts on hand",
      "Detailed safety inspections included with every repair",
      "Fair, straightforward pricing structures"
    ],
    process: [
      "Complete electrical and burner diagnostic testing.",
      "Inspection of the combustion chamber and exhaust venting.",
      "Precision parts replacement and ignition system calibration.",
      "Final safety run to verify no gas or carbon monoxide leaks exist."
    ],
    faqs: [
      {
        question: "Why does my furnace keep turning on and off quickly?",
        answer: "This is called 'short-cycling' and is often caused by a dirty air filter, a faulty thermostat, or a failing flame sensor. It should be addressed immediately to prevent damage to the heat exchanger."
      }
    ]
  },
  "heat-pump-services": {
    slug: "heat-pump-services",
    title: "Heat Pump Services",
    category: "hvac",
    shortDescription: "Energy-efficient, all-in-one heating and cooling solutions for your home.",
    description: "Heat pumps offer a highly efficient alternative to traditional furnaces and ACs by transferring heat instead of creating it. Balanced Comfort provides complete heat pump repair, installation, and maintenance services, helping you enjoy year-round comfort with a single, eco-friendly system.",
    seoTitle: "Heat Pump Repair & Installation Visalia, CA | Year-Round Efficiency",
    seoDesc: "Save energy with modern heat pump services in Visalia. We install, repair, and tune-up all-in-one heating and cooling systems. Get a quote today.",
    iconName: "TrendingUp",
    problems: [
      "Heat pump is stuck in 'Cool' or 'Heat' mode due to reversing valve failure",
      "Ice buildup on the outdoor coils during winter operation",
      "Excessive noise during defrost cycles",
      "Auxiliary heat strip constantly running, driving up electric bills"
    ],
    benefits: [
      "All-in-one cooling and heating from a single efficient system",
      "Lower carbon footprint and reduced electricity usage",
      "Extremely quiet, consistent indoor temperature controls",
      "Eligibility for substantial eco-friendly tax credits & rebates"
    ],
    process: [
      "Determine if a heat pump is ideal for your home's ductwork.",
      "High-efficiency heat pump installation and electrical tuning.",
      "Calibration of dual-fuel or backup heating systems.",
      "Owner walkthrough of heat-pump-specific operational modes."
    ],
    faqs: [
      {
        question: "How does a heat pump work in winter?",
        answer: "Even in cold weather, heat pumps extract heat energy from the outdoor air and transfer it indoors to warm your home, utilizing highly efficient compressor cycles."
      }
    ]
  },
  "hvac-maintenance": {
    slug: "hvac-maintenance",
    title: "HVAC Maintenance",
    category: "hvac",
    shortDescription: "Complete commercial and residential seasonal checkups for your HVAC systems.",
    description: "Protect your comfort year-round with our comprehensive HVAC maintenance program. We inspect both your heating and cooling systems, perform deep cleanings, test electrical components, and calibrate safety controls to ensure absolute reliability, efficiency, and safety.",
    seoTitle: "HVAC Preventive Maintenance Visalia, CA | Annual Comfort Plans",
    seoDesc: "Seasonal HVAC maintenance in Visalia. Join our comfort membership for discounts, priority scheduling, and annual tune-ups. Call (559) 314-2471.",
    iconName: "ShieldCheck",
    problems: [
      "Neglected system maintenance resulting in sudden, expensive breakdowns",
      "Gradual increase in heating and cooling energy usage",
      "Poor indoor air quality due to dirty coils and blowers",
      "Uneven heating or cooling throughout the house"
    ],
    benefits: [
      "Double seasonal checkups (Spring AC / Fall Heating)",
      "Priority scheduling and exclusive repair discounts for members",
      "Ensures optimal system performance and high energy efficiency",
      "Reduces emergency diagnostic fees to zero for plan holders"
    ],
    process: [
      "Thorough multi-point testing of all electrical components.",
      "Inspection and cleaning of condenser, evaporator, and furnace burners.",
      "Lubrication of all moving mechanical parts.",
      "Diagnostic report detailing system health metrics."
    ],
    faqs: [
      {
        question: "What is included in an HVAC maintenance visit?",
        answer: "We perform a comprehensive 20+ point check including checking refrigerant charge, cleaning coils, testing safety limit controls, inspecting heat exchangers, checking electrical connections, replacing filters, and verifying thermostat calibration."
      }
    ]
  },
  "indoor-air-quality": {
    slug: "indoor-air-quality",
    title: "Indoor Air Quality",
    category: "hvac",
    shortDescription: "Advanced air purification, filtration, and humidity control systems for clean indoor air.",
    description: "The air inside your home can be up to five times more polluted than outdoor air. Balanced Comfort installs whole-house air purifiers, UV germicidal lights, media filters, and ventilation systems to eradicate allergens, mold, viruses, and odors, letting you and your family breathe easy.",
    seoTitle: "Indoor Air Quality & Purification Visalia | Breathe Clean Air",
    seoDesc: "Enhance your home's air quality. We install whole-house air purifiers, HEPA filtration, and UV lights in Visalia, CA. Protect your family's health.",
    iconName: "Activity",
    problems: [
      "Excessive dust buildup on furniture and surfaces",
      "Frequent allergy flare-ups, asthma, or dry throat symptoms",
      "Lingering odors from cooking, pets, or moisture issues",
      "Stuffy, stagnant air or visible mold growth near registers"
    ],
    benefits: [
      "Eradicates up to 99.9% of airborne viruses, mold spores, and bacteria",
      "Substantially reduces dust, pet dander, and pollen triggers",
      "Neutralizes household chemical vapors (VOCs) and smoke odors",
      "Improves respiratory health and sleep quality for your family"
    ],
    process: [
      "Comprehensive indoor air quality assessment.",
      "Custom recommendations for filtration or UV disinfection systems.",
      "Integration of air purifiers directly into your existing HVAC ductwork.",
      "Verification of airflow volume and testing of air particle reductions."
    ],
    faqs: [
      {
        question: "What is a whole-home UV air purifier?",
        answer: "It is a device installed inside your HVAC ductwork that uses germicidal ultraviolet light to destroy the DNA of airborne biological contaminants like mold, bacteria, and viruses as they pass through your system."
      }
    ]
  },
  "duct-cleaning": {
    slug: "duct-cleaning",
    title: "Duct Cleaning",
    category: "hvac",
    shortDescription: "Deep clean ductwork sanitization to eliminate dust, pet hair, and airborne debris.",
    description: "Over time, dust, allergens, pet dander, and mold spores accumulate inside your heating and cooling ducts. Our high-power negative-pressure vacuum system sweeps your ducts clean, eliminating buildup, restoring airflow efficiency, and fresh, clean indoor air.",
    seoTitle: "Professional Air Duct Cleaning Visalia, CA | Clean Vent Systems",
    seoDesc: "Professional air duct cleaning in Visalia. Remove dust, allergens, and pet dander from your vents. Boost HVAC efficiency. Free estimate.",
    iconName: "Wind",
    problems: [
      "Dust immediately settling on surfaces after cleaning",
      "Musty or dirty smell coming from vents when the system runs",
      "Visible dust clumps or dark particles resting inside vent registers",
      "Recent home remodeling projects depositing heavy drywall dust in vents"
    ],
    benefits: [
      "Significantly reduces household dust and airborne irritants",
      "Increases heating and cooling airflow efficiency",
      "Eliminates stale, musty odors originating from the ductwork",
      "Prevents dust from settling inside your sensitive HVAC equipment"
    ],
    process: [
      "Complete duct system inspection with specialized cameras.",
      "Connection of negative pressure vacuum system to isolate duct sections.",
      "Agitation of internal duct walls using rotary brushes and air whips.",
      "Complete sanitization of duct pathways and register covers."
    ],
    faqs: [
      {
        question: "How often should air ducts be cleaned?",
        answer: "We generally recommend having your residential air ducts professionally cleaned every 3 to 5 years, or more frequently if you have pets, allergies, or have recently completed major home renovations."
      }
    ]
  },
  "thermostat-installation": {
    slug: "thermostat-installation",
    title: "Thermostat Installation",
    category: "hvac",
    shortDescription: "Smart thermostat integrations (Nest, Ecobee) for precise, energy-saving control.",
    description: "A modern smart thermostat gives you total control over your home's climate and energy usage from anywhere in the world. Balanced Comfort installs and configures advanced smart thermostats, setting up custom schedules, remote sensor placements, and smartphone integrations.",
    seoTitle: "Smart Thermostat Installation Visalia | Nest & Ecobee Experts",
    seoDesc: "Upgrade to an energy-saving smart thermostat in Visalia. Professional installation of Nest, Ecobee, and smart controllers. Call (559) 314-2471.",
    iconName: "Cpu",
    problems: [
      "Inaccurate temperature readings on older analog thermostats",
      "High cooling/heating bills caused by leaving systems running when away",
      "Difficulty programming complex manual thermostat schedules",
      "Lack of remote heating and cooling control capabilities"
    ],
    benefits: [
      "Saves up to 10-15% annually on heating and cooling utility costs",
      "Seamless control via smartphone apps or smart home systems",
      "Auto-adjusts based on your location and occupancy patterns",
      "Real-time system filter change and maintenance alerts"
    ],
    process: [
      "Select the ideal smart thermostat model for your system.",
      "Professional mounting, wiring, and C-wire verification.",
      "Wi-Fi connection and smartphone app setup assistance.",
      "Custom scheduling configuration and system testing."
    ],
    faqs: [
      {
        question: "Do smart thermostats require a 'C-wire'?",
        answer: "Most modern smart thermostats require a common wire (C-wire) to provide continuous power. If your existing setup lacks one, our technicians can install an adapter or run a new wire safely."
      }
    ]
  },
  "emergency-hvac-service": {
    slug: "emergency-hvac-service",
    title: "Emergency HVAC Service",
    category: "hvac",
    shortDescription: "24/7 rapid-response heating and cooling repairs when you need them most.",
    description: "HVAC failures don't stick to business hours. Our emergency response team is standing by 24/7/365 to handle absolute cooling and heating crises, keeping your family safe and comfortable during extreme Valley weather.",
    seoTitle: "24/7 Emergency HVAC Repair Visalia, CA | Same-Day AC & Heat Fix",
    seoDesc: "Stuck in the heat? We offer fast 24/7 emergency HVAC repair in Visalia and Central Valley. Immediate dispatch, honest pricing. Call (559) 314-2471 now.",
    iconName: "AlertTriangle",
    problems: [
      "Complete cooling loss during 100°F+ Visalia summer heat waves",
      "Furnace failure on freezing winter nights, threatening pipes and health",
      "Unexplained smoking, burning smells, or sparks from HVAC units",
      "Sudden thermostat failures rendering HVAC systems unresponsive"
    ],
    benefits: [
      "Live operators standing by 24 hours a day, 7 days a week",
      "Rapid technician dispatch to Visalia & neighboring Central Valley cities",
      "Fully loaded emergency service vehicles carrying major parts",
      "Honest, upfront pricing without predatory emergency surcharges"
    ],
    process: [
      "Immediate emergency phone intake and priority technician dispatch.",
      "Rapid safety shutoff and complete visual diagnostics on-site.",
      "Upfront quote provided immediately before work begins.",
      "Fast, high-quality emergency repair and system safety run."
    ],
    faqs: [
      {
        question: "What is considered an HVAC emergency?",
        answer: "Any complete loss of heating during winter or cooling during summer, especially when elderly residents, children, or medical conditions are involved, is considered a top-priority HVAC emergency."
      }
    ]
  },

  // ==================== PLUMBING SERVICES ====================
  "plumbing-repair": {
    slug: "plumbing-repair",
    title: "Plumbing Repair",
    category: "plumbing",
    shortDescription: "General plumbing repair services from dripping faucets to complete system fixes.",
    description: "Even a small leak can lead to extensive water damage and high utility bills over time. Balanced Comfort handles all residential plumbing issues, big and small. From noisy pipes to broken valves, our experienced plumbers provide fast, reliable repairs that protect your home's integrity.",
    seoTitle: "Plumbing Repair Services Visalia, CA | Expert Residential Plumbers",
    seoDesc: "Need a plumber? Balanced Comfort provides fast, high-quality plumbing repair in Visalia. Faucets, toilets, valves, and pipes. Call (559) 314-2471.",
    iconName: "Wrench",
    problems: [
      "Dripping faucets and running toilets wasting water",
      "Low water pressure throughout the home",
      "Noisy pipes (banging or whistling sounds)",
      "Leaking pipe joints under sinks or behind walls"
    ],
    benefits: [
      "Highly skilled, licensed, and background-checked plumbers",
      "Fast diagnostics and long-lasting repair solutions",
      "Clean workmanship—we protect your floors and clean up fully",
      "Upfront pricing with standard warranties on parts and labor"
    ],
    process: [
      "Comprehensive system inspection to find the leak or fault source.",
      "Clear explanation of options and transparent pricing.",
      "Precision plumbing repair using superior materials.",
      "Pressure testing and cleanliness restoration of the work area."
    ],
    faqs: [
      {
        question: "Why is my water bill suddenly so high?",
        answer: "A sudden spike in your water bill is often caused by a hidden leak, such as a running toilet, a leaking faucet, or a silent slab leak under your home's foundation."
      }
    ]
  },
  "drain-cleaning": {
    slug: "drain-cleaning",
    title: "Drain Cleaning",
    category: "plumbing",
    shortDescription: "High-power hydro-jetting and cabling to clear stubborn drain and sewer blockages.",
    description: "Clogged drains are frustrating and unsanitary. Balanced Comfort uses state-of-the-art diagnostic cameras, professional drain snakes, and high-pressure hydro-jetting to completely clear grease, soap scum, hair, and root intrusions, restoring rapid, worry-free drainage.",
    seoTitle: "Drain Cleaning & Hydro-Jetting Visalia, CA | Clear Clogged Pipes",
    seoDesc: "Fast drain cleaning services in Visalia. Clogged sink, tub, or sewer line? We clear stubborn blockages using professional cabling & hydro-jetting.",
    iconName: "Droplet",
    problems: [
      "Water pooling in showers or taking forever to drain from sinks",
      "Gurgling sounds coming from toilet bowls or drains",
      "Foul sewage odors rising from drains",
      "Multiple drains backing up simultaneously (main line clog)"
    ],
    benefits: [
      "Video camera inspections to pinpoint root issues safely",
      "Hydro-jetting restores pipes to near-new internal cleanliness",
      "Safe, chemical-free drain clearing methods",
      "Emergency drain clearing services available 24/7"
    ],
    process: [
      "Insert a micro-video camera to locate and diagnose the clog.",
      "Select the ideal tool: drain snake, auger, or hydro-jetter.",
      "Completely sweep the piping clear of roots and grease.",
      "Flow-test the system and perform a final camera verification."
    ],
    faqs: [
      {
        question: "Is hydro-jetting safe for older pipes?",
        answer: "Hydro-jetting is extremely safe and effective for standard, structurally sound pipes. For older, fragile pipes, we perform a video camera inspection first to verify pipe integrity."
      }
    ]
  },
  "water-heater-repair": {
    slug: "water-heater-repair",
    title: "Water Heater Repair",
    category: "plumbing",
    shortDescription: "Expert repair of gas, electric, and hybrid water heaters to restore hot water fast.",
    description: "Waking up to an ice-cold shower is a terrible surprise. Our plumbing team repairs all makes and models of water heaters. We diagnose failing heating elements, broken gas valves, bad thermocouples, and tank issues to restore hot water quickly and safely.",
    seoTitle: "Water Heater Repair Visalia, CA | Fast Hot Water Solutions",
    seoDesc: "No hot water? We offer same-day water heater repair in Visalia, CA. Certified plumbers repair gas & electric systems. Call (559) 314-2471.",
    iconName: "Thermometer",
    problems: [
      "No hot water or water only lukewarm",
      "Water heater making strange popping or rumbling noises",
      "Rusty, discolored, or smelly hot water",
      "Water pooling around the base of the water heater tank"
    ],
    benefits: [
      "Same-day diagnostic visits and prompt repair dispatch",
      "Expert knowledge of gas burners and electric heating elements",
      "Full safety checks on pressure relief valves and vent exhausts",
      "Honest assessments—we only recommend replacement when necessary"
    ],
    process: [
      "Inspect electrical connections, gas valves, and tank integrity.",
      "Identify sediment buildup or electrical/burner component faults.",
      "Replace faulty components (thermocouples, heating elements, thermostats).",
      "Flush the tank if needed and verify safe hot water temperatures."
    ],
    faqs: [
      {
        question: "Why is my water heater making popping sounds?",
        answer: "This is usually caused by sediment buildup at the bottom of the tank. The sediment traps water underneath, which boils and pops. Flushing the tank regularly can prevent this."
      }
    ]
  },
  "water-heater-installation": {
    slug: "water-heater-installation",
    title: "Water Heater Installation",
    category: "plumbing",
    shortDescription: "Professional installation of energy-efficient gas and electric water heaters.",
    description: "When your water heater reaches the end of its lifespan, Balanced Comfort offers seamless replacement. We help you choose the ideal size and fuel type, installing high-quality, energy-efficient units that meet all modern building codes and safety regulations.",
    seoTitle: "Water Heater Installation Visalia, CA | Upgrade to Hot Comfort",
    seoDesc: "Professional water heater installation in Visalia. High-efficiency tanks, gas/electric models, expert plumbing. Free installation quotes.",
    iconName: "TrendingUp",
    problems: [
      "Water heater tank is leaking (indicates irreversible internal corrosion)",
      "Unit is older than 8 to 12 years and constantly breaking down",
      "Running out of hot water halfway through a shower or dish cycle",
      "Outdated unit using excessive energy, raising utility bills"
    ],
    benefits: [
      "Selection of reliable, long-lasting high-efficiency brands",
      "Sized perfectly to match your household's peak hot water demand",
      "Code-compliant gas connections, safety straps, and thermal expansion tanks",
      "Safe, eco-friendly disposal of your old water heater unit"
    ],
    process: [
      "Determine ideal tank capacity based on family size and usage.",
      "Deliver new system and carefully remove old, corroded tank.",
      "Install new unit with brand-new flex lines, valves, and safety straps.",
      "Fill, pressurize, and perform thorough leak and temperature safety testing."
    ],
    faqs: [
      {
        question: "How long do standard tank water heaters last?",
        answer: "Most traditional tank water heaters last between 8 and 12 years. Regular maintenance like flushing the tank and replacing the anode rod can extend this lifespan."
      }
    ]
  },
  "tankless-water-heater": {
    slug: "tankless-water-heater",
    title: "Tankless Water Heater",
    category: "plumbing",
    shortDescription: "Endless hot water and massive energy savings with premium tankless systems.",
    description: "Enjoy endless hot water on demand while slashing your energy bills. Tankless water heaters only heat water when you turn on a faucet, eliminating standby heat loss. Balanced Comfort specializes in tankless installation, maintenance, and repair, ensuring you never run out of hot water again.",
    seoTitle: "Tankless Water Heater Installation Visalia | Endless Hot Water",
    seoDesc: "Upgrade to a high-efficiency tankless water heater in Visalia. Endless hot water, lower utility bills. Free installation consultations.",
    iconName: "Zap",
    problems: [
      "Constantly running out of hot water in multi-shower households",
      "Massive utility bills from heating a huge tank 24/7",
      "Bulky water heater tank occupying valuable closet or garage space",
      "Water tank failure causing massive indoor flooding risk"
    ],
    benefits: [
      "Continuous, endless hot water flow on demand",
      "Cuts hot water energy consumption by up to 30-50%",
      "Lasts up to 20 years—nearly double a traditional tank unit",
      "Compact wall-mounted design frees up premium storage space"
    ],
    process: [
      "Calculate peak hot water demand to size the tankless heating capacity.",
      "Verify and upgrade gas supply line and electrical circuits as needed.",
      "Install modern tankless unit with proper concentric venting.",
      "Perform water hardness check and explain routine flushing requirements."
    ],
    faqs: [
      {
        question: "Can a tankless water heater run out of hot water?",
        answer: "No. Unlike a traditional tank system, tankless systems heat water continuously as it flows through the heat exchanger, providing an endless supply of hot water."
      }
    ]
  },
  "leak-detection": {
    slug: "leak-detection",
    title: "Leak Detection",
    category: "plumbing",
    shortDescription: "Non-invasive electronic leak detection to locate hidden pipe leaks instantly.",
    description: "Hidden water leaks behind walls, under floors, or beneath your concrete slab foundation can cause thousands of dollars in structural damage. Balanced Comfort uses non-invasive acoustic sensors, thermal imaging, and electronic line locators to find leaks precisely without tearing your home apart.",
    seoTitle: "Acoustic Leak Detection Visalia, CA | Hidden Leak Locating",
    seoDesc: "Suspect a hidden water leak? We offer non-invasive electronic leak detection in Visalia & Central Valley. Protect your foundation. Call (559) 314-2471.",
    iconName: "Search",
    problems: [
      "Unexplained warm spots on concrete floors (indicates hot water slab leak)",
      "Musty odors, damp drywall, or buckling baseboards",
      "Water meter indicator wheel turning even when all faucets are shut off",
      "Low water pressure throughout the entire house"
    ],
    benefits: [
      "Pinpoint accuracy prevents unnecessary drywall or concrete destruction",
      "Acoustic and thermal technology protects your home's structure",
      "Prevents extensive mold growth and structural wood rot",
      "Provides clear diagnostic reports for insurance claims"
    ],
    process: [
      "Isolate the plumbing system to measure pressure drop.",
      "Deploy electronic acoustic pipe listening devices.",
      "Scan flooring and walls with high-resolution thermal imaging.",
      "Mark the precise leak location and provide targeted repair options."
    ],
    faqs: [
      {
        question: "What are the signs of a slab leak?",
        answer: "Common signs include a hot spot on the floor, low water pressure, a constantly running water meter, damp carpets, and the sound of running water behind walls or under floors."
      }
    ]
  },
  "sewer-line-repair": {
    slug: "sewer-line-repair",
    title: "Sewer Line Repair",
    category: "plumbing",
    shortDescription: "Trenchless and traditional sewer line repair to restore main drain flows.",
    description: "A broken sewer line is a serious health hazard and property threat. Balanced Comfort offers advanced sewer line inspection and repair. Whenever possible, we use trenchless 'pipe-lining' methods to fix broken or root-invaded pipes without tearing up your lawn, driveway, or landscaping.",
    seoTitle: "Sewer Line Repair & Replacement Visalia | Trenchless Experts",
    seoDesc: "Professional sewer line repair in Visalia, CA. Tree root intrusions, collapsed pipes, trenchless sewer lining. Schedule a camera inspection today.",
    iconName: "Activity",
    problems: [
      "Sewage backing up into tubs, showers, or floor drains",
      "Soggy, unusually green patches of grass in the yard",
      "Slow drains throughout the house accompanied by gurgling sounds",
      "Sewer gas odors permeating the home or backyard area"
    ],
    benefits: [
      "State-of-the-art sewer video camera inspections",
      "Trenchless options protect landscaping, driveways, and trees",
      "Restores robust drainage capacity and flow",
      "Durable, long-lasting piping materials backed by lifetime warranties"
    ],
    process: [
      "Perform high-definition video inspection of the entire sewer line.",
      "Diagnose collapsed pipe, root intrusion, or belly in the line.",
      "Provide trenchless lining, pipe bursting, or excavation options.",
      "Restore line, backfill cleanly, and verify flows with a final camera run."
    ],
    faqs: [
      {
        question: "What is trenchless sewer repair?",
        answer: "Trenchless repair uses advanced techniques like pipe lining (inserting an epoxy-coated sleeve to create a new pipe inside the old one) or pipe bursting to replace lines without digging a continuous trench."
      }
    ]
  },
  "repiping": {
    slug: "repiping",
    title: "Repiping",
    category: "plumbing",
    shortDescription: "Complete whole-house PEX repiping to replace corroded, leaking pipes.",
    description: "If your older home has galvanized steel or failing polybutylene pipes, you are sitting on a plumbing time bomb. Balanced Comfort provides complete, professional PEX repiping. We replace old, corroded pipes with durable PEX systems that improve water pressure, water purity, and completely eliminate future leak risks.",
    seoTitle: "Whole-House Repiping Visalia, CA | Modern PEX Pipe Upgrades",
    seoDesc: "Eliminate rusty water and low pressure. We offer complete whole-house PEX repiping services in Visalia. Fast, clean installations. Call for a quote.",
    iconName: "Grid",
    problems: [
      "Red, rusty, or metallic-tasting drinking water",
      "Frequent pinhole leaks behind drywall, damaging your home",
      "Severe drop in water pressure when using multiple fixtures",
      "Corroded galvanized steel pipes clogging internally"
    ],
    benefits: [
      "PEX pipes are highly flexible, corrosion-resistant, and quiet",
      "Permanently eliminates hidden leak threats and water damage",
      "Drastic improvement in drinking water quality and flow pressure",
      "Increases overall resale value and insurability of your home"
    ],
    process: [
      "Develop a detailed pipe routing plan to minimize drywall impact.",
      "Carefully thread flexible PEX tubing through walls.",
      "Make professional connections to all fixtures and water mains.",
      "Pressure-test the system, patch all drywall cleanly, and restore water."
    ],
    faqs: [
      {
        question: "Why is PEX preferred over copper for repiping?",
        answer: "PEX is highly flexible, requires fewer joint fittings (reducing leak points), is resistant to scale and chlorine, expands in freezing weather, and is significantly faster and more cost-effective to install than copper."
      }
    ]
  },
  "emergency-plumbing": {
    slug: "emergency-plumbing",
    title: "Emergency Plumbing",
    category: "plumbing",
    shortDescription: "24/7 rapid response for bursts, flooding, and severe drainage blockages.",
    description: "When a pipe bursts or sewage backs up, minutes count. Our rapid-response emergency plumbers are available 24/7/365 to stop the flooding, repair the damage, and restore safety to your home, preventing catastrophic structural water damage.",
    seoTitle: "24/7 Emergency Plumber Visalia, CA | Rapid Response Floods & Bursts",
    seoDesc: "Plumbing emergency? We offer fast 24/7 emergency plumbing services in Visalia and Central Valley. Stop leaks and floods. Call (559) 314-2471.",
    iconName: "AlertCircle",
    problems: [
      "Ruptured water lines flooding floors, ceilings, or cabinets",
      "Sewage backing up into home living areas or major drains",
      "Burst hot water heater tank dumping gallons of water",
      "Frozen or split outdoor plumbing lines flooding property"
    ],
    benefits: [
      "24/7 immediate dispatch with live phone answering",
      "Licensed plumbers equipped with water extraction tools",
      "Rapid shutoff and containment to prevent expensive structural rot",
      "Fair, honest pricing during stressful emergency events"
    ],
    process: [
      "Guide you over the phone to shut off your main water valve.",
      "Dispatch the nearest emergency plumber immediately.",
      "Locate the failure point, halt water flow, and secure the system.",
      "Execute high-quality repairs and verify safety of remaining lines."
    ],
    faqs: [
      {
        question: "What is the very first thing I should do in a water emergency?",
        answer: "You should immediately locate and turn off your home's main water shutoff valve, typically located near the street or where the water line enters your house, to stop flooding."
      }
    ]
  },
  "garbage-disposal-repair": {
    slug: "garbage-disposal-repair",
    title: "Garbage Disposal Repair",
    category: "plumbing",
    shortDescription: "Fast repair or replacement of jammed, leaking, or hummed garbage disposals.",
    description: "A broken garbage disposal can cause kitchen sink clogs and bad odors. Balanced Comfort restores sink convenience quickly. We clear disposal jams, repair electrical connections, reseal leaks, or install durable, high-torque replacement disposals.",
    seoTitle: "Garbage Disposal Repair & Install Visalia | Kitchen Sink Service",
    seoDesc: "Stuck or humming garbage disposal? We offer fast repair and replacement of kitchen sink garbage disposals in Visalia, CA. Call (559) 314-2471.",
    iconName: "RefreshCw",
    problems: [
      "Disposal humming but not spinning (indicates jammed blades)",
      "Water leaking under the sink from the disposal body or connections",
      "Disposal is completely silent when switched on (electrical or motor failure)",
      "Kitchen sink draining extremely slowly or backing up constantly"
    ],
    benefits: [
      "Jammed blades safely cleared using specialized tools",
      "Professional leak sealing and mounting flange repairs",
      "Installation of premium high-performance models",
      "Restores total kitchen sink convenience and drain speed"
    ],
    process: [
      "Disconnect power and perform safety checks.",
      "Locate and clear solid blockages or jammed flywheels.",
      "Test electrical circuits, reset button, and motor connections.",
      "Verify watertight seals and perform operational grind testing."
    ],
    faqs: [
      {
        question: "Why is my garbage disposal humming but not working?",
        answer: "This is usually caused by a foreign object (like a bone, fruit pit, or silverware) jamming the blades. The motor hums because it's getting power but cannot spin. Turn off the switch immediately to avoid burning out the motor."
      }
    ]
  },
  "fixture-installation": {
    slug: "fixture-installation",
    title: "Fixture Installation",
    category: "plumbing",
    shortDescription: "Premium installation of faucets, sinks, toilets, showers, and tubs.",
    description: "Give your kitchen or bathroom a stunning, modern upgrade. Balanced Comfort installs premium fixtures including touchless faucets, high-efficiency toilets, designer sinks, showerheads, and luxury tub systems, ensuring flawless water flow and leak-free styling.",
    seoTitle: "Premium Fixture Installation Visalia, CA | Kitchen & Bath Upgrades",
    seoDesc: "Professional installation of faucets, toilets, sinks, and showers in Visalia. Give your home a luxury upgrade. Free installation estimates.",
    iconName: "PlusCircle",
    problems: [
      "Outdated, stained, or heavily scaled faucets and showerheads",
      "Toilet frequently running or needing multiple flushes",
      "Inefficient fixtures wasting water, raising utility bills",
      "Incorrectly aligned DIY installations causing slow unseen leaks"
    ],
    benefits: [
      "Flawless installation of top designer brands",
      "Perfect alignment and water pressure calibration",
      "Installation of low-flow, water-saving toilets and faucets",
      "Completely eliminates fixture leak risks and mold threats"
    ],
    process: [
      "Help select the ideal fixture styling and compatibility.",
      "Carefully dismantle and remove existing old hardware.",
      "Install new fixture with high-quality gaskets, supply lines, and valves.",
      "Verify perfect hot/cold balance, seal joints, and test flow."
    ],
    faqs: [
      {
        question: "Should I buy my own fixtures or buy them through you?",
        answer: "You can purchase your own fixtures and have us install them, or you can buy premium, contractor-grade fixtures directly through us, which come backed by our robust labor and parts warranty."
      }
    ]
  },

  // ==================== SPECIALIZED SERVICES ====================
  "water-damage-restoration": {
    slug: "water-damage-restoration",
    title: "Water Damage Restoration",
    category: "specialized",
    shortDescription: "Complete water extraction, structural drying, and mold prevention services.",
    description: "When plumbing failures, severe weather, or bursts flood your home, rapid intervention is critical to prevent mold and structural collapse. Balanced Comfort provides emergency water damage restoration. We extract water, deploy industrial-grade dehumidifiers and air movers, and sanitize the area to return your home to a safe, bone-dry state.",
    seoTitle: "Emergency Water Damage Restoration Visalia | 24/7 Dry-Out",
    seoDesc: "Flooded home? We provide 24/7 emergency water damage restoration in Visalia, CA. Water extraction, dry-out, structural restoration. Call now.",
    iconName: "Shield",
    problems: [
      "Slab leaks, burst pipes, or flooding covering floors",
      "Standing water in crawl spaces, basements, or rooms",
      "Damp, sagging drywall threatening ceiling collapse",
      "Rapid onset of toxic mold spores within 24-48 hours"
    ],
    benefits: [
      "24/7 rapid response team with industrial extraction pumps",
      "High-capacity structural drying equipment (dehumidifiers/air movers)",
      "Moisture meter detection ensures no damp pockets remain hidden",
      "Coordination with all major insurance carriers for hassle-free claims"
    ],
    process: [
      "Immediate standing water extraction and safety sweep.",
      "Acoustic and thermal moisture profiling across walls and floors.",
      "Deployment of heavy-duty industrial dehumidifiers and air blowers.",
      "Eradication of bacteria and mold using eco-friendly antimicrobial sanitizers."
    ],
    faqs: [
      {
        question: "How long does the structural drying process take?",
        answer: "Most properties can be completely dried and sanitized within 3 to 5 days, depending on the severity of the water intrusion and the building materials involved."
      }
    ]
  },
  "reconstruction-services": {
    slug: "reconstruction-services",
    title: "Reconstruction Services",
    category: "specialized",
    shortDescription: "Professional rebuilding and structural repair following water or plumbing damage.",
    description: "Once your home is completely dried out following water damage, we don't just leave you with bare studs and missing flooring. Balanced Comfort provides complete, high-end reconstruction services. We rebuild framing, replace drywall, install premium flooring, paint, and restore your home's structural aesthetic to make it feel brand new.",
    seoTitle: "Home Reconstruction & Repair Visalia, CA | Rebuild Your Space",
    seoDesc: "Complete home rebuilding and reconstruction following water damage in Visalia. Drywall, flooring, painting, remodeling. General contractor services.",
    iconName: "Home",
    problems: [
      "Bare framing and exposed subfloors following water mitigation",
      "Ruined cabinetry, baseboards, and interior wall plastering",
      "Buckled wood floorings, ruined carpets, and stained ceilings",
      "Structural damage from severe pipe failures"
    ],
    benefits: [
      "Seamless transition from dry-out to reconstruction—one single contact",
      "Licensed general contracting craftsmanship for structural stability",
      "Upgrade options during the rebuild—improve kitchens and baths!",
      "Hassle-free insurance documentation and project management"
    ],
    process: [
      "Post-damage property inspection and complete rebuilding estimate.",
      "Material selection (flooring, cabinetry, paint, drywall finish).",
      "Structural rebuilding, electrical updates, drywall hanging, and flooring.",
      "Final cosmetic details, deep cleaning, and homeowner walk-through."
    ],
    faqs: [
      {
        question: "Will insurance cover the reconstruction costs?",
        answer: "If the water damage was caused by a sudden and accidental plumbing failure (such as a burst pipe), your homeowner's insurance policy will typically cover both the dry-out and the reconstruction costs."
      }
    ]
  }
};
