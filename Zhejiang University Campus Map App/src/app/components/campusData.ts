export interface CampusLocation {
  id: string;
  name: string;
  nameZh: string;
  category: "academic" | "landmark" | "nature" | "cultural" | "sports";
  x: number; // SVG coordinate (0-800)
  y: number; // SVG coordinate (0-600)
  description: string;
  details: string;
  established: string;
  fact: string;
  imageQuery: string;
  hours: string;
}

export const CAMPUS_LOCATIONS: CampusLocation[] = [
  {
    id: "main-gate",
    name: "Main Gate",
    nameZh: "紫金港正门",
    category: "landmark",
    x: 400,
    y: 545,
    description: "The majestic southern entrance to Zijingang Campus, framed by towering stone pillars bearing the university seal.",
    details: "Standing at the threshold of Zhejiang University's Zijingang Campus, the Main Gate serves as a grand ceremonial entrance. The imposing stone archway is inscribed with the university's founding year and motto '求是' (Seeking Truth), reflecting ZJU's 127-year legacy of academic excellence. Thousands of students pass beneath its archway daily, beginning their journey toward knowledge.",
    established: "2002",
    fact: "The gate columns are carved from Zhejiang granite and weigh over 40 tons each.",
    imageQuery: "university gate stone pillars campus entrance",
    hours: "Open 24 hours",
  },
  {
    id: "qizhen-lake",
    name: "Qizhen Lake",
    nameZh: "启真湖",
    category: "nature",
    x: 310,
    y: 290,
    description: "A serene artificial lake at the heart of Zijingang Campus, named after alumni Mengminwei to inspire truth-seeking.",
    details: "Qizhen Lake (启真湖) is the shimmering heart of Zijingang Campus. Spanning over 100,000 square meters, the lake is ringed by weeping willows, lotus flowers, and meandering stone paths. Its name embodies ZJU's philosophical spirit: 启 (enlighten) and 真 (truth). Students gather here to study, reflect, and find inspiration. At dawn, the lake mirrors the silhouettes of campus buildings in perfect symmetry.",
    established: "2002",
    fact: "The lake supports over 30 species of aquatic plants and is home to mandarin ducks year-round.",
    imageQuery: "serene university lake willow trees reflections campus",
    hours: "Always accessible",
  },
  {
    id: "library",
    name: "Zijingang Library",
    nameZh: "紫金港图书馆",
    category: "academic",
    x: 200,
    y: 175,
    description: "The intellectual crown of Zijingang Campus, housing over 7 million volumes across its luminous reading halls.",
    details: "The Zijingang Library is a cathedral of knowledge, its soaring glass facade catching the morning light. Spread across six floors, the library holds over 7.3 million volumes spanning medicine, engineering, humanities, and the arts. The central reading hall features a breathtaking skylight atrium where natural light pours onto rows of oak desks. The digital resource center provides access to over 100 international databases, making it one of China's most connected academic libraries.",
    established: "2004",
    fact: "On exam season, the library opens at 6:30 AM and queues form before sunrise.",
    imageQuery: "modern university library atrium glass architecture reading hall",
    hours: "Mon–Sun: 7:00 AM – 10:00 PM",
  },
  {
    id: "mengminwei",
    name: "Mengminwei Building",
    nameZh: "蒙民伟楼",
    category: "academic",
    x: 530,
    y: 180,
    description: "Home to the School of Management, this striking building honors philanthropist Shaw Run Run's legacy.",
    details: "The Mengminwei Building (蒙民伟楼) houses the Zhejiang University School of Management, one of the most prestigious business schools in China. Donated by Hong Kong philanthropist Sir Run Run Shaw, the building is designed in a sweeping contemporary style that blends Eastern courtyard traditions with modern open-plan learning spaces. Inside, case-study rooms, innovation labs, and a rooftop terrace with panoramic campus views create a dynamic environment for tomorrow's business leaders.",
    established: "2005",
    fact: "The building's rooftop garden is irrigated entirely by collected rainwater.",
    imageQuery: "modern business school building campus architecture",
    hours: "Mon–Fri: 7:00 AM – 10:00 PM",
  },
  {
    id: "sports-center",
    name: "Sports Center",
    nameZh: "体育馆",
    category: "sports",
    x: 560,
    y: 400,
    description: "A world-class athletic complex hosting ZJU's competitive sports teams and over 30 fitness facilities.",
    details: "Zhejiang University's Sports Center is a state-of-the-art athletic hub spanning 50,000 square meters. The complex features an Olympic-standard swimming pool, an indoor basketball arena seating 3,000 spectators, a 400-meter synthetic track, and dedicated halls for badminton, table tennis, and gymnastics. ZJU's sports teams have won over 200 national university championships, and this center is where champions are made. The outdoor track wraps around a manicured football pitch where evening training sessions become a campus social ritual.",
    established: "2006",
    fact: "ZJU's swimming pool was certified to Olympic standards and has hosted national-level competitions.",
    imageQuery: "university sports center stadium track athletic complex",
    hours: "Daily: 6:00 AM – 10:00 PM",
  },
  {
    id: "yuanzheng-hall",
    name: "Yuanzheng Hall",
    nameZh: "远征堂",
    category: "cultural",
    x: 390,
    y: 155,
    description: "The grand ceremonial hall for graduation ceremonies, concerts, and major university convocations.",
    details: "Yuanzheng Hall (远征堂) is Zhejiang University's premier performance and ceremony venue, accommodating over 2,000 guests in its sweeping auditorium. Designed with exceptional acoustics that rival professional concert halls, the venue hosts graduation ceremonies, visiting lectures from Nobel laureates, internationally touring orchestras, and student theatrical productions. The building's facade is clad in limestone and features relief carvings depicting ZJU's history from its 1897 founding through its modern renaissance.",
    established: "2003",
    fact: "Nobel Laureate Tu Youyou delivered a lecture here in 2016, drawing 10,000 online viewers.",
    imageQuery: "grand university auditorium ceremony hall limestone facade",
    hours: "Event-based; check university calendar",
  },
  {
    id: "life-sciences",
    name: "Life Sciences Building",
    nameZh: "生命科学大楼",
    category: "academic",
    x: 190,
    y: 360,
    description: "A cutting-edge research complex where ZJU's world-renowned biologists and geneticists pursue groundbreaking discoveries.",
    details: "The Life Sciences Building is ZJU's flagship research complex for biological and medical sciences. Its BSL-2 certified laboratories are equipped with electron microscopes, gene sequencers, and climate-controlled specimen vaults. ZJU's life science faculty ranks among Asia's top 10, with research breakthroughs in CRISPR gene editing, cancer immunotherapy, and synthetic biology regularly published in Nature and Science. The building's transparent laboratory walls symbolize ZJU's commitment to open science — passersby can watch breakthrough science in action.",
    established: "2008",
    fact: "Research conducted here contributed to China's national COVID-19 treatment protocols.",
    imageQuery: "modern life science research building laboratory university",
    hours: "Research staff: 24/7. Visitors by appointment.",
  },
];

export const TOTAL_CHECKINS_FOR_REWARD = 7;
