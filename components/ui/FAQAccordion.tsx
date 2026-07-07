"use client";

import { Accordion } from "@mantine/core";
import { Plus } from "lucide-react";
import type { Faq } from "@/types";

/** FAQ accordion built on Mantine v8, themed to the industrial token system. */
export function FAQAccordion({ faqs }: { faqs: Faq[] }) {
  return (
    <Accordion
      chevron={<Plus className="h-5 w-5" />}
      classNames={{
        root: "w-full",
        item: "border border-border !bg-panel mb-3 data-[active]:border-accent transition-colors",
        control: "px-5 py-5 hover:!bg-bg-subtle",
        label: "text-base font-semibold tracking-tight text-fg",
        panel: "text-fg-muted",
        content: "px-5 pb-5 text-sm leading-relaxed",
        chevron: "text-accent data-[rotate]:rotate-45 transition-transform",
      }}
      transitionDuration={250}
    >
      {faqs.map((faq, i) => (
        <Accordion.Item key={faq.question} value={`faq-${i}`}>
          <Accordion.Control>{faq.question}</Accordion.Control>
          <Accordion.Panel>{faq.answer}</Accordion.Panel>
        </Accordion.Item>
      ))}
    </Accordion>
  );
}
