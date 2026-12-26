"use client";

import Image from "next/image";
import { useState } from "react";

const FAQS = [
  {
    question: "How can I follow up on a public commitment?",
    answer:
      "Track commitments through official government portals, public meeting records, and independent oversight bodies, then raise questions with your representatives or at public hearings.",
  },
  {
    question: "What is public accountability?",
    answer:
      "Public accountability means that officials and institutions must answer for their decisions, justify the use of public resources, and accept oversight and consequences.",
  },
  {
    question: "How can I access public information?",
    answer:
      "Most jurisdictions provide access-to-information procedures — through official websites, public records requests, or information offices — so citizens can request government data and documents.",
  },
  {
    question: "How can citizens monitor government performance?",
    answer:
      "Citizens can review budgets and reports, attend public meetings, follow audit findings, use open-data platforms, and participate in community scorecard or monitoring initiatives.",
  },
  {
    question: "How can I report concerns about public services?",
    answer:
      "Concerns can be reported to the responsible agency, an ombudsman or complaints office, anti-corruption bodies, or through official hotlines and online reporting platforms.",
  },
  {
    question: "Why is transparency important in government?",
    answer:
      "Transparency helps citizens understand public decisions, builds opportunities for oversight, and supports trust and accountability in public institutions.",
  },
];

export default function PublicAccountability() {
  const [open, setOpen] = useState<number | null>(5);

  return (
    <section className="bg-white">
      <div className="grid lg:grid-cols-2">
        <div className="relative min-h-[360px] lg:min-h-0">
          <Image
            src="/images/civic_guide_img_3.png"
            alt="A citizen asking a question at a public town hall meeting"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>

        <div className="px-6 py-16 lg:px-14 lg:py-20">
          <span className="inline-block rounded-full bg-brand-gold px-5 py-2 font-display text-[13px] font-semibold tracking-wide text-[#2d2f79] uppercase">
            Public Accountability
          </span>

          <h2 className="mt-6 font-display text-[36px] leading-[1.15] font-extrabold tracking-tight sm:text-[40px]">
            <span className="text-brand-purple">Building a Culture of</span>
            <br />
            <span className="text-brand-gold">Accountability.</span>
          </h2>

          <p className="mt-5 max-w-[560px] text-[15px] leading-relaxed font-medium text-brand-purple/85">
            Understanding the voting process is an important step toward
            meaningful democratic participation. Know your rights, understand
            the requirements, and prepare to make informed choices.
          </p>

          <ul className="mt-8 max-w-[560px]">
            {FAQS.map(({ question, answer }, i) => (
              <li key={question} className="py-3.5">
                <button
                  type="button"
                  onClick={() => setOpen(open === i ? null : i)}
                  className="flex w-full items-center justify-between gap-4 text-left"
                  aria-expanded={open === i}
                >
                  <span className="text-[15px] font-bold text-brand-purple">
                    {question}
                  </span>
                  <svg
                    width="14"
                    height="8"
                    viewBox="0 0 14 8"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className={`shrink-0 transition-transform duration-200 ${open === i ? "rotate-180" : ""}`}
                    aria-hidden="true"
                  >
                    <path
                      d="M1 1L7 7L13 1"
                      stroke="#493BAD"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
                {open === i && (
                  <p className="mt-3 rounded-[10px] bg-[#eceaf9] px-5 py-4 text-[14px] leading-relaxed font-medium text-brand-purple/80">
                    {answer}
                  </p>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
