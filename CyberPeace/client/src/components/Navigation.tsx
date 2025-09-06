import { useState } from "react";
import { Link, useLocation } from "wouter";

const Navigation = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [location] = useLocation();

  const navItems = [
    { path: "/", label: "Home", testId: "nav-home" },
    { path: "/article", label: "Feature Article", testId: "nav-article" },
    { path: "/advice", label: "Advice Column", testId: "nav-advice" },
    { path: "/creative", label: "Creative Corner", testId: "nav-creative" },
    { path: "/reflection", label: "Reflection", testId: "nav-reflection" },
    { path: "/resources", label: "Resources", testId: "nav-resources" },
  ];

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const isActive = (path: string) => {
    return location === path;
  };

  return (
    <header className="bg-card shadow-lg sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-3" data-testid="logo-link">
            <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
              <i className="fas fa-shield-alt text-primary-foreground text-lg"></i>
            </div>
            <h1 className="text-2xl font-bold text-primary">Digital Guardians</h1>
          </Link>
          
          <nav className="hidden md:flex space-x-2">
            {navItems.map((item) => (
              <Link key={item.path} href={item.path}>
                <button 
                  className={`px-4 py-2 rounded-lg font-medium transition-colors hover:bg-muted ${
                    isActive(item.path) 
                      ? "bg-primary text-primary-foreground" 
                      : "text-foreground"
                  }`}
                  data-testid={item.testId}
                >
                  {item.label}
                </button>
              </Link>
            ))}
          </nav>
          
          <button 
            className="md:hidden p-2" 
            onClick={toggleMobileMenu}
            data-testid="mobile-menu-button"
          >
            <i className="fas fa-bars text-xl"></i>
          </button>
        </div>
        
        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <nav className="md:hidden mt-4 space-y-2" data-testid="mobile-nav">
            {navItems.map((item) => (
              <Link key={item.path} href={item.path}>
                <button 
                  className={`w-full text-left px-4 py-2 rounded-lg font-medium transition-colors hover:bg-muted ${
                    isActive(item.path) 
                      ? "bg-primary text-primary-foreground" 
                      : "text-foreground"
                  }`}
                  onClick={() => setIsMobileMenuOpen(false)}
                  data-testid={`mobile-${item.testId}`}
                >
                  {item.label}
                </button>
              </Link>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
};

export default Navigation;
