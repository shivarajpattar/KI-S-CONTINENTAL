'use client';

import React, { useState, useEffect } from 'react';
import { Button, Drawer } from 'antd';
import { MenuOutlined, CloseOutlined, PhoneOutlined } from '@ant-design/icons';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import styles from './Navbar.module.css';

const menuItems = [
  { label: 'Home', key: '/' },
  { label: 'About Us', key: '/about' },
  { label: 'Products', key: '/products' },
  { label: 'Solutions', key: '/solutions' },
  { label: 'Customers', key: '/customers' },
  { label: 'Dealers', key: '/dealers' },
  { label: 'Career', key: '/career' },
  { label: 'Contact Us', key: '/contact' },
];

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navClass = [styles.navbar, scrolled ? styles.navbarScrolled : ''].join(' ');

  return (
    <>
      <nav className={navClass}>
        <div className={styles.navInner}>
          {/* Logo */}
          <Link href="/" className={styles.logo}>
            <Image src="/logo/image.png" alt="Kiran Industries" width={160} height={56} style={{ objectFit: 'contain' }} priority />
          </Link>

          {/* Desktop Menu */}
          <ul className={styles.menu}>
            {menuItems.map((item) => (
              <li key={item.key}>
                <Link
                  href={item.key}
                  className={[
                    styles.menuItem,
                    pathname === item.key ? styles.menuItemActive : '',
                  ].join(' ')}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* CTA */}
          <div className={styles.navActions}>
            <a href="tel:+919620527147" className={styles.phoneLink}>
              <PhoneOutlined />
              <span>+91 96205 27147</span>
            </a>
            <Link href="/request-quote">
              <Button type="primary" className={styles.ctaBtn}>
                Get Quote
              </Button>
            </Link>
            <button
              className={styles.hamburger}
              onClick={() => setDrawerOpen(true)}
              aria-label="Open menu"
            >
              <MenuOutlined />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <Drawer
        title={
          <Link href="/" className={styles.logo} onClick={() => setDrawerOpen(false)}>
            <Image src="/logo/image.png" alt="Kiran Industries" width={140} height={48} style={{ objectFit: 'contain' }} />
          </Link>
        }
        placement="right"
        onClose={() => setDrawerOpen(false)}
        open={drawerOpen}
        size="default"
        closeIcon={<CloseOutlined />}
        styles={{ body: { padding: '16px 0' }, header: { borderBottom: '1px solid #f0f0f0' } }}
      >
        <ul className={styles.mobileMenu}>
          {menuItems.map((item) => (
            <li key={item.key}>
              <Link
                href={item.key}
                className={[
                  styles.mobileMenuItem,
                  pathname === item.key ? styles.mobileMenuItemActive : '',
                ].join(' ')}
                onClick={() => setDrawerOpen(false)}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className={styles.drawerFooter}>
          <a href="tel:+919620527147" className={styles.drawerPhone}>
            <PhoneOutlined /> +91 96205 27147
          </a>
          <Link href="/request-quote" onClick={() => setDrawerOpen(false)}>
            <Button type="primary" block size="large">
              Get a Quote
            </Button>
          </Link>
        </div>
      </Drawer>
    </>
  );
}
