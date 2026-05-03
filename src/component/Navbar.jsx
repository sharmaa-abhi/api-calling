import React from "react";

export const Navbar = ({
  brand = "ReactGetData",
  links = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
}) => {
  return (
    <nav className="navbar bg-gray-800 text-[#fffaf0] p-4 flex justify-between items-center">
      <div className="navbar__brand ">{brand}</div>

      <ul className="navbar__links flex gap-4 justify-center">
        {links.map((link) => (
          <li key={link.label}>
            <a href={link.href}>{link.label}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
};
