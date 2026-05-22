export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  readTime: string;
  author: string;
  category: "HVAC" | "Plumbing" | "Home Care";
}

export const blogData: BlogPost[] = [
  {
    slug: "5-tips-save-energy-valley-summer",
    title: "5 Tips to Save Energy During Hot Central Valley Summers",
    excerpt: "Discover smart and practical ways to slash your cooling costs by up to 15% during peak hot seasons in Visalia.",
    content: "Visalia summers are notoriously intense, with temperatures regularly soaring above 100°F. This makes your air conditioning work double time, which can lead to spiking energy bills. Fortunately, there are some simple adjustments you can make to optimize your home's cooling efficiency. First, set your smart thermostat to 78°F when you are at home, and raise it to 82°F when you are away. Second, use ceiling fans in clockwise rotation to create a wind-chill effect. Third, close your blinds and drapes during hot daytime hours to block direct solar heating. Fourth, schedule an annual AC tune-up to keep the condenser coil clean. Fifth, change your air filters monthly to prevent restricted airflows that strain your blower motor.",
    date: "2026-05-18",
    readTime: "4 min read",
    author: "Tou Yang",
    category: "HVAC"
  },
  {
    slug: "signs-you-need-tankless-water-heater",
    title: "Signs It is Time to Upgrade to a Tankless Water Heater",
    excerpt: "Running out of hot water halfway through a shower? Learn the top indicators that it is time to switch to tankless demand.",
    content: "If you have a large family, you have probably experienced the frustration of running out of hot water in the middle of a shower. A traditional tank water heater heats and stores a limited amount of water, which must eventually be reheated once depleted. A tankless system, however, heats water on-demand as it passes through the copper heat exchanger, giving you an endless flow of hot water. Upgrading is ideal if your current tank is over 10 years old, if you see rusty water indicating internal corrosion, or if your gas/electric bills are rising due to constant tank standby heat losses.",
    date: "2026-04-12",
    readTime: "5 min read",
    author: "Tou Yang",
    category: "Plumbing"
  },
  {
    slug: "how-to-prevent-clogged-drains",
    title: "How to Prevent Clogged Drains: A Plumber's Professional Guide",
    excerpt: "Avoid expensive plumbing emergencies with these essential drainage tips and chemical-free solutions.",
    content: "Clogged kitchen and bathroom drains are one of the most common residential plumbing complaints. Fortunately, most blockages can be avoided with preventative habits. In the kitchen, never pour grease, oils, or fats down the drain; they solidify inside the pipes and trap food waste. Instead, let them cool in a container and dispose of them in the trash. In the bathroom, install mesh drain strainers to catch hair and soap chips before they slide down. Avoid using chemical drain openers, as their corrosive elements eat away at your pipes, creating weak points that lead to leaks. Instead, flush your drains weekly with boiling water and baking soda for a safe, natural cleaning.",
    date: "2026-03-29",
    readTime: "3 min read",
    author: "Tou Yang",
    category: "Plumbing"
  }
];
