import { MessageSquareText } from "lucide-react";
import Section, { container } from "./ui/Section";

const socials = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/joshua-ubani-wokoma-560098227" },
  { label: "Twitter", href: "https://twitter.com/jo_codes" },
  { label: "GitHub", href: "https://github.com/JuszJo" },
];

export default function Contact() {
  return (
    <>
      <Section id="contact-section" title="Say hello">
        <p className="max-w-[65ch] leading-relaxed text-text-opacity md:text-lg">
          Have some work you need done? Send me a message, I would love to hear from you.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-6">
          <a href="mailto:joshubaniwokoma@gmail.com" className="inline-flex items-center gap-2 border border-secondary bg-secondary px-4 py-2 text-sm font-medium text-white hover:bg-secondary/90">
            <MessageSquareText size={14} />
            Message
          </a>
          {socials.map(({ label, href }) => (
            <a key={label} href={href} target="_blank" rel="noreferrer" className="text-text-opacity decoration-secondary underline-offset-4 hover:text-white hover:underline">
              {label}
            </a>
          ))}
        </div>
      </Section>
      <footer className={`${container} pb-4 text-xs text-text-opacity-2`}>
        Designed and built by Joshua Ubani-Wokoma
      </footer>
    </>
  );
}
