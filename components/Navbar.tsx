"use client";

import Image from "next/image";
import { navLinks } from "../constants/index";

const Navbar = () => {
  return (
    <header>
      <nav className="flex justify-between items-center">
        <Image
          src={"/logo.svg"}
          alt="logo"
          height={300}
          width={300}
          className="h-8 w-8"
        />
        <ul className="flex gap-5">
          {navLinks.map(({ lable }) => (
            <li key={lable}>
              <a href={lable}>{lable}</a>
            </li>
          ))}
        </ul>

        <div className="flex justify-center items-center">
          <button>
            <Image
              src={"/cart.svg"}
              alt="logo"
              height={300}
              width={300}
              className="h-8 w-8"
            />
          </button>
          <button>
            <Image
              src={"/search.svg"}
              alt="logo"
              height={300}
              width={300}
              className="h-8 w-8"
            />
          </button>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
