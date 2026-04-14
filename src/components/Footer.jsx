import React from "react";

export default function Footer() {
  return (
    <footer className="bg-[#3a3232] text-white mt-10 py-10 fade-in">

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-10">
        
        {/* About */}
        <div>
          <img src="/kitlogo.png" className="h-16 mb-3" />
          <h3 className="font-bold text-lg">KITCOEK</h3>
          <p className="text-sm mt-2 leading-relaxed">
            An institute established in 1983, KIT (Empowered Autonomous)  
            reflects the vision of leading industrialists and educationalists.
          </p>
        </div>

        {/* About Links */}
        <div>
          <h3 className="font-bold text-lg mb-3">ABOUT</h3>
          <ul className="space-y-2 text-sm">
            <li>About KITCoEK</li>
            <li>Founder Trustees</li>
            <li>Board Of Directors</li>
            <li>IQAC</li>
          </ul>
        </div>

        {/* Useful */}
        <div>
          <h3 className="font-bold text-lg mb-3">USEFUL LINKS</h3>
          <ul className="space-y-2 text-sm">
            <li>Notice</li>
            <li>E-Cell</li>
            <li>Alumni</li>
            <li>Admission Enquiry</li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="font-bold text-lg mb-3">CONTACT</h3>
          <ul className="space-y-2 text-sm">
            <li>R.S. No. 199B/1-3, Gokul - Shirgoan,<br />Kolhapur - 416 234</li>
            <li>info@kitcoek.in</li>
            <li>📞 +917769001199</li>
            <li>📱 +919168781199</li>
          </ul>
        </div>

      </div>

      <div className="text-center text-xs text-gray-300 mt-10">
        © {new Date().getFullYear()} KITCOEK Alumni Network – All Rights Reserved.
      </div>
    </footer>
  );
}
