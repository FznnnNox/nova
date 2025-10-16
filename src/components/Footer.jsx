import React from 'react'

const Footer = () => {
  return (
    <div>
        <footer className="bg-gradient-to-br from-[#0d1025] via-[#1a093d]/90 to-[#023e58]/80 text-gray-300 py-16 px-6 md:px-20 mt-20">
      <div className="grid grid-cols-1 md:grid-cols-5 gap-10 border-b border-gray-700 pb-10">
        {/* Column 1 - Brand */}
        <div className="md:col-span-1">
          <h2 className="text-2xl font-bold mb-3 text-white">NOVA</h2>
          <p className="text-gray-400 text-sm leading-relaxed">
            The ultimate platform for building next-generation applications.
          </p>
        </div>

        {/* Column 2 - Product */}
        <div>
          <h3 className="text-white font-semibold mb-3">PRODUCT</h3>
          <ul className="space-y-2 text-gray-400 text-sm">
            <li><a href="#" className="hover:text-white transition">Features</a></li>
            <li><a href="#" className="hover:text-white transition">Pricing</a></li>
            <li><a href="#" className="hover:text-white transition">Case Studies</a></li>
            <li><a href="#" className="hover:text-white transition">Integrations</a></li>
            <li><a href="#" className="hover:text-white transition">Documentation</a></li>
          </ul>
        </div>

        {/* Column 3 - Company */}
        <div>
          <h3 className="text-white font-semibold mb-3">COMPANY</h3>
          <ul className="space-y-2 text-gray-400 text-sm">
            <li><a href="#" className="hover:text-white transition">About Us</a></li>
            <li><a href="#" className="hover:text-white transition">Blog</a></li>
            <li><a href="#" className="hover:text-white transition">Careers</a></li>
            <li><a href="#" className="hover:text-white transition">Contact</a></li>
          </ul>
        </div>

        {/* Column 4 - Support */}
        <div>
          <h3 className="text-white font-semibold mb-3">SUPPORT</h3>
          <ul className="space-y-2 text-gray-400 text-sm">
            <li><a href="#" className="hover:text-white transition">FAQ</a></li>
            <li><a href="#" className="hover:text-white transition">Help Center</a></li>
            <li><a href="#" className="hover:text-white transition">Status</a></li>
          </ul>
        </div>

        {/* Column 5 - Legal */}
        <div>
          <h3 className="text-white font-semibold mb-3">LEGAL</h3>
          <ul className="space-y-2 text-gray-400 text-sm">
            <li><a href="#" className="hover:text-white transition">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-white transition">Terms of Service</a></li>
          </ul>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="flex flex-col md:flex-row justify-between items-center mt-10 text-gray-500 text-sm space-y-4 md:space-y-0">
        <p>© 2025 Nova Inc. All rights reserved.</p>
        <div className="flex space-x-5">
          <a href="#" className="hover:text-white transition">
            <i className="fab fa-facebook-f"></i>
          </a>
          <a href="#" className="hover:text-white transition">
            <i className="fab fa-twitter"></i>
          </a>
          <a href="#" className="hover:text-white transition">
            <i className="fab fa-github"></i>
          </a>
        </div>
      </div>
    </footer>
    </div>
  )
}

export default Footer
