import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';
import styles from './Footer.module.css';
import { salons } from '../data/salons';

const Footer = () => {
  return (
    <footer className={styles.footer}>
     
      <div className={styles.mainFooter}>
        <div className={styles.container}>
          <div className={styles.footerGrid}>
            <div className={styles.brandCol}>
              <div className={styles.logo}>
                <img src="/logo.svg" alt="L Studio Premium Family Salon" />
              </div>
              <p className={styles.brandDesc}>
                Elevating self-care to an art form. The premier destination for the modern family.
              </p>
              <div className={styles.socialIcons}>
                <a href="https://www.instagram.com/lstudio_salon_?igsh=cDc5MmttODQ3ands" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                  </svg>
                </a>
                <a href="https://www.facebook.com/lstudiosalontrissur/" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
                  </svg>
                </a>
              </div>
            </div>

            <div className={styles.linksCol}>
              <h4 className={styles.colTitle}>EXPLORE</h4>
              <ul className={styles.linkList}>
                <li><Link to="/services">Services</Link></li>
                <li><Link to="/menu">Price Menu</Link></li>
                <li><Link to="/about">About Us</Link></li>
                <li><Link to="/contact">Contact &amp; Booking</Link></li>
              </ul>
            </div>

            <div className={styles.linksCol}>
              <h4 className={styles.colTitle}>OUR SALONS</h4>
              <ul className={styles.linkList}>
                {salons.map((salon) => (
                  <li key={salon.id}><a href={salon.url}>L Studio {salon.short}</a></li>
                ))}
              </ul>
            </div>

            <div className={styles.contactCol}>
              <h4 className={styles.colTitle}>CONNECT</h4>
              
              <div className={styles.contactList}>
                {salons.map((salon) => (
                  <div className={styles.contactItem} key={salon.id} data-salon={salon.id}>
                    <MapPin size={20} className={styles.contactIcon} />
                    <div>
                      <p><a href={salon.url}>{salon.short}</a>: {salon.street}, {salon.locality} {salon.postalCode}</p>
                      <p><Phone size={14} /> <a href={`tel:${salon.phone}`}>{salon.phoneDisplay}</a></p>
                    </div>
                  </div>
                ))}

                <div className={styles.contactItem}>
                  <Mail size={20} className={styles.contactIcon} />
                  <div>
                    <p>
                      <a href="mailto:lstudio.ef@gmail.com">lstudio.ef@gmail.com</a>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className={styles.bottomBar}>
            <p>&copy; {new Date().getFullYear()} L Studio Premium Family Salon. All Rights Reserved.</p>
            <p>Crafted with Excellence.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
