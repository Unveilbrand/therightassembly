"use client";

import Image from "next/image";
import { useState } from "react";

const FAQS = [
  {
    question: "What does my local government do?",
    answer:
      "Local government delivers everyday public services — schools, roads, sanitation, policing, and local planning — and is usually the level of government closest to your community.",
  },
  {
    question: "What are the different levels of government?",
    answer:
      "Most systems have a national or federal government, regional or state governments, and local governments, each with defined powers and responsibilities.",
  },
  {
    question: "What is the role of an elected representative?",
    answer:
      "Elected representatives speak and vote on behalf of their constituents, make laws, approve budgets, and oversee the work of the executive branch.",
  },
  {
    question: "How are laws and public policies made?",
    answer:
      "Proposals are debated and voted on by the legislature, signed into law by the executive, and then implemented and enforced by public institutions.",
  },
  {
    question: "How can citizens participate beyond elections?",
    answer:
      "Citizens can attend public meetings, join consultations, petition officials, volunteer, join civic organizations, and engage directly with their representatives.",
  },
  {
    question: "What are my civic rights and responsibilities?",
    answer:
      "Civic rights and responsibilities vary by jurisdiction but may include freedom of expression, participation in public life, respect for others' rights, and compliance with applicable laws.",
  },
];

export default function UnderstandingGovernment() {
  const [open, setOpen] = useState<number | null>(5);

  return (
    <section className="bg-white">
      <div className="grid lg:grid-cols-2">
        <div className="order-2 relative min-h-[360px] lg:min-h-0">
          <Image
            src="/images/civic_guide_img_2.png"
            alt="A diverse group of citizens discussing government documents around a library table"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>

        <div className="order-1 px-6 py-16 lg:py-20 lg:pl-[max(24px,calc((100vw-1240px)/2+24px))] lg:pr-14">
          <span className="inline-block rounded-full bg-brand-gold px-5 py-2 font-display text-[13px] font-semibold tracking-wide text-[#2d2f79] uppercase">
            Understanding Government
          </span>

          <h2 className="mt-6 font-display text-[36px] leading-[1.15] font-extrabold tracking-tight sm:text-[40px]">
            <span className="text-brand-purple">Understand How Your</span>
            <br />
            <span className="text-brand-gold">Government Works.</span>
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
