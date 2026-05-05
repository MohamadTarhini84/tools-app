// import { useState } from 'react';
// import { NavLink } from 'react-router-dom';

// const imgArrowRight =
//   'https://www.figma.com/api/mcp/asset/0c894be5-8459-4cc9-bccd-0cd393a66956';

// const navLinks: { name: string; to: string }[] = [
//   { name: 'About', to: '/about' },
//   { name: 'Tools', to: '/tools' },
//   { name: 'Pricing', to: '/pricing' },
//   { name: 'Contact', to: '/contact' },
//   { name: 'Blog', to: '/blog' },
// ];

// export default function NavBar() {
//   const [isOpen, setIsOpen] = useState(false);

//   return (
//     <nav className="bg-slate-900 text-white sticky top-0 z-50 w-full">
//       <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
//         {/* Logo */}
//       <div className="text-white font-bold w-full h-full relative" style={{ fontSize: "xx-large" }}>palm ui
//         <NavLink key={"home"} to={""} className={"absolute block"} style={{ inset: 0 }} />  
//         </div>

//         {/* Desktop nav links */}
//         <div className="hidden items-center gap-8 md:flex">
//           {navLinks.map(({ name, to }) => (
//             <NavLink
//               key={to}
//               to={to}
//               className={({ isActive }) =>
//                 `inline-flex items-center text-sm font-medium no-underline hover:no-underline transition-colors ${
//                   isActive ? '!text-cyan-400' : '!text-gray-100 hover:!text-gray-300'
//                 }`
//               }
//             >
//               {name}
//             </NavLink>
//           ))}
//         </div>

//         {/* Desktop CTA */}
//         <div className="hidden md:flex">
//           <button className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-medium text-black transition-colors hover:bg-gray-100">
//             Log In
//             <img
//               alt="Arrow"
//               src={imgArrowRight}
//               width="20"
//               height="15"
//               className="ml-1"
//             />
//           </button>
//         </div>

//         {/* Mobile menu button */}
//         <div className="flex items-center md:hidden">
//           <button
//             type="button"
//             className="inline-flex items-center justify-center rounded-md p-2 text-gray-200 hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:ring-offset-2 focus:ring-offset-slate-900"
//             aria-controls="mobile-nav"
//             aria-expanded={isOpen}
//             onClick={() => setIsOpen((prev) => !prev)}
//           >
//             <span className="sr-only">Open main menu</span>
//             <svg
//               className={`h-6 w-6 ${isOpen ? 'hidden' : 'block'}`}
//               xmlns="http://www.w3.org/2000/svg"
//               fill="none"
//               viewBox="0 0 24 24"
//               stroke="currentColor"
//             >
//               <path
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 strokeWidth={1.5}
//                 d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
//               />
//             </svg>
//             <svg
//               className={`h-6 w-6 ${isOpen ? 'block' : 'hidden'}`}
//               xmlns="http://www.w3.org/2000/svg"
//               fill="none"
//               viewBox="0 0 24 24"
//               stroke="currentColor"
//             >
//               <path
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 strokeWidth={1.5}
//                 d="M6 18L18 6M6 6l12 12"
//               />
//             </svg>
//           </button>
//         </div>
//       </div>

//       {/* Mobile menu panel */}
//       <div
//         id="mobile-nav"
//         className={`md:hidden border-t border-slate-800 bg-slate-900 transition-[max-height,opacity] duration-200 ease-out ${
//           isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
//         }`}
//       >
//         <div className="space-y-1 px-4 pb-4 pt-2">
//           {navLinks.map(({ name, to }) => (
//             <NavLink
//               key={to}
//               to={to}
//               className={({ isActive }) =>
//                 `block rounded-md px-3 py-2 text-sm font-medium no-underline hover:no-underline transition-colors hover:bg-slate-800 ${
//                   isActive ? '!text-cyan-400' : '!text-gray-100'
//                 }`
//               }
//               onClick={() => setIsOpen(false)}
//             >
//               {name}
//             </NavLink>
//           ))}

//           <button className="mt-2 flex w-full items-center justify-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-medium text-black transition-colors hover:bg-gray-100">
//             Log In
//             <img
//               alt="Arrow"
//               src={imgArrowRight}
//               width="20"
//               height="15"
//               className="ml-1"
//             />
//           </button>
//         </div>
//       </div>
//     </nav>
//   );
// }

import React, { useState } from 'react';

interface NavItem {
  label: string;
  href: string;
}

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const items: NavItem[] = [
    { label: 'Home', href: '#' },
    { label: 'About', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <a href="#" className="text-xl font-bold text-blue-600">
            Logo
          </a>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8">
            {items.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-gray-700 hover:text-blue-600 transition-colors"
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* Mobile Button */}
          <button
            className="md:hidden p-2 text-gray-700"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? '✕' : '☰'}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4">
            {items.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="block py-2 text-gray-700 hover:text-blue-600"
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;