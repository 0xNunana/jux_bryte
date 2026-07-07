import { ShieldCheck, Gauge, Handshake, Leaf } from "lucide-react";
import type { CoreValue } from "@/types";

export const CORE_VALUES: CoreValue[] = [
  { title: "Reliability", description: "We commit to a schedule and we keep it. Dependability is the product.", icon: ShieldCheck },
  { title: "Operational excellence", description: "Disciplined processes, tracked at every step, so nothing slips.", icon: Gauge },
  { title: "Integrity", description: "Clean documentation, fair pricing and honest reporting on every job.", icon: Handshake },
  { title: "Stewardship", description: "We care for what we carry and for the communities we move through.", icon: Leaf },
];
