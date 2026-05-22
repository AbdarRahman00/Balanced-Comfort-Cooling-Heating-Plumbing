export interface Review {
  id: string;
  name: string;
  location: string;
  rating: number;
  text: string;
  service: string;
  date: string;
}

export const reviewsData: Review[] = [
  {
    id: "rev-1",
    name: "Marcus G.",
    location: "Visalia, CA",
    rating: 5,
    text: "Balanced Comfort saved the day! Our AC stopped working in the middle of a 105-degree afternoon. The technician was there within two hours, quickly identified a bad capacitor, and replaced it on the spot. Extremely professional and honest pricing.",
    service: "AC Repair",
    date: "2026-05-10"
  },
  {
    id: "rev-2",
    name: "Sarah K.",
    location: "Fresno, CA",
    rating: 5,
    text: "Excellent service from start to finish. We had a new tankless water heater installed. They walked us through the rebates, helped us select the right unit, and did a super clean installation. We now have endless hot water and our electric bill has gone down!",
    service: "Tankless Water Heater",
    date: "2026-04-28"
  },
  {
    id: "rev-3",
    name: "David L.",
    location: "Clovis, CA",
    rating: 5,
    text: "I called them for an emergency sewer line issue. They did a camera inspection right away and showed me where tree roots had crushed the line. They offered a trenchless lining option that saved my driveway and completed the work in a single day. Highly recommend!",
    service: "Sewer Line Repair",
    date: "2026-05-02"
  },
  {
    id: "rev-4",
    name: "Emily R.",
    location: "Tulare, CA",
    rating: 5,
    text: "Very polite, clean, and knowledgeable plumbers. They cleared a severe main drain clog in no time and explained how to prevent it in the future. The pricing was completely upfront with no surprises. Balanced Comfort is now my go-to plumbing company.",
    service: "Drain Cleaning",
    date: "2026-05-15"
  },
  {
    id: "rev-5",
    name: "Robert M.",
    location: "Madera, CA",
    rating: 5,
    text: "We replaced our 18-year-old furnace with a modern high-efficiency model through Balanced Comfort. The installation crew was punctual, kept the work area immaculate, and the new system heats the house incredibly fast and quietly.",
    service: "Furnace Installation",
    date: "2026-03-12"
  },
  {
    id: "rev-6",
    name: "Jessica P.",
    location: "Visalia, CA",
    rating: 5,
    text: "Had a slab leak that was causing dampness under our living room flooring. Their leak detection guy was amazing—he found the exact spot under the concrete using electronic sensors and repaired the pipe with very minimal disturbance. Absolute lifesaver!",
    service: "Leak Detection",
    date: "2026-04-19"
  },
  {
    id: "rev-7",
    name: "James T.",
    location: "Dinuba, CA",
    rating: 5,
    text: "Our air conditioning system was overdue for a tune-up. The Balanced Comfort technician did a highly thorough job, cleaned out the condenser coils, and showed me before-and-after efficiency numbers. Outstanding value and wonderful customer care.",
    service: "AC Maintenance",
    date: "2026-05-08"
  },
  {
    id: "rev-8",
    name: "Amanda W.",
    location: "Hanford, CA",
    rating: 5,
    text: "They did a full home repiping for our older house. I was terrified of how much drywall they'd have to tear down, but the team routed the PEX tubing beautifully with minimal openings. They finished quickly and patched everything up perfectly. 5-star craftsmanship!",
    service: "Repiping",
    date: "2026-02-24"
  }
];

export const reviewStats = {
  averageRating: 4.9,
  totalReviews: 247,
  recommendationRate: 98
};
