import React, { useEffect, useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import { RiShoppingBag4Fill } from "react-icons/ri";
import { Link, NavLink } from "react-router";

const navItems = [
  { path: "/", label: "Furniture" },
  { path: "/shop", label: "Shop" },
  { path: "/about", label: "About" },
  { path: "/contact", label: "Contact" },
];

const NavItems = ({ handelMenu }) => {
  return (
    <ul className="flex flex-col md:flex-row items-center md:space-x-8   gap-8">
      {navItems.map((item, index) => (
        <li>
          <NavLink
            onClick={handelMenu}
            key={index}
            to={item.path}
            className={({ isActive }) =>
              isActive ? "text-orange-400 font-bold" : "hover:text-orange-400"
            }
          >
            {" "}
            {item.label}
          </NavLink>
        </li>
      ))}
    </ul>
  );
};

const Navbar = () => {
  const [menu, setManu] = useState(false);
  const [scroll, setScroll] = useState(false);

  const handelMenu = () => {
    setManu((prevState) => !prevState);
  };

  useEffect(() => {
    const handelScroll = () => {
      if (window.scrollY > 50) {
        setScroll(true);
      } else {
        setScroll(false);
      }
    };
    window.addEventListener("scroll", handelScroll);
    return () => {
      window.addEventListener("scroll", handelScroll);
    };
  }, []);
  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50  transition duration-300 ease-in-out $ ${scroll ? "bg-white shadow-md  " : "bg-transparent text-white"}`}
    >
      <nav className=" max-w-screen-3xl container mx-auto flex justify-between items-center py-6 px-4">
        {/* logo */}
        <Link to="/">Panto Furniture</Link>
        {/* hamburger menu for mobile */}
        <div
          onClick={handelMenu}
          className="md:hidden text-xl cursor-pointer hover:text-orange-400"
        >
          {menu ? <p>X</p> : <FaBars />}
        </div>
        {/* desktop maeu item */}
        <div className=" hidden md:flex">
          <NavItems />
        </div>
        {/* mobile menu item */}
        <div
          className={`fixed top-0 left-0 w-full h-screen bg-black opacity-80 flex flex-col items-center justify-center space-y-8 text-white transition-transform transform ${menu ? "translate-x-0 " : "-translate-x-full"} md:hidden`}
        >
          <div
            className=" cursor-pointer absolute top-5 right-4 text-xl "
            onClick={handelMenu}
          >
            <FaTimes />
          </div>
          <NavItems handelMenu={handelMenu} />
        </div>
        {/* card item */}
        <div className=" hidden md:block cursor-pointer relative">
          <RiShoppingBag4Fill size={30} />
          <sup className=" absolute top-0 -right-2 w-5 h-5 bg-orange-400 rounded-full flex items-center justify-center text-sm">
            0
          </sup>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
