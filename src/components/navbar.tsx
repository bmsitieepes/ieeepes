
import { useEffect, useState } from 'react';
import '../css/navbar.css';
import mainLogo from '../../public/Group_2_2x-removebg-preview.png';

const Navbar = () => {
  // State to track the currently active section in the viewport
  const [activeSection, setActiveSection] = useState('hero');
  // State to manage the visibility of the mobile menu
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  // This is for development purposes and can be removed in production.
  useEffect(() => { console.log('Active section:', activeSection); }, [activeSection]);

  // This effect handles scroll-spying to highlight the active navigation link
  // and applies a 'scrolled' class to the navbar when the user scrolls down.
  useEffect(() => {
    const handleScroll = () => {
      const navbar = document.querySelector('.navbar') as HTMLElement;
      if (window.scrollY > 50) {
        navbar?.classList.add('scrolled');
      } else {
        navbar?.classList.remove('scrolled');
      }

      // If at the very top of the page, force 'hero' as the active section.
      if (window.scrollY === 0) {
        setActiveSection('hero');
        return;
      }

      // Determine the active section by finding the one most visible in the viewport.
      const sections = document.querySelectorAll('section[id]');
      const navbarHeight = navbar?.offsetHeight || 0;
      let activeId = 'hero';
      let maxVisible = -Infinity;

      sections.forEach(section => {
        const sectionEl = section as HTMLElement;
        const rect = sectionEl.getBoundingClientRect();
        const sectionMid = rect.top + rect.height / 2;
        // The section whose midpoint is closest to the top of the viewport is considered active.
        if (sectionMid - navbarHeight < window.innerHeight / 2 && sectionMid > maxVisible) {
          maxVisible = sectionMid;
          activeId = section.getAttribute('id') || '';
        }
      });
      setActiveSection(activeId);
    };


    window.addEventListener('scroll', handleScroll);
    // Clean up the event listener when the component unmounts.
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Scrolls to a specific section on the page with a smooth animation.
  // It also accounts for the height of the navbar to ensure the section is correctly positioned.
  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    e.preventDefault();
    // Close the mobile menu after a link is clicked.
    setIsMobileMenuOpen(false);

    // Special case for the 'hero' section to scroll to the top of the page.
    if (sectionId === 'hero') {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
      return;
    }

    const element = document.getElementById(sectionId);
    if (!element) return;

    // Calculate the position to scroll to, offsetting by the navbar's height.
    const navbar = document.querySelector('.navbar') as HTMLElement;
    const navbarHeight = navbar?.offsetHeight || 0;
    const elementPosition = element.offsetTop - navbarHeight;

    window.scrollTo({
      top: elementPosition,
      behavior: 'smooth'
    });
  };

  // Defines the navigation items to be displayed in the navbar.
  const navItems = [
    { id: 'hero', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'activities', label: 'Activities' },
    { id: 'team', label: 'Team' }
  ];

  return (
    <nav className="navbar">
      <div className="nav-container">
        <div className="navbar-brand">
          
          <a 
            href="#hero"
            className="brand-text"
            onClick={(e) => scrollToSection(e, 'hero')}
            style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textDecoration: 'none' }}
          >
            <img 
              src={mainLogo} 
              alt="Main Logo" 
              className="navbar-logo" 
              style={{ width: 'auto', background: 'transparent' }}
            />
          </a>
        </div>

        <button 
          className={`mobile-menu-button ${isMobileMenuOpen ? 'active' : ''}`}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <div className={`nav-menu ${isMobileMenuOpen ? 'active' : ''}`} style={{listStyle: 'none', margin: 0, padding: 0}}>
          {navItems.map(({ id, label }) => (
            <a
              key={id}
              href={`#${id}`}
              className={`nav-link ${activeSection === id ? 'active' : ''}`}
              onClick={(e) => scrollToSection(e, id)}
              style={{listStyle: 'none'}}
            >
              {label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
