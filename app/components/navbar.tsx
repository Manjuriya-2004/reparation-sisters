
// "use client";

// import { useState } from "react";
// import Link from "next/link";
// import {
//   Menu,
//   X,
//   ChevronDown,
// } from "lucide-react";

// export default function Navbar() {
//   const [menuOpen, setMenuOpen] = useState(false);
//   const [aboutOpen, setAboutOpen] = useState(false);

//   const closeMenu = () => {
//     setMenuOpen(false);
//     setAboutOpen(false);
//   };

//   return (
//     <header className="header">
//       <nav className="navbar">

//         {/* LOGO */}
//         <Link href="/" className="brand" onClick={closeMenu}>
//           <img src="/images/logo.png" alt="Institute Logo" />

//           <div className="brand-text">
//             <h2>REPARATION SISTERS</h2>
//             <h3>OF THE IMMACULATE HEART OF MARY</h3>
//           </div>
//         </Link>

//         {/* MOBILE MENU BUTTON */}
//         <button
//           className="mobile-menu-btn"
//           onClick={() => setMenuOpen(!menuOpen)}
//           aria-label="Toggle menu"
//         >
//           {menuOpen ? <X size={24} /> : <Menu size={24} />}
//         </button>

//         {/* MENU */}
//         <div className={`nav-links ${menuOpen ? "nav-active" : ""}`}>

//           {/* HOME */}
//           <Link
//             href="/"
//             className="nav-link"
//             onClick={closeMenu}
//           >
//             <span>Home</span>
//           </Link>

//           {/* ABOUT */}
//           <div className="about-dropdown-wrapper">

//             <button
//               className="nav-link about-btn"
//               onClick={() => setAboutOpen(!aboutOpen)}
//               type="button"
//             >
//               <span>About Us</span>

//               <ChevronDown
//                 size={16}
//                 className={aboutOpen ? "rotate-icon" : ""}
//               />
//             </button>

//             <div
//               className={`about-dropdown ${
//                 aboutOpen ? "dropdown-active" : ""
//               }`}
//             >

//               <Link href="/about#charism" onClick={closeMenu}>
//                 Our Charism
//               </Link>

//               <Link href="/about#history" onClick={closeMenu}>
//                 History
//               </Link>

//               <Link href="/about#prayer" onClick={closeMenu}>
//                 Prayer
//               </Link>

//               <Link href="/about#penance" onClick={closeMenu}>
//                 Life of Penance
//               </Link>

//               <Link href="/about#work" onClick={closeMenu}>
//                 Manual Work
//               </Link>

//               <Link href="/about#vocation" onClick={closeMenu}>
//                 Vocation
//               </Link>

//             </div>

//           </div>

//           {/* SUPPORT */}
//           <Link
//             href="/support"
//             className="nav-link"
//             onClick={closeMenu}
//           >
//             <span>Support Us</span>
//           </Link>

//           {/* CONTACT */}
//           <Link
//             href="/contact"
//             className="nav-link"
//             onClick={closeMenu}
//           >
//             <span>Contact Us</span>
//           </Link>

//         </div>

//       </nav>
//     </header>
//   );
// }




"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, ChevronDown } from "lucide-react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
    setAboutOpen(false);
  };

  return (
    <header className="header">
      <nav className="navbar">

        {/* LOGO */}
        <Link href="/" className="brand" onClick={closeMenu}>
          <img src="/images/logo.png" alt="Institute Logo" />
          <div className="brand-text">
            <h2>REPARATION SISTERS</h2>
            <h3>OF THE IMMACULATE HEART OF MARY</h3>
          </div>
        </Link>

        {/* MOBILE MENU */}
        <button
          className="mobile-menu-btn"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* NAVIGATION */}
        <div className={`nav-links ${menuOpen ? "nav-active" : ""}`}>

          <Link href="/" className="nav-link" onClick={closeMenu}>
            <span>Home</span>
          </Link>

          {/* ABOUT DROPDOWN */}
          <div className="about-dropdown-wrapper">

            <button
              className="nav-link about-btn"
              onClick={() => setAboutOpen(!aboutOpen)}
              type="button"
            >
              <span>About Us</span>
              <ChevronDown
                size={16}
                className={aboutOpen ? "rotate-icon" : ""}
              />
            </button>

            <div
              className={`about-dropdown ${
                aboutOpen ? "dropdown-active" : ""
              }`}
            >
              <Link href="/about/charism" onClick={closeMenu}>
                Our Charism
              </Link>

              <Link href="/about/history" onClick={closeMenu}>
                History
              </Link>

              <Link href="/about/prayer" onClick={closeMenu}>
                Prayer
              </Link>

              <Link href="/about/life-of-penance" onClick={closeMenu}>
                Life of Penance
              </Link>

              <Link href="/about/manual-work" onClick={closeMenu}>
                Manual Work
              </Link>

              <Link href="/about/vocation" onClick={closeMenu}>
                Vocation
              </Link>
            </div>
          </div>

          <Link href="/support" className="nav-link" onClick={closeMenu}>
            <span>Support Us</span>
          </Link>

          <Link href="/contact" className="nav-link" onClick={closeMenu}>
            <span>Contact Us</span>
          </Link>

        </div>
      </nav>
    </header>
  );
}
