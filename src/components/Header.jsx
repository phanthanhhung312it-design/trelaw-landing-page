import { useState } from 'react';
import { Icon } from './Icon';

export default function Header({ brand, activePage, theme, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <div className="container header-inner">
        <a
          className="brand"
          href="#top"
          aria-label={`${brand.name} - Trang chủ`}
          onClick={closeMenu}
        >
          <span className="brand-mark" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
          <span className="brand-copy">
            <strong>{brand.name}</strong>
            <small>Law firm &amp; consulting</small>
          </span>
        </a>
        <button
          className="theme-toggle"
          type="button"
          aria-label={`Chuyển sang chế độ ${theme === 'light' ? 'tối' : 'sáng'}`}
          title={`Chuyển sang chế độ ${theme === 'light' ? 'tối' : 'sáng'}`}
          onClick={onToggleTheme}
        >
          <Icon name={theme === 'light' ? 'sun' : 'moon'} size={19} />
        </button>
        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Đóng menu' : 'Mở menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <Icon name={menuOpen ? 'close' : 'menu'} />
        </button>
        <nav className={`main-nav${menuOpen ? ' nav-open' : ''}`} aria-label="Điều hướng chính">
          <a
            href="#about"
            className={activePage === 'about' ? 'nav-active' : ''}
            onClick={closeMenu}
          >
            Về chúng tôi
          </a>
          <a href="#dich-vu" onClick={closeMenu}>
            Dịch vụ
          </a>
          <a href="#quy-trinh" onClick={closeMenu}>
            Quy trình
          </a>
          <a href="#vi-sao-chon" onClick={closeMenu}>
            Lý do chọn
          </a>
          <a href="#doi-ngu" onClick={closeMenu}>
            Luật sư
          </a>
          <a href="#goc-phap-ly" onClick={closeMenu}>
            FAQ
          </a>
          <a className="nav-contact" href="#lien-he" onClick={closeMenu}>
            Liên hệ <Icon name="arrow" size={17} />
          </a>
        </nav>
      </div>
    </header>
  );
}
