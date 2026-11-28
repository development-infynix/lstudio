import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import styles from './Services.module.css';
import Button from '../components/Button';
import storeImg from '../assets/store.webp';
import { menuCategories } from '../data/menuCategories';

const siteUrl = 'https://www.lstudiosalons.in';
const pageTitle = 'Service Catalogue 2026 | L Studio Premium Family Salon';
const pageDescription = 'Explore the complete 2026 service catalogue and pricing for L Studio Premium Family Salon in Thrissur.';
const pageImage = `${siteUrl}/assets/blacklogo-D.png`;

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'OfferCatalog',
  name: 'L Studio Premium Family Salon Service Catalogue 2026',
  description: pageDescription,
  url: `${siteUrl}/services`,
  itemListElement: menuCategories.map((category) => ({
    '@type': 'OfferCatalog',
    name: category.name,
    itemListElement: category.groups.flatMap((group) =>
      group.items.map((service) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: service.name },
        price: service.price.match(/[\d,]+/)[0].replaceAll(',', ''),
        priceCurrency: 'INR',
        description: `${group.name}: ${service.price}`,
      }))
    ),
  })),
};

const Services = () => {
  const [activeFilter, setActiveFilter] = useState(menuCategories[0].id);
  const activeCategory = menuCategories.find((category) => category.id === activeFilter);

return (
    <>
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href={`${siteUrl}/services`} />

        <meta property="og:locale" content="en_IN" />
        <meta property="og:type" content="website" />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDescription} />
        <meta property="og:url" content={`${siteUrl}/services`} />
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
      <div className={styles.servicesPage}>
      
      {/* 1. Hero Section */}
      <section className={styles.heroSection}>
        <div className="container">
          <div className={styles.heroLayout}>
            <div className={styles.heroTextContent}>
              <h1 className={styles.heroTitle}>
                ELEVATE<br />YOUR BEAUTY
              </h1>
              <p className={styles.heroDesc}>
                Modern cosmetology and salon services for natural beauty and confidence.
              </p>
              <div className={styles.heroActions}>
                <Button to="/contact" variant="primary" className={styles.primaryBtn} id="services-hero-book-btn">
                  Book Consultation &rarr;
                </Button>
                <Link to="/menu" style={{textDecoration: 'none'}}>
                  <button className={styles.tourBtn} id="services-hero-menu-btn">
                    <span className={styles.playIcon}>&#9776;</span> View Service Menu
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Features Bar */}
      <section className={styles.featuresSection}>
        <div className="container">
          <div className={styles.featuresGrid}>
            <div className={styles.featureItem}>
              <div className={styles.featureIcon}><i className="fa-solid fa-wand-magic-sparkles"></i></div>
              <div className={styles.featureText}>
                <h4>Highly qualified specialists</h4>
                <p>Experienced doctors with medical education</p>
              </div>
            </div>
            <div className={styles.featureItem}>
              <div className={styles.featureIcon}><i className="fa-solid fa-shield-halved"></i></div>
              <div className={styles.featureText}>
                <h4>Safety and quality</h4>
                <p>Licensed, certified preparations and equipment</p>
              </div>
            </div>
            <div className={styles.featureItem}>
              <div className={styles.featureIcon}><i className="fa-solid fa-leaf"></i></div>
              <div className={styles.featureText}>
                <h4>Individual approach</h4>
                <p>Personal programs tailored to your goals</p>
              </div>
            </div>
            <div className={styles.featureItem}>
              <div className={styles.featureIcon}><i className="fa-solid fa-couch"></i></div>
              <div className={styles.featureText}>
                <h4>Comfort and privacy</h4>
                <p>Premium service and care for you</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. 2026 Service Catalogue */}
      <section className={styles.proceduresSection}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <div>
              <h2 className={styles.sectionTitle}>Service Catalogue 2026</h2>
              <p className={styles.catalogueIntro}>Browse our services and current pricing by category.</p>
            </div>
            <Link to="/menu" className={styles.viewAllLink}>View printable menu &rarr;</Link>
          </div>

          <div className={styles.filterGroup} role="group" aria-label="Service categories">
            {menuCategories.map((category) => (
              <button
                key={category.id}
                id={`services-filter-btn-${category.id}`}
                className={`${styles.filterBtn} ${activeFilter === category.id ? styles.activeFilter : ''}`}
                onClick={() => setActiveFilter(category.id)}
                aria-pressed={activeFilter === category.id}
              >
                {category.name}
              </button>
            ))}
          </div>

          <div className={styles.categoryBanner}>
            <img src={activeCategory.imageUrl} alt="" />
            <h3>{activeCategory.name}</h3>
          </div>

          <div className={styles.catalogueGroups}>
            {activeCategory.groups.map((group) => (
              <section className={styles.catalogueGroup} key={group.name}>
                <h3 className={styles.catalogueGroupTitle}>{group.name}</h3>
                <div className={styles.catalogueGrid}>
                  {group.items.map((service) => (
                    <article className={styles.catalogueItem} key={`${group.name}-${service.name}`}>
                      <h4>{service.name}</h4>
                      <span>{service.price}</span>
                    </article>
                  ))}
                </div>
              </section>
            ))}
          </div>
          <p className={styles.catalogueNotes}>
            A 5% GST is applicable on all services. *Marked prices may vary depending on hair length, density, and product usage where noted in the hair sections.
          </p>
        </div>
      </section>

      {/* 4. About Clinic */}
      <section className={styles.aboutClinicSection}>
        <div className="container">
          <div className={styles.aboutClinicLayout}>
            <div className={styles.aboutImageWrapper}>
              <img src={storeImg} alt="L Studio Clinic" />
              <div className={styles.logoOverlay}>L STUDIO</div>
            </div>
            
            <div className={styles.aboutContent}>
              <h3 className={styles.aboutTitle}>ABOUT THE SALON</h3>
              <p className={styles.aboutDesc}>
                L Studio is a space of aesthetics and professionalism. We combine advanced technologies, curated approach, and care for your beauty at every stage.
              </p>
              <ul className={styles.aboutChecklist}>
                <li><span className={styles.check}>1.</span> Modern equipment</li>
                <li><span className={styles.check}>2.</span> Signature techniques</li>
                <li><span className={styles.check}>3.</span> High service standards</li>
              </ul>
            </div>
            
            <div className={styles.aboutStats}>
              <div className={styles.statItem}>
                <h4>7+</h4>
                <p>years of work</p>
              </div>
              <div className={styles.statItem}>
                <h4>15 000+</h4>
                <p>satisfied clients</p>
              </div>
              <div className={styles.statItem}>
                <h4>10+</h4>
                <p>professional staffs</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Comprehensive Approach */}
      <section className={styles.approachSection}>
        <div className="container">
          <h2 className={styles.approachTitle}>Comprehensive approach to your beauty</h2>
          
          <div className={styles.approachGrid}>
            <div className={styles.stepItem}>
              <div className={styles.stepIconWrap}>
                <span className={styles.stepIcon}><i className="fa-solid fa-pen-to-square"></i></span>
              </div>
              <h4>Consultation</h4>
              <p>Analyzing your needs</p>
            </div>
            
            <div className={styles.stepArrow}>&rarr;</div>
            
            <div className={styles.stepItem}>
              <div className={styles.stepIconWrap}>
                <span className={styles.stepIcon}><i className="fa-solid fa-clipboard-list"></i></span>
              </div>
              <h4>Planning</h4>
              <p>Creating a personal program</p>
            </div>
            
            <div className={styles.stepArrow}>&rarr;</div>
            
            <div className={styles.stepItem}>
              <div className={styles.stepIconWrap}>
                <span className={styles.stepIcon}><i className="fa-solid fa-spa"></i></span>
              </div>
              <h4>Procedures</h4>
              <p>Conducting procedures with care</p>
            </div>
            
            <div className={styles.stepArrow}>&rarr;</div>
            
            <div className={styles.stepItem}>
              <div className={styles.stepIconWrap}>
                <span className={styles.stepIcon}><i className="fa-solid fa-star"></i></span>
              </div>
              <h4>Result</h4>
              <p>Maintaining your beauty</p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Promotional Banner */}
      <section className={styles.promoSection}>
        <div className="container">
          <div className={styles.promoBanner}>
            <div className={styles.promoContent}>
              <h2>We give 10% on the first procedure</h2>
              <p>Care for your beauty starts here.</p>
<button className={styles.promoBtn} id="services-promo-signup-btn">Contact Us &rarr;</button>
            </div>
          </div>
        </div>
      </section>

    </div>
  </>
  );
};

export default Services;
