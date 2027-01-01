import { ArrowDown, MessageSquareText } from "lucide-react";
import Navbar from "./Navbar";

export default function Hero() {
  return (
    <div
      id="first-page"
      className="bg-primary h-screen bg-[url('/portBack.png')] bg-no-repeat bg-center"
    >
      <Navbar />
      <section>
        <div className="mx-auto max-w-[90%] min-[1400px]:max-w-325 flex flex-col justify-center h-[70vh]">
          <div className="pl-28 max-[850px]:pl-0">
            <div>
              <p className="font-mono text-[0.9rem] tracking-wide text-text-opacity leading-[1.7]">
                Hello, my name is
              </p>
              <h1 className="text-white font-medium tracking-tight text-[4rem] leading-[1.1] max-[700px]:text-[3rem]">
                Joshua Ubani-Wokoma.
              </h1>
              <h2 className="text-text-opacity font-medium tracking-tight text-[3rem] leading-[1.15] max-[700px]:text-[2rem]">
                A Software Engineer.
              </h2>
              <p className="max-w-120 mt-4 text-lg text-text-opacity leading-[1.7] max-[850px]:max-w-max max-[800px]:text-[1rem]">
                I build web and mobile products, including the mobile app and backend behind Quaga, a property management platform.
              </p>
            </div>
            <div className="mt-10 flex flex-wrap items-center gap-3 max-[430px]:flex-col max-[430px]:items-stretch">
              <a
                href="#projects-section"
                className="group inline-flex items-center justify-center gap-2 border border-secondary bg-secondary px-4 py-2 text-sm font-medium text-white transition-colors duration-200 hover:bg-secondary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary/60 focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
              >
                <ArrowDown
                  className="transition-transform duration-200 group-hover:translate-y-0.5"
                  size={15}
                  strokeWidth={2}
                />
                View Projects
              </a>
              <a
                href="#contact-section"
                className="group inline-flex items-center justify-center gap-2 border border-white/15 bg-white/[0.03] px-4 py-2 text-sm font-medium text-text-opacity transition-colors duration-200 hover:border-secondary/60 hover:bg-white/[0.06] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary/60 focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
              >
                <MessageSquareText
                  className="text-secondary transition-transform duration-200 group-hover:scale-105"
                  size={14}
                  strokeWidth={1.75}
                />
                Let&apos;s Talk
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
