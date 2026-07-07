import type { ProcessStep } from "@/types";

export const COMPANY_PROCESS: (ProcessStep & { code: string })[] = [
  { code: "01", title: "Consult", description: "We map your requirement — routes, volumes, timelines and constraints." },
  { code: "02", title: "Plan", description: "A costed operational plan with clear service levels and schedule." },
  { code: "03", title: "Execute", description: "Fleet, warehousing and teams move your goods to plan." },
  { code: "04", title: "Track", description: "Live status and confirmations at every handover point." },
  { code: "05", title: "Report", description: "Clean reporting closes the loop and informs the next cycle." },
];
