import { Building2, Utensils, ShoppingCart, Factory, Landmark, Hotel } from "lucide-react";
import type { Industry } from "@/types";

export const INDUSTRIES: Industry[] = [
  { name: "Construction", description: "Materials and site logistics for builders and contractors.", icon: Building2 },
  { name: "Food & Perishables", description: "Cold-chain storage and distribution for fresh and frozen goods.", icon: Utensils },
  { name: "Retail & Wholesale", description: "Stocked shelves through dependable route distribution.", icon: ShoppingCart },
  { name: "Manufacturing", description: "Inbound supply and outbound distribution for producers.", icon: Factory },
  { name: "Government & Institutions", description: "Reliable supply contracts and bulk delivery.", icon: Landmark },
  { name: "Hospitality", description: "Beverage and general-goods supply to hotels and bars.", icon: Hotel },
];
