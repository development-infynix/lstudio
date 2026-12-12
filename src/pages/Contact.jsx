import React, { useRef, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import styles from './Contact.module.css';
import Button from '../components/Button';
import { motion } from 'framer-motion';
import emailjs from '@emailjs/browser';
import { salons, email, organizationSchema } from '../data/salons';

const siteUrl = 'https://www.lstudiosalons.in';
const pageTitle = 'Contact L Studio | Family Salon in Thrissur, Kerala';
const pageDescription = 'Book at L Studio Family Salon in Thrissur: East Fort (Fathima Nagar, +91 94003 33894) or Sobha City Mall, Puzhakkal (+91 99953 83895). Open every day from 10 AM.';
const pageImage = `${siteUrl}/og-image.jpg`;

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'ContactPage',
      name: 'Contact L Studio Family Salon',
      description: pageDescription,
      url: `${siteUrl}/contact`,
    },
    organizationSchema,
  ],
};

const Contact = () => {
  const form = useRef();
  const [status, setStatus] = useState('');

  const sendEmail = (e) => {
    e.preventDefault();
    setStatus('Sending...');

    emailjs
      .sendForm(
        'service_85xlu3e',
        'template_ldqbstf',
        form.current,
        {
          publicKey: 'Fh3AOsVsxM84Phhxo'
        }
      )
      .then(
        (result) => {
          console.log(result.text);
          setStatus('Message sent successfully!');
          window.trackLead?.('booking', 'contact_form');
          e.target.reset();
        },
        (error) => {
          console.log(error.text);
          setStatus('Failed to send message. Please try again.');
        }
      );
  };
return (
    <>
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href={`${siteUrl}/contact`} />

        <meta property="og:locale" content="en_IN" />
        <meta property="og:type" content="website" />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDescription} />
        <meta property="og:url" content={`${siteUrl}/contact`} />
        <meta property="og:site_name" content="L Studio Family Salon" />
        <meta property="og:image" content={pageImage} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content={pageDescription} />
        <meta name="twitter:image" content={pageImage} />

        <script type="application/ld+json">{JSON.stringify(structuredData)}</script>
      </Helmet>
      <div className={styles.contactPage}>
      
      {/* 1. Hero Section */}
      <section className={styles.heroSection}>
        <div className="container">
          <div className={styles.heroLayout}>
            <div className={styles.heroTextContent}>
              <h1 className={styles.heroTitle}>
                CONNECT<br />WITH US
              </h1>
              <p className={styles.heroDesc}>
                Whether you are looking to book an appointment, inquire about our bespoke services, or discuss a collaboration, our concierge team is here to assist you.
              </p>
              <div className={styles.heroActions}>
                <a href="tel:+919400333894" style={{textDecoration: 'none'}}>
                  <button className={styles.tourBtn} id="contact-tour-btn">
                    <span className={styles.playIcon}><i className="fa-solid fa-phone"></i></span> Call Now
                  </button>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className={styles.contactSection}>
        <div className="container">
          <div className={styles.contactGrid}>
            
            {/* Form Side */}
            <div className={styles.formContainer}>
              <h3 className={styles.sectionTitle}>Send a Message</h3>
              <form className={styles.contactForm} ref={form} onSubmit={sendEmail}>
                <div className={styles.inputRow}>
                  <div className={styles.inputGroup}>
                    <label htmlFor="name">FULL NAME</label>
                    <input type="text" id="name" name="full_name" placeholder="Jane Doe" required />
                  </div>
                  <div className={styles.inputGroup}>
                    <label htmlFor="email">EMAIL ADDRESS</label>
                    <input type="email" id="email" name="email" placeholder="jane@example.com" required />
                  </div>
                </div>
                <div className={styles.inputGroup}>
                  <label htmlFor="service">SERVICE OF INTEREST</label>
                  <select id="service" name="service">
                    <option value="Hair Artistry">Hair Artistry</option>
                    <option value="Skin Therapy">Skin Therapy</option>
                    <option value="Makeup Design">Makeup Design</option>
                    <option value="Bridal Consultation">Bridal Consultation</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div className={styles.inputGroup}>
                  <label htmlFor="message">MESSAGE</label>
                  <textarea id="message" name="message" rows="5" placeholder="How can we help you?" required></textarea>
                </div>
                <button type="submit" className={styles.submitBtn} id="contact-submit-btn">SEND INQUIRY &rarr;</button>
                {status && <p style={{ marginTop: '15px', color: '#c9a15f', fontSize: '14px', fontWeight: '500' }}>{status}</p>}
              </form>
            </div>

            {/* Info Side */}
            <div className={styles.infoContainer}>
              <div className={styles.infoBlock}>
                <h3 className={styles.sectionTitle}>Our Thrissur Salons</h3>
                {salons.map((salon) => (
                  <div className={styles.location} key={salon.id} data-salon={salon.id}>
                    <h4>{salon.short.toUpperCase()}</h4>
                    <p>
                      {salon.street}<br />
                      {salon.locality}, Kerala {salon.postalCode}<br />
                      <a href={`tel:${salon.phone}`} className={styles.emailLink}>{salon.phoneDisplay}</a><br />
                      {salon.hours}<br />
                      <a href={salon.url} className={styles.emailLink}>Salon page</a>{' · '}
                      <a href={salon.maps} target="_blank" rel="noopener noreferrer" className={styles.emailLink}>Directions</a>
                    </p>
                  </div>
                ))}
              </div>

              <div className={styles.infoBlock}>
                <h3 className={styles.sectionTitle}>General Inquiries</h3>
                <a href={`mailto:${email}`} className={styles.emailLink}>{email}</a>
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  </>
  );
};

export default Contact;
