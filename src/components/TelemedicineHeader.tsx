import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Globe, Menu, X } from "lucide-react";

interface TelemedicineHeaderProps {
  onLanguageChange: (lang: string) => void;
  currentLanguage: string;
}

export const TelemedicineHeader = ({ onLanguageChange, currentLanguage }: TelemedicineHeaderProps) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const languages = [
    { code: 'en', name: 'English', native: 'English' },
    { code: 'hi', name: 'Hindi', native: 'हिंदी' },
    { code: 'te', name: 'Telugu', native: 'తెలుగు' }
  ];

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <header className="bg-white/95 backdrop-blur-sm border-b border-border sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-r from-primary to-primary-light rounded-xl flex items-center justify-center">
              <span className="text-white font-bold text-xl">+</span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground">TeleCare</h1>
              <p className="text-xs text-muted-foreground">Rural Health Solutions</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            <nav className="flex items-center space-x-6">
              <a href="#services" className="text-accessible text-muted-foreground hover:text-primary transition-colors">
                Services
              </a>
              <a href="#about" className="text-accessible text-muted-foreground hover:text-primary transition-colors">
                About
              </a>
              <a href="#contact" className="text-accessible text-muted-foreground hover:text-primary transition-colors">
                Contact
              </a>
            </nav>
            
            {/* Language Selector */}
            <div className="flex items-center space-x-2">
              <Globe className="w-5 h-5 text-muted-foreground" />
              <select 
                value={currentLanguage} 
                onChange={(e) => onLanguageChange(e.target.value)}
                className="bg-transparent text-sm text-muted-foreground cursor-pointer focus:outline-none"
              >
                {languages.map((lang) => (
                  <option key={lang.code} value={lang.code}>
                    {lang.native}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <Button 
            variant="ghost" 
            size="sm" 
            className="md:hidden"
            onClick={toggleMenu}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </Button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-border pt-4">
            <nav className="flex flex-col space-y-3">
              <a href="#services" className="text-accessible text-muted-foreground hover:text-primary transition-colors">
                Services
              </a>
              <a href="#about" className="text-accessible text-muted-foreground hover:text-primary transition-colors">
                About
              </a>
              <a href="#contact" className="text-accessible text-muted-foreground hover:text-primary transition-colors">
                Contact
              </a>
              
              {/* Mobile Language Selector */}
              <div className="flex items-center space-x-2 pt-2">
                <Globe className="w-5 h-5 text-muted-foreground" />
                <select 
                  value={currentLanguage} 
                  onChange={(e) => onLanguageChange(e.target.value)}
                  className="bg-transparent text-sm text-muted-foreground cursor-pointer focus:outline-none"
                >
                  {languages.map((lang) => (
                    <option key={lang.code} value={lang.code}>
                      {lang.native}
                    </option>
                  ))}
                </select>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};