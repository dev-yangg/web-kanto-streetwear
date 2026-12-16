import React from "react";
import RightArrowCTA from "./RightArrowCTA";
import { Link } from "gatsby";
import AppLogo from "./AppLogo";
import { FaInstagram, FaTiktok, FaXTwitter, FaYoutube } from "react-icons/fa6";

const socials = [
  {
    label: "Instagram",
    href: "https://www.instagram.com",
    icon: FaInstagram,
  },
  {
    label: "X",
    href: "https://x.com",
    icon: FaXTwitter,
  },
  {
    label: "TikTok",
    href: "https://www.tiktok.com",
    icon: FaTiktok,
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com",
    icon: FaYoutube,
  },
];

export default function AppFooter() {
  return (
    <footer className="bg-foreground text-background py-8">
      <section className="content-boundary grid grid-cols-1 md:grid-cols-4 lg:grid-cols-6 mb-6 md:py-6">
        <h2 className="uppercase text-heading-3 leading-none font-display font-bold md:w-[min(300px,100%)] md:col-span-2">
          Stay in the loop
        </h2>
        <div className="md:col-span-2 lg:col-span-4 md:col-start-3 py-4 md:py-0">
          <div className="flex flex-col gap-y-3 w-[min(450px,100%)] md:mx-auto lg:mr-0 lg:ml-14">
            <p className="text-subtle font-light uppercase text-balance md:text-wrap">
              Get the latest drops, stories, and updates.
            </p>

            <form className="flex flex-wrap gap-3 justify-end">
              <label htmlFor="email" className="sr-only">
                Email address
              </label>
              <input
                id="email"
                type="email"
                placeholder="Your email address"
                className="shrink border border-subtle/55 focus-within:border-subtle flex-2 p-3"
              />
              <RightArrowCTA
                variant="button"
                buttonType="submit"
                ctaLabel="Subscribe"
                className="bg-accent text-small text-foreground font-bold uppercase px-8 py-3"
              />
            </form>
          </div>
        </div>
      </section>

      {/* Just a divider */}
      <div aria-hidden="true" className="w-full h-px bg-subtle/25"></div>

      {/* Sub Footer */}
      <div className="mt-8 content-boundary flex flex-row flex-wrap gap-y-4 gap-x-8 md:items-center justify-between">
        <div className="flex flex-col md:flex-row md:items-center gap-y-3">
          <Link to="/" className="inline-block">
            <AppLogo className="text-foreground-inverse" />
          </Link>
          <nav aria-label="Social media" className="md:mx-14">
            <ul className="flex items-center gap-3 px-px md:px-0">
              {socials.map(({ label, href, icon: Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block uppercase text-small">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <small className="text-small max-md:self-end">
          © 2025 KANTŌ. All rights reserved.
        </small>
      </div>
    </footer>
  );
}
