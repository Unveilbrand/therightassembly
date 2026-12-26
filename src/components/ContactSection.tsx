"use client";

import Image from "next/image";
import { useState } from "react";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    email: "",
    phone: "",
    firstName: "",
    lastName: "",
    inquiryType: "",
    organization: "",
    subject: "",
    message: "",
    privacyAgreed: false,
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value, type } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? (e.target as HTMLInputElement).checked : value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log(formData);
  };

  return (
    <section className="bg-white py-20 lg:py-24">
      <div className="mx-auto w-full max-w-[1240px] px-6">
        <div className="flex flex-col gap-12 lg:flex-row lg:gap-16">
          <div className="max-w-[400px]">
            <span className="inline-block rounded-full bg-brand-gold px-5 py-2 font-display text-[13px] font-semibold tracking-wide text-[#2d2f79] uppercase">
              Get In Touch
            </span>

            <h2 className="mt-6 font-display text-[36px] leading-[1.15] font-extrabold tracking-tight sm:text-[44px]">
              <span className="text-brand-purple">Let&apos;s Start a </span>
              <span className="text-brand-gold">Conversation.</span>
            </h2>

            <p className="mt-5 max-w-[560px] text-[15px] leading-relaxed font-medium text-[#2d2f79]/80">
              Have a question, an idea, or an opportunity to collaborate?
              We&apos;d love to hear from you.
            </p>

            <div className="mt-10 space-y-5">
              <div className="rounded-[20px] bg-brand-gold p-6">
                <div className="flex items-start gap-4">
                  <Image
                    src="/images/g_contatct_icon.svg"
                    alt=""
                    width={32}
                    height={32}
                    className="mt-0.5 shrink-0"
                  />
                  <div>
                    <h3 className="text-[17px] font-bold text-[#2d2f79]">
                      General Inquiries
                    </h3>
                    <p className="mt-2 text-[14px] leading-relaxed font-medium text-[#2d2f79]/85">
                      For questions about our organization, mission, initiatives,
                      and civic education resources.
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-[20px] bg-brand-purple p-6">
                <div className="flex items-start gap-4">
                  <Image
                    src="/images/i_contatct_icon.svg"
                    alt=""
                    width={32}
                    height={32}
                    className="mt-0.5 shrink-0"
                  />
                  <div>
                    <h3 className="text-[17px] font-bold text-white">
                      Partnership Inquiries
                    </h3>
                    <p className="mt-2 text-[14px] leading-relaxed font-medium text-white/85">
                      For organizations and institutions interested in
                      collaboration and shared initiatives.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-[24px] border-2 border-brand-purple p-6 lg:p-8 flex-1">
            <h3 className="text-[28px] leading-tight font-bold text-brand-purple">
              Send Us a Message
            </h3>
            <p className="mt-2 text-[15px] leading-relaxed font-medium text-[#2d2f79]/80">
              Fill out the form below to connect with us.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="firstName"
                    className="block text-[13px] font-semibold text-[#2d2f79]"
                  >
                    First Name
                  </label>
                  <input
                    type="text"
                    id="firstName"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    placeholder="First Name"
                    className="mt-1.5 w-full rounded-lg border border-[#2d2f79]/40 px-4 py-2.5 text-[14px] placeholder:text-[#2d2f79]/40 focus:border-brand-purple focus:outline-none focus:ring-1 focus:ring-brand-purple"
                  />
                </div>
                <div>
                  <label
                    htmlFor="lastName"
                    className="block text-[13px] font-semibold text-[#2d2f79]"
                  >
                    Last Name
                  </label>
                  <input
                    type="text"
                    id="lastName"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    placeholder="Last Name"
                    className="mt-1.5 w-full rounded-lg border border-[#2d2f79]/40 px-4 py-2.5 text-[14px] placeholder:text-[#2d2f79]/40 focus:border-brand-purple focus:outline-none focus:ring-1 focus:ring-brand-purple"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-[13px] font-semibold text-[#2d2f79]"
                >
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Your email Address"
                  className="mt-1.5 w-full rounded-lg border border-[#2d2f79]/40 px-4 py-2.5 text-[14px] placeholder:text-[#2d2f79]/40 focus:border-brand-purple focus:outline-none focus:ring-1 focus:ring-brand-purple"
                />
              </div>

              <div>
                <label
                  htmlFor="phone"
                  className="block text-[13px] font-semibold text-[#2d2f79]"
                >
                  Phone Number <span className="font-normal text-[#2d2f79]/60">(Optional)</span>
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Phone Number"
                  className="mt-1.5 w-full rounded-lg border border-[#2d2f79]/40 px-4 py-2.5 text-[14px] placeholder:text-[#2d2f79]/40 focus:border-brand-purple focus:outline-none focus:ring-1 focus:ring-brand-purple"
                />
              </div>

              <div>
                <label
                  htmlFor="organization"
                  className="block text-[13px] font-semibold text-[#2d2f79]"
                >
                  Organization <span className="font-normal text-[#2d2f79]/60">(Optional)</span>
                </label>
                <input
                  type="text"
                  id="organization"
                  name="organization"
                  value={formData.organization}
                  onChange={handleChange}
                  placeholder="Organization name"
                  className="mt-1.5 w-full rounded-lg border border-[#2d2f79]/40 px-4 py-2.5 text-[14px] placeholder:text-[#2d2f79]/40 focus:border-brand-purple focus:outline-none focus:ring-1 focus:ring-brand-purple"
                />
              </div>

              <div>
                <label
                  htmlFor="inquiryType"
                  className="block text-[13px] font-semibold text-[#2d2f79]"
                >
                  Inquiry Type <span className="text-brand-purple">*</span>
                </label>
                <select
                  id="inquiryType"
                  name="inquiryType"
                  value={formData.inquiryType}
                  onChange={handleChange}
                  className="mt-1.5 w-full rounded-lg border border-[#2d2f79]/40 px-4 py-2.5 text-[14px] placeholder:text-[#2d2f79]/40 focus:border-brand-purple focus:outline-none focus:ring-1 focus:ring-brand-purple"
                >
                  <option value="">Select inquiry type</option>
                  <option value="general">General Inquiry</option>
                  <option value="partnership">Partnership Inquiry</option>
                  <option value="civic-education">Civic Education</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="subject"
                  className="block text-[13px] font-semibold text-[#2d2f79]"
                >
                  Subject <span className="text-brand-purple">*</span>
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Enter a Subject"
                  className="mt-1.5 w-full rounded-lg border border-[#2d2f79]/40 px-4 py-2.5 text-[14px] placeholder:text-[#2d2f79]/40 focus:border-brand-purple focus:outline-none focus:ring-1 focus:ring-brand-purple"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-[13px] font-semibold text-[#2d2f79]"
                >
                  Your Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="How can we help you?"
                  rows={4}
                  className="mt-1.5 w-full rounded-lg border border-[#2d2f79]/20 px-4 py-2.5 text-[14px] placeholder:text-[#2d2f79]/40 focus:border-brand-purple focus:outline-none focus:ring-1 focus:ring-brand-purple resize-none"
                />
              </div>

              <label className="flex items-start gap-3">
                <input
                  type="checkbox"
                  name="privacyAgreed"
                  checked={formData.privacyAgreed}
                  onChange={handleChange}
                  className="mt-0.5 h-4 w-4 shrink-0 rounded border-[#2d2f79]/20 text-brand-purple focus:border-brand-purple focus:ring-brand-purple"
                />
                <span className="text-[13px] leading-relaxed font-medium text-[#2d2f79]/80">
                  I agree to the{" "}
                  <a
                    href="/privacy"
                    className="underline underline-offset-2 hover:text-brand-purple"
                  >
                    Privacy Policy
                  </a>
                  .
                </span>
              </label>

              <button
                type="submit"
                className="w-full rounded-full bg-brand-purple px-6 py-3 text-[14px] font-semibold text-white shadow-[0_0_24.2px_0_rgba(243,173,53,0.34)] transition-colors hover:bg-brand-purple/90"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
