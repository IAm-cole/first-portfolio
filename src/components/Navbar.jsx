/* eslint-disable */

import React from "react";
import { useState } from "react";
import { AiOutlineClose, AiOutlineMenu } from "react-icons/ai";
import { Link, animateScroll as scroll } from "react-scroll";
import { motion } from "motion/react";

const Navbar = () => {
  const [nav, setNav] = useState(false);

  const handleNavToggle = () => {
    setNav(!nav);
  };

  return (
    <>
      <div className={`relative w-screen transition-all`}>
        <div className="bg-gradient-to-r from-blue-200 to-purple-300 fixed top-0 left-0 right-0 flex justify-between items-center text-gray-600 h-16 md:h-20 rounded-md px-6   shadow-md">
          <h1 className="text-lg md:text-2xl  font-bold">IBITAU MICHAEL</h1>

          <ul className="hidden md:flex gap-4 md:text-2xl text-lg font-bold">
            <a href="#about">
              <motion.li
                initial={{ x: -100, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ type: "spring", stiffness: 120 }}
                whileHover={{ scale: 1.5 }}
                whileTap={{ scale: 0.95 }}
              >
                Home
              </motion.li>
            </a>

            <a href="#about">
              <motion.li
                initial={{ x: -100, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.1 }}
              >
                About
              </motion.li>
            </a>
            <a href="#portfolio">
              <motion.li
                initial={{ x: -100, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                Work
              </motion.li>
            </a>
            <a href="#contact">
              <motion.li className="hover:underline cursor-pointer transition-all ease-in-out duration-300">
                Contact
              </motion.li>
            </a>
          </ul>

          <div onClick={handleNavToggle} className="md:hidden">
            {nav ? (
              <AiOutlineClose size={24} className="text-white" />
            ) : (
              <AiOutlineMenu size={24} className="text-white" />
            )}
          </div>

          <div
            className={`fixed left-0 top-0 h-full w-2/5 bg-gray-800 transition-transform duration-300 z-20 ${
              nav ? "translate-x-0" : "-translate-x-full "
            }`}
          >
            {/* inner hamburger */}

            <h1 className="text-2xl  font-extrabold text-white m-4">Welcome</h1>
            <ul className="text-lg font-semibold cursor-pointer">
              <Link
                to="about"
                spy={true}
                smooth={true}
                offset={-70}
                duration={500}
                style={{ color: "#fff", cursor: "pointer" }}
              >
                <a href="#about">
                  <motion.li className="hover:underline text-2xl ml-4 font-semibold  transition-all ease-in-out duration-300">
                    About
                  </motion.li>
                </a>
              </Link>
              <Link
                to="portfolio"
                spy={true}
                smooth={true}
                offset={-70}
                duration={500}
                style={{ margin: "0 10px", color: "#fff", cursor: "pointer" }}
              >
                <a href="#porfolio">
                  <motion.li className=" text-2xl ml-4   font-semibold  transition-all ease-in-out duration-300 hover:underline">
                    Portfolio
                  </motion.li>
                </a>
              </Link>

              <Link
                to="contact"
                spy={true}
                smooth={true}
                offset={-70}
                duration={500}
                style={{ color: "#fff", cursor: "pointer" }}
              >
                <a href="#contact">
                  <li className=" text-2xl ml-4  transition-all ease-in-out hover:underline font-semibold ">
                    Contact
                  </li>
                </a>
              </Link>
            </ul>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
