"use client";

import { useState } from "react";
import Link from "next/link";

function MobileMenu() {
  return (
    <div className="hidden max-[700px]:block bg-tertiary">
      <ul className="mx-auto max-w-[90%] min-[1400px]:max-w-[1300px] list-none">
        <li className="list-none py-[0.5rem] text-[1.1rem] text-text-opacity leading-[1.7]">
          <Link
            className="pr-[85%] py-[0.5rem] decoration-secondary underline-offset-4 transition-colors hover:text-white hover:underline"
            href="/#first-page"
          >
            Home
          </Link>
        </li>
        <li className="list-none py-[0.5rem] text-[1.1rem] text-text-opacity leading-[1.7]">
          <Link
            className="pr-[85%] py-[0.5rem] decoration-secondary underline-offset-4 transition-colors hover:text-white hover:underline"
            href="/#projects-section"
          >
            Project
          </Link>
        </li>
        <li className="list-none py-[0.5rem] text-[1.1rem] text-text-opacity leading-[1.7]">
          <a
            className="pr-[85%] py-[0.5rem] decoration-secondary underline-offset-4 transition-colors hover:text-white hover:underline"
            href="https://blog.juwok.com"
            target="_blank"
            rel="noreferrer"
          >
            Blog
          </a>
        </li>
        <li className="list-none py-[0.5rem] text-[1.1rem] text-text-opacity leading-[1.7]">
          <Link
            className="pr-[85%] py-[0.5rem] decoration-secondary underline-offset-4 transition-colors hover:text-white hover:underline"
            href="/#contact-section"
          >
            Contact
          </Link>
        </li>
      </ul>
    </div>
  );
}

export default function Navbar() {
  const [toggle, setToggle] = useState(false);

  function displayLinks() {
    setToggle((prev) => !prev);
  }

  return (
    <header className="py-3">
      <div className="mx-auto max-w-[90%] min-[1400px]:max-w-[1300px] border-b-2 border-tertiary max-[700px]:border-none">
        <nav className="flex justify-between items-center">
          <Link
            href="/"
            className="text-[1.8rem] font-medium tracking-tight text-text-opacity leading-[1.7] max-[700px]:text-[1rem]"
          >
            Portfolio
          </Link>
          <ul className="flex gap-[3rem] list-none max-[700px]:hidden">
            <li className="text-[0.9rem] text-text-opacity leading-[1.7] before:content-['•'] before:inline-block before:w-[1rem] before:scale-150 before:text-secondary before:font-bold">
              <Link
                className="decoration-secondary underline-offset-4 transition-colors hover:text-white hover:underline"
                href="/#first-page"
              >
                Home
              </Link>
            </li>
            <li className="text-[0.9rem] text-text-opacity leading-[1.7] before:content-['•'] before:inline-block before:w-[1rem] before:scale-150 before:text-secondary before:font-bold">
              <Link
                className="decoration-secondary underline-offset-4 transition-colors hover:text-white hover:underline"
                href="/#projects-section"
              >
                Project
              </Link>
            </li>
            <li className="text-[0.9rem] text-text-opacity leading-[1.7] before:content-['•'] before:inline-block before:w-[1rem] before:scale-150 before:text-secondary before:font-bold">
              <a
                className="decoration-secondary underline-offset-4 transition-colors hover:text-white hover:underline"
                href="https://blog.juwok.com"
                target="_blank"
                rel="noreferrer"
              >
                Blog
              </a>
            </li>
            <li className="text-[0.9rem] text-text-opacity leading-[1.7] before:content-['•'] before:inline-block before:w-[1rem] before:scale-150 before:text-secondary before:font-bold">
              <Link
                className="decoration-secondary underline-offset-4 transition-colors hover:text-white hover:underline"
                href="/#contact-section"
              >
                Contact
              </Link>
            </li>
          </ul>
          <div
            className="hidden py-[0.5rem] cursor-pointer max-[700px]:block"
            onClick={displayLinks}
          >
            <div className="bg-secondary w-[1.5rem] h-[2px] border-none before:content-[''] before:bg-secondary before:w-[1.5rem] before:h-[2px] before:block before:relative before:-top-[6px] before:border-none after:content-[''] after:bg-secondary after:w-[1.5rem] after:h-[2px] after:block after:relative after:top-[4px] after:border-none" />
          </div>
        </nav>
      </div>
      {toggle ? <MobileMenu /> : null}
    </header>
  );
}
