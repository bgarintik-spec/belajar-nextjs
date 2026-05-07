import React from "react";
import Link from "next/link";
import Image from "next/image";
import ThemeSwitcher from "./ThemeSwitcher";

function Header() {
  return (
    <header className="header">
      <nav>
        <div className="logo">
          <Link href="/">
            <Image
              src="https://static.wikia.nocookie.net/houkai-star-rail/images/2/2b/Icon_Elation_Boost.png/revision/latest?cb=20260214160458"
              alt="logo"
              width={50}
              height={50}
            />
          </Link>
        </div>
        <div className="nav-links">
          <Link href="/">Home</Link>
          <Link href="/posts">Posts</Link>
          <Link href="/about">About</Link>
        </div>
        <ThemeSwitcher />
      </nav>
    </header>
  );
}

export default Header;
