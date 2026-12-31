import Image from "next/image";
import { MessageSquareText } from "lucide-react";

import linkedin from "@/assets/linkedin.svg";
import twitter from "@/assets/twitter.svg";
import github from "@/assets/github.png";

export default function Contact() {
  return (
    <section id="contact-section" className="bg-tertiary">
      <div className="mx-auto max-w-[90%] min-[1400px]:max-w-[1300px] py-[4rem] flex flex-col items-center">
        <h2 className="text-white font-medium tracking-tight text-[1.5em] leading-[normal]">
          Say Hello
        </h2>
        <p className="text-center max-w-[45rem] mt-[1.5rem] text-lg text-text-opacity leading-[1.7] max-[800px]:text-[1rem]">
          Have some work you need done?, hit that message button or contact me through
          any of the social links below, I would love to hear from you.
        </p>
        <a
          className="group mt-8 inline-flex items-center gap-2 border border-secondary bg-secondary px-4 py-2 text-sm font-medium text-white transition-colors duration-200 hover:bg-secondary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary/60 focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
          href="mailto:joshubaniwokoma@gmail.com"
        >
          <MessageSquareText
            className="transition-transform duration-200 group-hover:scale-105"
            size={14}
            strokeWidth={2}
          />
          Message
        </a>
        <div className="flex justify-center gap-[5rem] w-full mt-[3rem] max-[450px]:gap-[2rem] max-[450px]:justify-between">
          <div>
            <Image
              className="inline-block align-top mr-[0.5rem]"
              src={linkedin}
              alt="LinkedIn"
              width={18}
              height={18}
            />
            <a
              className="text-text-opacity decoration-secondary underline-offset-4 transition-colors hover:text-white hover:underline"
              target="_blank"
              rel="noreferrer"
              href="https://www.linkedin.com/in/joshua-ubani-wokoma-560098227"
            >
              LinkedIn
            </a>
          </div>
          <div>
            <Image
              className="inline-block align-top mr-[0.5rem]"
              src={twitter}
              alt="Twitter"
              width={18}
              height={18}
            />
            <a
              className="text-text-opacity decoration-secondary underline-offset-4 transition-colors hover:text-white hover:underline"
              target="_blank"
              rel="noreferrer"
              href="https://twitter.com/jo_codes"
            >
              Twitter
            </a>
          </div>
          <div>
            <Image
              className="inline-block align-top mr-[0.5rem] w-[18px] h-[18px]"
              src={github}
              alt="GitHub"
              width={18}
              height={18}
            />
            <a
              className="text-text-opacity decoration-secondary underline-offset-4 transition-colors hover:text-white hover:underline"
              target="_blank"
              rel="noreferrer"
              href="https://github.com/JuszJo"
            >
              Github
            </a>
          </div>
        </div>
      </div>
      <footer className="pt-[0.25rem] pb-[0.75rem] bg-tertiary text-center">
        <div>
          <p className="text-[0.75rem] text-text-opacity-2">
            Designed and Built by Joshua Ubani-Wokoma
          </p>
        </div>
      </footer>
    </section>
  );
}
