import React from "react";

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
            <li className="link link-hover">About Us</li>
            <li className="link link-hover">Our Mission</li>
            <li className="link link-hover">Contact Sales</li>
          </ul>
        </div>

        <div>
          <h6 className="footer-title mb-3">Services</h6>
          <ul className="space-y-2 text-sm">
            <li className="link link-hover">Products & Services</li>
            <li className="link link-hover">Customer Stories</li>
            <li className="link link-hover">Download Apps</li>
          </ul>
        </div>

        <div>
          <h6 className="footer-title mb-3">Information</h6>
          <ul className="space-y-2 text-sm">
            <li className="link link-hover">Privacy Policy</li>
            <li className="link link-hover">Terms & Conditions</li>
            <li className="link link-hover">Join Us</li>
          </ul>
        </div>

        <div>
          <h6 className="footer-title mb-3">Social Links</h6>
          <ul className="space-y-2 text-sm">
            <li className="link link-hover">@CS — Ticket System</li>
            <li className="link link-hover">@CS — Ticket System</li>
            <li className="link link-hover">@CS — Ticket System</li>
            <li className="link link-hover">support@cst.com</li>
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
