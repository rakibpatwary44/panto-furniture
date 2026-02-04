import React from "react";
import { FaFacebookF, FaInstagram, FaTwitter } from "react-icons/fa";
import { Link, Links } from "react-router";

const Footer = () => {
  return (
    <section className="bg-yellow-100 text-black dark:bg-gray-700 dark:text-white  px-8 my-1 pt-4">
      <div className="max-w-screen-3xl container mx-auto py-6 px-4 grid grid-cols-1 md:grid-cols-5 sm:grid-cols-2 gap-8 px-8">
        <div className="md:col-span-2">
          <h2 className="text-2xl font-bold mb-4">
            <Link to="/">Panto</Link>
          </h2>
          <p className="text-lg text-gray-600  mr-10">
            The advantage of hiring a workspace with us is that givees you
            comfortable service and all-around facilities.
          </p>
        </div>
        <div>
          <h2 className="font-semibold text-amber-500 mb-4">Services</h2>
          <ul className="space-y-2">
            <li>
              <Link to="/">Email Marketing </Link>
            </li>
            <li>
              <Link to="/">Campaigns </Link>
            </li>
            <li>
              <Link to="/">Branding </Link>
            </li>
          </ul>
        </div>
        <div>
          <h2 className="font-semibold text-amber-500 mb-4">Furniture</h2>
          <ul className="space-y-2">
            <li>
              <Link to="/">Beds</Link>
            </li>
            <li>
              <Link to="/">Chair</Link>
            </li>
            <li>
              <Link to="/">All</Link>
            </li>
          </ul>
        </div>
        <div>
          <h2 className="font-semibold text-amber-500 mb-4">Follow Us</h2>
          <ul className="space-y-2 ">
            <li>
              <Link
                to="/"
                className="hover:text-amber-500 flex items-center space-x-2"
              >
                <FaFacebookF /> <span>Facebook</span>
              </Link>
            </li>
            <li>
              <Link
                to="/"
                className="hover:text-amber-500 flex items-center space-x-2"
              >
                <FaInstagram />
                <span>Instagram</span>{" "}
              </Link>
            </li>
            <li>
              <Link
                to="/"
                className="hover:text-amber-500 flex items-center space-x-2"
              >
                {" "}
                <FaTwitter /> <span>Twitter</span>{" "}
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="max-w-screen-3xl container mx-auto py-6 px-4 flex flex-col sm:flex-row sm:justify-between sm:items-center sm:text-center gap-4 text-left text-black dark:bg-gray-800 dark:text-white border-t border-gray-700 pt-4 ">
        <p>
          Copyright &copy; {new Date().getFullYear()}{" "}
          <span className="text-amber-500 hover:text-blue-700">
            Raku Patwary
          </span>{" "}
        </p>
        <div className="flex items-center gap-4">
          <Link to="/">Terms & Conditions</Link>
          <Link to="/">Privacy Policy</Link>
        </div>
      </div>
    </section>
  );
};

export default Footer;
