import React from "react";
import { FaFacebook, FaTwitter, FaLinkedin, FaEnvelope } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-neutral text-neutral-content mt-[80px]">
      <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
        <div>
          <h1 className="font-bold text-lg mb-3">CS — Ticket System</h1>
          <p className="text-sm leading-relaxed">
            CS Ticket System helps businesses manage customer support requests
            efficiently. Track issues, assign tasks, and resolve tickets faster
            with a streamlined workflow designed for teams of all sizes.
          </p>
        </div>

        <div>
          <h6 className="footer-title mb-3">Company</h6>
          <ul className="space-y-2 text-sm">
            <li>About Us</li>
            <li>Our Mission</li>
            <li>Contact Sales</li>
          </ul>
        </div>

        <div>
          <h6 className="footer-title mb-3">Services</h6>
          <ul className="space-y-2 text-sm">
            <li>Products & Services</li>
            <li>Customer Stories</li>
            <li>Download Apps</li>
          </ul>
        </div>

        <div>
          <h6 className="footer-title mb-3">Information</h6>
          <ul className="space-y-2 text-sm">
            <li>Privacy Policy</li>
            <li>Terms & Conditions</li>
            <li>Join Us</li>
          </ul>
        </div>

        <div>
          <h6 className="footer-title mb-3">Social Links</h6>
          <ul className="space-y-2 text-sm">
            <li className="flex items-center gap-2">
              <FaFacebook className="text-blue-600" /> @CS — Ticket System
            </li>
            <li className="flex items-center gap-2">
              <FaTwitter className="text-sky-500" /> @CS — Ticket System
            </li>
            <li className="flex items-center gap-2">
              <FaLinkedin className="text-blue-700" /> @CS — Ticket System
            </li>
            <li className="flex items-center gap-2">
              <FaEnvelope className="text-red-500" /> support@cst.com
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-gray-700">
        <div className="text-center py-4 text-xs sm:text-sm">
          © {new Date().getFullYear()} CS — Ticket System. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
