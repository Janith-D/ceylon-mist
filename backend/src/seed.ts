import bcrypt from "bcryptjs";
import { connectDatabase } from "./config/db";
import { env } from "./config/env";
import { User } from "./models/User";
import { Page } from "./models/Page";
import { TeaGrade } from "./models/TeaGrade";
import { HomeSlide } from "./models/HomeSlide";
import { Faq } from "./models/Faq";
import { Media } from "./models/Media";
import { Menu } from "./models/Menu";
import { SeoConfig } from "./models/SeoConfig";
import { SiteSettings } from "./models/SiteSettings";
import { Review } from "./models/Review";

async function seed() {
  await connectDatabase();
  console.log("Seeding Prem City Tour CMS database...");

  // 1. Admin User
  const existingAdmin = await User.findOne({ email: env.adminEmail });
  if (!existingAdmin) {
    const passwordHash = await bcrypt.hash(env.adminPassword, 12);
    await User.create({
      name: env.adminName,
      email: env.adminEmail,
      passwordHash,
      role: "admin",
    });
    console.log(`Created admin user: ${env.adminEmail}`);
  }

  // 2. Site Settings
  await SiteSettings.findOneAndUpdate(
    { key: "global" },
    {
      key: "global",
      brandName: "Prem City Tours",
      brandSubtitle: "Nuwaraeliya",
      region: "Nuwara Eliya, Sri Lanka",
      whatsappNumber: "94771234567",
      displayPhone: "+94 77 123 4567",
      email: "bookings@premcitytour.lk",
      address: "No. 42, Grand Hotel Road, Nuwara Eliya 22200, Sri Lanka",
      hours: "Daily: 6:30 AM – 7:30 PM (SLST)",
      footerText:
        "Curated private journeys through Nuwara Eliya's historic Ceylon tea factories, emerald mountain estates, and cascading highland waterfalls.",
      defaultCurrency: "USD",
      maintenanceMode: false,
    },
    { upsert: true }
  );

  // 3. Website Pages
  const pages = [
    {
      slug: "home",
      title: "Home",
      subtitle: "Nuwara Eliya • Little England of Sri Lanka",
      heroTitle: "Tea Factory & Waterfall Journey",
      heroSubtitle:
        "Step inside 19th-century Ceylon tea factories, breathe in crisp mountain mist at 1,900 meters, and trek to Nuwara Eliya's most breathtaking highland waterfalls.",
      heroImage: "/images/hero-nuwara-eliya.jpg",
      description:
        "Discover Nuwara Eliya's finest tea estates and waterfalls with private highland tours.",
      bodyContent:
        "Born in the misty valleys of Nuwara Eliya, Prem City Tour connects travelers with authentic heritage tea factories, local estate storytellers, and awe-inspiring waterfalls.",
      status: "published",
      seoTitle: "Prem City Tour | Tea Factory & Waterfall Journey — Nuwara Eliya",
      seoDescription:
        "Private guided tours to Nuwara Eliya tea factories and waterfalls with instant WhatsApp booking.",
    },
    {
      slug: "destinations",
      title: "Destinations",
      subtitle: "Nuwara Eliya Highland Trails",
      heroTitle: "Tea Factories & Waterfalls",
      heroSubtitle:
        "Browse our curated destinations across Nuwara Eliya, Talawakele, and Ramboda Pass.",
      heroImage: "/images/st-clairs-falls.jpg",
      description: "Explore all 6 signature tea estates and waterfall trails.",
      bodyContent:
        "Combine multiple tea factories and waterfalls into a custom itinerary.",
      status: "published",
    },
    {
      slug: "about",
      title: "About Us",
      subtitle: "Our Story & Heritage",
      heroTitle: "Rooted in Nuwara Eliya's Tea Country",
      heroSubtitle:
        "Prem City Tour was founded by highland locals who grew up surrounded by emerald tea ridges and colonial factory bells.",
      heroImage: "/images/pedro-tea-factory.jpg",
      description: "Meet the local highland guides behind Prem City Tour.",
      bodyContent:
        "Every tour supports local highland drivers, estate guides, and sustainable community tourism across Nuwara Eliya.",
      status: "published",
    },
    {
      slug: "booking",
      title: "Tour Booking",
      subtitle: "Instant WhatsApp Reservation",
      heroTitle: "Book Your Highland Journey",
      heroSubtitle:
        "Select one or multiple Nuwara Eliya tea factories and waterfalls below.",
      heroImage: "/images/tea-tasting.jpg",
      description: "Customize your itinerary and send directly to WhatsApp.",
      bodyContent: "No advance card payment required. Pay on tour day.",
      status: "published",
    },
    {
      slug: "contact",
      title: "Contact Us",
      subtitle: "Get in Touch",
      heroTitle: "Contact Our Nuwara Eliya Team",
      heroSubtitle:
        "We are based right in the heart of Nuwara Eliya and ready to help plan your adventure.",
      heroImage: "/images/ramboda-falls.jpg",
      description: "Reach us via WhatsApp, phone, or email.",
      bodyContent: "Operating daily from 6:30 AM to 7:30 PM SLST.",
      status: "published",
    },
  ];

  for (const p of pages) {
    await Page.findOneAndUpdate({ slug: p.slug }, p, { upsert: true });
  }

  // 4. Home Slides
  if ((await HomeSlide.countDocuments()) === 0) {
    await HomeSlide.insertMany([
      {
        title: "Tea Factory & Waterfall Journey",
        subtitle:
          "Step inside 19th-century Ceylon tea factories and trek to Nuwara Eliya's most breathtaking highland waterfalls.",
        badge: "Nuwara Eliya • Little England of Sri Lanka",
        image: "/images/hero-nuwara-eliya.jpg",
        ctaPrimaryText: "Explore Destinations",
        ctaPrimaryLink: "/destinations",
        ctaSecondaryText: "Book via WhatsApp",
        ctaSecondaryLink: "/booking",
        order: 1,
        isActive: true,
      },
      {
        title: "Ramboda & St. Clair's Cascades",
        subtitle:
          "Witness Sri Lanka's most dramatic mountain waterfalls framed by cloud forest and emerald tea hills.",
        badge: "Highland Waterfall Trails",
        image: "/images/ramboda-falls.jpg",
        ctaPrimaryText: "View Waterfalls",
        ctaPrimaryLink: "/destinations",
        ctaSecondaryText: "Plan Custom Tour",
        ctaSecondaryLink: "/booking",
        order: 2,
        isActive: true,
      },
    ]);
  }

  // 5. Tea Grades (Skipping mock destinations & mock gallery)
  if ((await TeaGrade.countDocuments()) === 0) {
    const grades = [
      { name: "Silver Tips", code: "Ceylon White Tea", type: "White Tea", image: "/tea/1.png", description: "Hand-plucked unopened velvety buds sun-dried in crisp Nuwara Eliya air.", liquor: "Pale Gold & Delicate", order: 1 },
      { name: "Orange Pekoe (OP)", code: "Whole Leaf Black", type: "Black Tea", image: "/tea/2.png", description: "Long, wiry, tightly rolled whole leaves from the finest highland estates.", liquor: "Bright Amber Copper", order: 2 },
      { name: "Broken Orange Pekoe (BOP)", code: "Classic Highland Cut", type: "Black Tea", image: "/tea/3.png", description: "Medium-sized broken leaves that infuse rapidly into a rich, brisk Ceylon cup.", liquor: "Rich Mahogany Red", order: 3 },
      { name: "Flowery Broken Orange Pekoe", code: "FBOP", type: "Black Tea", image: "/tea/4.png", description: "Coarser semi-leafy grade speckled with silvery and golden tips.", liquor: "Warm Russet Amber", order: 4 },
      { name: "BOP Fannings (BOPF)", code: "Quick-Brewing Leaf", type: "Black Tea", image: "/tea/5.png", description: "Smaller uniform particles prized for vibrant color and brisk strength.", liquor: "Deep Glowing Copper", order: 5 },
      { name: "Pekoe", code: "Curled Whole Leaf", type: "Black Tea", image: "/tea/6.png", description: "Distinctively curled whole leaves rolled to preserve essential oils.", liquor: "Clear Golden Amber", order: 6 },
      { name: "Golden Tips", code: "Rare Reserve", type: "White Tea", image: "/tea/7.png", description: "Ultra-rare young tea buds gently oxidized to a burnished gold hue.", liquor: "Luminous Honey Gold", order: 7 },
      { name: "Gunpowder Green", code: "Rolled Green Pellets", type: "Green Tea", image: "/tea/8.png", description: "Fresh green leaves tightly rolled into small pellets that unfurl in hot water.", liquor: "Crisp Jade Gold", order: 8 },
      { name: "Highland Sencha", code: "Steamed Green Tea", type: "Green Tea", image: "/tea/9.png", description: "Lightly steamed highland leaves locking in fresh aromatics.", liquor: "Bright Meadow Green", order: 9 },
      { name: "Ceylon Oolong", code: "Semi-Oxidized Leaf", type: "Oolong Tea", image: "/tea/10.png", description: "Artisanal highland oolong delivering orchid-like fragrance and silky finish.", liquor: "Silky Golden Topaz", order: 10 },
      { name: "Dust No. 1", code: "Strongest Infusion", type: "Black Tea", image: "/tea/11.png", description: "Finest sifted particles delivering immediate, robust body for Sri Lankan milk tea.", liquor: "Deep Espresso Amber", order: 11 },
      { name: "Flowery Pekoe (FP)", code: "Twisted Tip Leaf", type: "Black Tea", image: "/tea/12.png", description: "Delicately twisted whole leaves offering a champagne-bright floral cup.", liquor: "Champagne Amber", order: 12 },
    ];
    await TeaGrade.insertMany(grades);
  }

  // 7. FAQs
  if ((await Faq.countDocuments()) === 0) {
    await Faq.insertMany([
      {
        question: "How does WhatsApp tour booking work?",
        answer: "Select your destinations, date, and group size on our Booking page. Submitting automatically formats your itinerary and opens WhatsApp directly with our Nuwara Eliya coordinator.",
        category: "Booking",
        order: 1,
        isPublished: true,
      },
      {
        question: "Can I combine a tea factory and a waterfall in one day?",
        answer: "Yes! Most guests pair Pedro Tea Estate with Lover's Leap Waterfall in the morning, or Damro Labookellie with Ramboda Falls.",
        category: "Itineraries",
        order: 2,
        isPublished: true,
      },
      {
        question: "Do you pick up from Nanu Oya Railway Station?",
        answer: "Yes, we offer punctual pickups from Nanu Oya Railway Station, Nuwara Eliya hotels, Lake Gregory resorts, and Kandy.",
        category: "Transport",
        order: 3,
        isPublished: true,
      },
      {
        question: "What is the best time of day to visit tea factories?",
        answer: "Mornings between 7:30 AM and 11:30 AM are ideal, as factories are actively processing freshly plucked leaves and mountain mist is at its most scenic.",
        category: "Tea Factories",
        order: 4,
        isPublished: true,
      },
    ]);
  }

  // 8. Media Library
  if ((await Media.countDocuments()) === 0) {
    await Media.insertMany([
      { title: "Nuwara Eliya Sunrise Hero", altText: "Sunrise over terraced tea plantations", url: "/images/hero-nuwara-eliya.jpg", category: "Tea Estates" },
      { title: "Pedro Colonial Tea Factory", altText: "Pedro Tea Estate white colonial factory", url: "/images/pedro-tea-factory.jpg", category: "Factory Heritage" },
      { title: "Ramboda Falls Cascade", altText: "Ramboda waterfall in highland cloud forest", url: "/images/ramboda-falls.jpg", category: "Waterfalls" },
      { title: "St. Clair's Falls Panorama", altText: "St. Clair's Falls wide cascades", url: "/images/st-clairs-falls.jpg", category: "Waterfalls" },
      { title: "Veranda Ceylon Tea Tasting", altText: "Porcelain teacups with amber Ceylon tea", url: "/images/tea-tasting.jpg", category: "Tasting & Mist" },
      { title: "Lover's Leap Waterfall", altText: "Lover's Leap waterfall above tea estates", url: "/images/lovers-leap.jpg", category: "Waterfalls" },
    ]);
  }

  // 9. Navigation Menus
  await Menu.findOneAndUpdate(
    { location: "header" },
    {
      name: "Header Navigation",
      location: "header",
      items: [
        { label: "Home", href: "/", order: 1, isExternal: false },
        { label: "Destinations", href: "/destinations", order: 2, isExternal: false },
        { label: "Gallery", href: "/gallery", order: 3, isExternal: false },
        { label: "About Us", href: "/about", order: 4, isExternal: false },
        { label: "Contact", href: "/contact", order: 5, isExternal: false },
      ],
    },
    { upsert: true }
  );

  await Menu.findOneAndUpdate(
    { location: "footer" },
    {
      name: "Footer Navigation",
      location: "footer",
      items: [
        { label: "Home", href: "/", order: 1, isExternal: false },
        { label: "All Destinations", href: "/destinations", order: 2, isExternal: false },
        { label: "Tour Booking", href: "/booking", order: 3, isExternal: false },
        { label: "About Us", href: "/about", order: 4, isExternal: false },
        { label: "Contact Us", href: "/contact", order: 5, isExternal: false },
      ],
    },
    { upsert: true }
  );

  // 10. SEO Configs
  const seoEntries = [
    {
      route: "/",
      pageName: "Home Page",
      metaTitle: "Prem City Tour | Tea Factory & Waterfall Journey — Nuwara Eliya",
      metaDescription: "Discover Nuwara Eliya's historic Ceylon tea factories, emerald plantations, and majestic highland waterfalls with instant WhatsApp booking.",
      keywords: "Nuwara Eliya tea factory tour, Ramboda Falls, Pedro Tea Estate, Ceylon tea tasting, Sri Lanka highlands",
      ogImage: "/images/hero-nuwara-eliya.jpg",
      robots: "index, follow",
    },
    {
      route: "/destinations",
      pageName: "Destinations Page",
      metaTitle: "Destinations | Prem City Tour — Nuwara Eliya",
      metaDescription: "Explore Pedro Tea Estate, Damro Labookellie, Ramboda Falls, St. Clair's Falls, and Lover's Leap.",
      keywords: "Nuwara Eliya destinations, Sri Lanka waterfalls, tea estate tours",
      ogImage: "/images/st-clairs-falls.jpg",
      robots: "index, follow",
    },
    {
      route: "/booking",
      pageName: "Tour Booking Page",
      metaTitle: "Book a Tour | Prem City Tour — Nuwara Eliya",
      metaDescription: "Customize your Nuwara Eliya tea factory & waterfall itinerary and book via WhatsApp.",
      keywords: "book Nuwara Eliya tour, WhatsApp tour booking Sri Lanka",
      ogImage: "/images/tea-tasting.jpg",
      robots: "index, follow",
    },
  ];

  for (const s of seoEntries) {
    await SeoConfig.findOneAndUpdate({ route: s.route }, s, { upsert: true });
  }

  // 11. Initial Approved Reviews
  if ((await Review.countDocuments()) === 0) {
    await Review.insertMany([
      {
        name: "Elena & Marcus Vance",
        origin: "London, UK",
        tour: "Pedro Tea Estate & Ramboda Falls",
        rating: 5,
        comment:
          "Walking through Pedro Tea Factory at sunrise followed by Ramboda Falls in the morning mist was the highlight of our Sri Lanka trip. Seamless WhatsApp coordination from our hotel.",
        status: "approved",
        adminReply: "Thank you Elena & Marcus! We loved hosting you in Nuwara Eliya.",
        repliedAt: new Date(),
      },
      {
        name: "Kenji Takahashi",
        origin: "Tokyo, Japan",
        tour: "St. Clair's & Damro Labookellie",
        rating: 5,
        comment:
          "Our guide knew the exact quiet viewpoints at St. Clair's Falls and arranged a private veranda tasting at Labookellie. Effortless, refined, and deeply authentic.",
        status: "approved",
      },
      {
        name: "Amaya Perera",
        origin: "Colombo, Sri Lanka",
        tour: "Lover's Leap & Bluefield Trail",
        rating: 5,
        comment:
          "Booked a family weekend journey in two minutes via WhatsApp. The vehicle was spotless, punctual at Nanu Oya station, and the Lover's Leap trail was magical.",
        status: "approved",
      },
    ]);
  }

  console.log("Seed completed successfully!");
  process.exit(0);
}

seed().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
