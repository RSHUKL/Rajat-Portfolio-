import { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Menu, X, Download, Mail } from 'lucide-react';

interface MobileNavProps {
  activeSection: string;
  onSectionChange: (section: string) => void;
}

export function MobileNav({ activeSection, onSectionChange }: MobileNavProps) {
  const [isOpen, setIsOpen] = useState(false);

  // Close menu when section changes
  useEffect(() => {
    setIsOpen(false);
  }, [activeSection]);

  const toggleMenu = () => setIsOpen(!isOpen);

  const menuItems = ["hero", "about", "skills", "experience", "projects", "contact"];

  return (
    <div className="md:hidden">
      {/* Mobile Menu Button */}
      <button
        onClick={toggleMenu}
        className="p-2 hover:bg-primary/10 rounded-lg transition-colors"
        aria-label="Toggle menu"
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div className="fixed inset-x-0 top-[4rem] bg-background/95 backdrop-blur-md border-b border-glass-border p-4 space-y-2 shadow-lg">
          {menuItems.map((section) => (
            <button
              key={section}
              onClick={() => onSectionChange(section)}
              className={`block w-full text-left px-4 py-2 text-sm hover:bg-primary/10 rounded-lg capitalize ${
                activeSection === section 
                  ? "text-primary bg-primary/5" 
                  : "text-muted-foreground"
              }`}
            >
              {section}
            </button>
          ))}
          
          <div className="pt-4 grid grid-cols-2 gap-3">
            <Button variant="outline" size="sm" className="w-full">
              <Download className="mr-2 h-4 w-4" />
              Resume
            </Button>
            <Button variant="default" size="sm" className="w-full">
              <Mail className="mr-2 h-4 w-4" />
              Contact
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}