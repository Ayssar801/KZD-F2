import { useState } from 'react';

function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <div className="page-width header-inner">
        <a className="brand" href="#home" onClick={closeMenu}>Florist</a>
        <button
          className={`menu-toggle${menuOpen ? ' is-open' : ''}`}
          type="button"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls="site-navigation"
          onClick={() => setMenuOpen(open => !open)}
        >
          <span />
          <span />
          <span />
        </button>
        <nav
          className={`site-nav${menuOpen ? ' is-open' : ''}`}
          id="site-navigation"
          aria-label="Main navigation"
        >
          <a href="#home" onClick={closeMenu}>Home</a>
          <a href="#category-roses" onClick={closeMenu}>Roses</a>
          <a href="#category-bouquets" onClick={closeMenu}>Bouquets</a>
          <a href="#category-plants" onClick={closeMenu}>Plants</a>
          <a href="#category-gifts" onClick={closeMenu}>Gifts</a>
          <a href="#animals" onClick={closeMenu}>Dieren</a>
          <a href="#visit" onClick={closeMenu}>Location</a>
        </nav>
      </div>
    </header>
  );
}

export default SiteHeader;
