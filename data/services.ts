import {
  Truck,
  Handshake,
  HardHat,
  Wine,
  Snowflake,
  PackageCheck,
} from "lucide-react";
import type { Service } from "@/types";

export const SERVICES: Service[] = [
  {
    slug: "transportation-logistics",
    code: "SVC-01",
    title: "Transportation & Logistics",
    tagline: "Freight that arrives on schedule, every route.",
    summary:
      "Nationwide haulage, fleet dispatch and last-mile delivery built for reliability.",
    description:
      "JUXBRYTE runs a managed fleet and vetted partner network covering all sixteen regions of Ghana. From full-truckload haulage between ports and depots to scheduled last-mile delivery, our dispatch team plans routes, tracks vehicles and confirms handover so your goods move on time and on record.",
    icon: Truck,
    image:
      "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=1600&q=70",
    benefits: [
      "Managed fleet with GPS-tracked dispatch",
      "Full-truckload and consolidated freight",
      "Port, depot and warehouse-to-door delivery",
      "Real-time delivery confirmation and proof of handover",
    ],
    process: [
      { title: "Request & quote", description: "Share your route, load and timeline; we return a costed plan." },
      { title: "Scheduling", description: "We assign vehicles and slot your shipment into the dispatch board." },
      { title: "In-transit tracking", description: "Live location and status updates from pickup to arrival." },
      { title: "Confirmed handover", description: "Signed proof of delivery closes every consignment." },
    ],
  },
  {
    slug: "general-trading",
    code: "SVC-02",
    title: "General Trading",
    tagline: "A dependable trading partner across categories.",
    summary:
      "Sourcing, importing and wholesale trading of goods across multiple sectors.",
    description:
      "We source, import and trade a broad range of commodities and finished goods, backed by established supplier relationships and clean documentation. Whether you need reliable volume or hard-to-find lines, our trading desk secures competitive pricing and handles the paperwork end to end.",
    icon: Handshake,
    image:
      "https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?auto=format&fit=crop&w=1600&q=70",
    benefits: [
      "Vetted local and international supplier network",
      "Competitive wholesale pricing",
      "Full import and clearing documentation",
      "Flexible volumes for growing businesses",
    ],
    process: [
      { title: "Brief", description: "Tell us the product, grade and quantity you need." },
      { title: "Sourcing", description: "We match you to the best-priced, verified supplier." },
      { title: "Clearing", description: "We manage import, duties and clearance where required." },
      { title: "Delivery", description: "Goods delivered to your site through our own fleet." },
    ],
  },
  {
    slug: "building-materials",
    code: "SVC-03",
    title: "Building Materials Supply",
    tagline: "Site-ready materials, delivered to schedule.",
    summary:
      "Cement, aggregates, steel and finishing materials supplied to project sites.",
    description:
      "Construction runs on timing. JUXBRYTE supplies cement, aggregates, iron rods, roofing and finishing materials in project volumes, delivered directly to site. We coordinate phased deliveries against your build programme so materials arrive when the work needs them — not before, not late.",
    icon: HardHat,
    image:
      "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1600&q=70",
    benefits: [
      "Cement, aggregates, steel, roofing and finishes",
      "Project-volume pricing",
      "Phased delivery matched to your build programme",
      "Direct-to-site logistics",
    ],
    process: [
      { title: "Take-off", description: "Send your material schedule or bill of quantities." },
      { title: "Supply plan", description: "We price the order and plan phased deliveries." },
      { title: "Dispatch", description: "Materials moved to site on our own trucks." },
      { title: "Replenish", description: "Standing orders keep the site stocked as it progresses." },
    ],
  },
  {
    slug: "beverage-distribution",
    code: "SVC-04",
    title: "Alcoholic Drinks & Beverage Distribution",
    tagline: "Brands on shelves, statewide and in stock.",
    summary:
      "Licensed distribution of alcoholic and non-alcoholic beverages to trade.",
    description:
      "We hold and move beverage stock at scale — spirits, wines, beers and soft drinks — distributing to retailers, bars, hotels and wholesalers across Ghana. Temperature-aware storage, dependable route delivery and disciplined stock rotation keep partner brands available and fresh.",
    icon: Wine,
    image:
      "https://images.unsplash.com/photo-1566633806327-68e152aaf26d?auto=format&fit=crop&w=1600&q=70",
    benefits: [
      "Licensed alcoholic & non-alcoholic distribution",
      "Route delivery to retail, hospitality and wholesale",
      "Disciplined stock rotation (FIFO)",
      "Volume handling with dependable availability",
    ],
    process: [
      { title: "Onboard", description: "Agree brands, territories and service levels." },
      { title: "Stock", description: "Product held in appropriate, monitored storage." },
      { title: "Route", description: "Scheduled delivery runs to your trade accounts." },
      { title: "Report", description: "Sales and stock reporting back to brand owners." },
    ],
  },
  {
    slug: "cold-store",
    code: "SVC-05",
    title: "Cold Store Operations",
    tagline: "Unbroken cold chain, from intake to dispatch.",
    summary:
      "Temperature-controlled storage and handling for perishable goods.",
    description:
      "Our cold-store facilities hold frozen and chilled goods under continuous temperature monitoring. From intake to dispatch we protect the cold chain with logged temperatures, backup power and trained handling — so fish, meat, poultry and other perishables reach the market in condition.",
    icon: Snowflake,
    image:
      "https://images.unsplash.com/photo-1580674285054-bed31e145f59?auto=format&fit=crop&w=1600&q=70",
    benefits: [
      "Frozen and chilled storage",
      "Continuous temperature monitoring & logging",
      "Backup power for uninterrupted cold chain",
      "Trained perishable-goods handling",
    ],
    process: [
      { title: "Intake", description: "Goods received, checked and logged at temperature." },
      { title: "Storage", description: "Held in monitored frozen or chilled chambers." },
      { title: "Handling", description: "Rotation and picking without breaking the chain." },
      { title: "Dispatch", description: "Released to refrigerated transport for delivery." },
    ],
  },
  {
    slug: "supply-distribution",
    code: "SVC-06",
    title: "Supply & Distribution of General Goods",
    tagline: "One partner from warehouse to shelf.",
    summary:
      "End-to-end warehousing, order fulfilment and distribution for general goods.",
    description:
      "JUXBRYTE operates as an outsourced distribution arm for manufacturers and importers: we warehouse your stock, fulfil orders and run distribution to retail and wholesale points across the country. One accountable partner covers storage, picking, delivery and reporting.",
    icon: PackageCheck,
    image:
      "https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=1600&q=70",
    benefits: [
      "Managed warehousing and inventory",
      "Order picking and fulfilment",
      "Nationwide retail & wholesale distribution",
      "Consolidated reporting and accountability",
    ],
    process: [
      { title: "Store", description: "Your stock warehoused in our managed facilities." },
      { title: "Fulfil", description: "Orders picked, packed and prepared for dispatch." },
      { title: "Distribute", description: "Delivered to retail and wholesale points nationwide." },
      { title: "Account", description: "Inventory and delivery reporting you can rely on." },
    ],
  },
];

export const getService = (slug: string): Service | undefined =>
  SERVICES.find((s) => s.slug === slug);
