import { useState } from "react";
import { Link, useLocation } from "react-router";
import { ChevronDown, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface NavItem {
  label: string;
  path?: string;
  children?: { label: string; path: string }[];
}

const navItems: NavItem[] = [
  { label: "Home", path: "/" },
  {
    label: "Technologies",
    children: [
      { label: "Cloud Modernization", path: "/technologies/cloud-modernization" },
      { label: "Data and AI", path: "/technologies/data-ai" },
      { label: "Cyber Security", path: "/technologies/cyber-security" },
    ],
  },
  {
    label: "Managed IT Services",
    children: [
      { label: "Infrastructure Ops", path: "/managed-it/infrastructure-ops" },
      { label: "Application Services", path: "/managed-it/application-services" },
      { label: "Support Services", path: "/managed-it/support-services" },
    ],
  },
  {
    label: "Workforce Solution",
    children: [
      { label: "Talent Strategy", path: "/workforce/talent-strategy" },
      { label: "Learning and Development", path: "/workforce/learning-development" },
      { label: "Digital Workplace", path: "/workforce/digital-workplace" },
    ],
  },
  {
    label: "Industries",
    children: [
      { label: "Banking", path: "/industries/banking" },
      { label: "Health", path: "/industries/health" },
      { label: "Retail", path: "/industries/retail" },
    ],
  },
  {
    label: "Division",
    children: [
      { label: "Strategy and Consulting", path: "/divisions/strategy-consulting" },
      { label: "Technology", path: "/divisions/technology" },
      { label: "Operations", path: "/divisions/operations" },
    ],
  },
  {
    label: "Company",
    children: [
      { label: "About Us", path: "/company/about-us" },
      { label: "Careers", path: "/company/careers" },
      { label: "Contact", path: "/company/contact" },
    ],
  },
];

export function Navbar() {
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  // Check if any child route is active
  const isParentActive = (item: NavItem) => {
    if (item.children) {
      return item.children.some(child => location.pathname === child.path);
    }
    return false;
  };

  // Close dropdown when clicking on a link
  const handleDropdownLinkClick = () => {
    setOpenDropdown(null);
  };

  return (
    <>
      <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-lg border-b border-gray-200 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-2 group">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="text-2xl font-bold bg-gradient-to-r from-[#099ef4] to-[#0a0335] bg-clip-text text-transparent"
                style={{ filter: 'brightness(1.15)' }}
              >
                TARS
              </motion.div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-1">
              {navItems.map((item) => {
                const isActive = item.path ? location.pathname === item.path : isParentActive(item);
                
                return (
                  <div
                    key={item.label}
                    className="relative"
                    onMouseEnter={() => item.children && setOpenDropdown(item.label)}
                    onMouseLeave={() => setOpenDropdown(null)}
                  >
                    {item.path ? (
                      <Link
                        to={item.path}
                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                          isActive
                            ? "text-[#099ef4] bg-[#099ef4]/10 shadow-sm"
                            : "text-[#010c36] hover:text-[#099ef4] hover:bg-gray-100"
                        }`}
                      >
                        {item.label}
                      </Link>
                    ) : (
                      <button 
                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 flex items-center space-x-1 ${
                          isActive
                            ? "text-[#099ef4] bg-[#099ef4]/10 shadow-sm"
                            : "text-[#010c36] hover:text-[#099ef4] hover:bg-gray-100"
                        }`}
                      >
                        <span>{item.label}</span>
                        <motion.div
                          animate={{ rotate: openDropdown === item.label ? 180 : 0 }}
                          transition={{ duration: 0.3 }}
                        >
                          <ChevronDown className="w-4 h-4" />
                        </motion.div>
                      </button>
                    )}

                    {/* Dropdown */}
                    <AnimatePresence>
                      {item.children && openDropdown === item.label && (
                        <motion.div
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          transition={{ duration: 0.2 }}
                          className="absolute left-0 mt-1 w-56 bg-white/98 backdrop-blur-lg rounded-xl shadow-2xl border border-[#099ef4]/20 overflow-hidden"
                        >
                          {item.children.map((child, idx) => (
                            <motion.div
                              key={child.path}
                              initial={{ opacity: 0, x: -20 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: idx * 0.05 }}
                            >
                              <Link
                                to={child.path}
                                onClick={handleDropdownLinkClick}
                                className={`block px-4 py-3 text-sm transition-all duration-300 border-b border-gray-100 last:border-0 ${
                                  location.pathname === child.path
                                    ? "text-[#099ef4] bg-[#099ef4]/10 font-medium"
                                    : "text-[#010c36] hover:text-[#099ef4] hover:bg-gray-50"
                                }`}
                              >
                                {child.label}
                              </Link>
                            </motion.div>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg text-[#010c36] hover:text-[#099ef4] hover:bg-gray-100 transition-all duration-300"
            >
              <motion.div
                animate={{ rotate: mobileMenuOpen ? 90 : 0 }}
                transition={{ duration: 0.3 }}
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </motion.div>
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden bg-white/98 backdrop-blur-lg border-t border-gray-200"
          >
            <div className="px-4 py-4 space-y-2 max-h-[calc(100vh-4rem)] overflow-y-auto">
              {navItems.map((item) => {
                const isActive = item.path ? location.pathname === item.path : isParentActive(item);
                
                return (
                  <div key={item.label}>
                    {item.path ? (
                      <Link
                        to={item.path}
                        onClick={() => setMobileMenuOpen(false)}
                        className={`block px-4 py-2 rounded-lg transition-all duration-300 ${
                          isActive
                            ? "text-[#099ef4] bg-[#099ef4]/10 font-medium"
                            : "text-[#010c36] hover:text-[#099ef4] hover:bg-gray-100"
                        }`}
                      >
                        {item.label}
                      </Link>
                    ) : (
                      <>
                        <div className={`px-4 py-2 font-medium ${
                          isActive ? "text-[#099ef4]" : "text-[#099ef4]/80"
                        }`}>
                          {item.label}
                        </div>
                        {item.children?.map((child) => (
                          <Link
                            key={child.path}
                            to={child.path}
                            onClick={() => setMobileMenuOpen(false)}
                            className={`block pl-8 pr-4 py-2 text-sm rounded-lg transition-all duration-300 ${
                              location.pathname === child.path
                                ? "text-[#099ef4] bg-[#099ef4]/10 font-medium"
                                : "text-[#010c36] hover:text-[#099ef4] hover:bg-gray-100"
                            }`}
                          >
                            {child.label}
                          </Link>
                        ))}
                      </>
                    )}
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
