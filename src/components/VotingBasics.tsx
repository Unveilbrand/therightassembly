"use client";

import Image from "next/image";
import { useState } from "react";

const FAQS = [
  {
    question: "Where can I check voter registration rules?",
    answer:
      "Check your national or local electoral authority's official website, which publishes the registration rules, deadlines, and requirements that apply to you.",
  },
  {
    question: "Who is eligible to vote?",
    answer:
      "Eligibility is set by your country's electoral laws, but it generally requires citizenship, a minimum voting age, and being registered with the electoral authority.",
  },
  {
    question: "How do I register to vote?",
    answer:
      "Registration is usually done through your electoral authority — online, by mail, or in person — using an official form and valid identification.",
  },
  {
    question: "How can I check my voter registration status?",
    answer:
      "Where available, use your electoral authority's official registration verification service or contact your local election office.",
  },
  {
    question: "What should I do before election day?",
    answer:
      "Confirm your registration status, find your polling station, review the candidates and issues on the ballot, and plan how and when you will vote.",
  },
  {
    question: "Why is voting important?",
    answer:
      "Voting is how citizens choose their leaders and shape public policy. It is the most direct way to hold governments accountable and influence the future of your community.",
  },
];

export default function VotingBasics() {
  const [open, setOpen] = useState<number | null>(3);

  return (
    <section className="bg-white">
      <div className="grid lg:grid-cols-2">
        <div className="relative min-h-[360px] lg:min-h-0">
          <Image
            src="/images/civic_guide_img_1.jpg"
            alt="Volunteers helping a citizen register to vote at an outdoor registration table"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>

        <div className="px-6 py-16 lg:px-14 lg:py-20">
          <span className="inline-block rounded-full bg-brand-gold px-5 py-2 font-display text-[13px] font-semibold tracking-wide text-[#2d2f79] uppercase">
            Voting Basics
          </span>

          <h2 className="mt-6 font-display text-[36px] leading-[1.15] font-extrabold tracking-tight sm:text-[40px]">
            <span className="text-brand-purple">Your Vote.</span>{" "}
            <span className="text-brand-gold">Your Voice.</span>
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
