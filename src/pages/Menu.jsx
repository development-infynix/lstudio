import React, { useState, useEffect } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';
import './Menu.css';
import logoImg from '../assets/blacklogo.png';
import { menuCategories } from '../data/menuCategories';

const siteUrl = 'https://www.lstudiosalons.in';
const pageTitle = 'Service Catalogue 2026 | L Studio Premium Family Salon';
const pageDescription = 'Explore the 2026 service catalogue and pricing for L Studio Premium Family Salon in Thrissur.';
const pageImage = `${siteUrl}/assets/blacklogo-D.png`;

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'OfferCatalog',
  name: 'L Studio Premium Family Salon Service Catalogue 2026',
  description: pageDescription,
  url: `${siteUrl}/menu`,
  itemListElement: menuCategories.map((category) => ({
    '@type': 'OfferCatalog',
    name: category.name,
    itemListElement: category.groups.flatMap((group) =>
      group.items.map((service) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: service.name,
        },
        price: service.price.match(/[\d,]+/)[0].replaceAll(',', ''),
        priceCurrency: 'INR',
        description: `${group.name}: ${service.price}`,
      }))
    ),
  })),
};

function Menu() {
  const [whiteLogoSrc, setWhiteLogoSrc] = useState(logoImg);
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);

  useEffect(() => {
    // Generate white version of the logo for canvas rendering
    const img = new Image();
    img.src = logoImg;
    img.crossOrigin = 'Anonymous';
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0);
      try {
        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const data = imageData.data;
        for (let i = 0; i < data.length; i += 4) {
          data[i] = 255 - data[i];     // r
          data[i + 1] = 255 - data[i + 1]; // g
          data[i + 2] = 255 - data[i + 2]; // b
        }
        ctx.putImageData(imageData, 0, 0);
        setWhiteLogoSrc(canvas.toDataURL());
      } catch {
        // Fallback if cross-origin taint blocks getImageData
        setWhiteLogoSrc(logoImg);
      }
    };
  }, []);

  const handlePrint = async () => {
    if (isGeneratingPdf) return;
    setIsGeneratingPdf(true);
    
    try {
      const wrapper = document.querySelector('.lumora-menu-wrapper');
      wrapper.classList.add('generating-pdf');
      
      // Wait for CSS to apply
      await new Promise(resolve => setTimeout(resolve, 100));
      
      // Get all individual pages
      const pages = document.querySelectorAll('.lumora-page, .lumora-cover');
      const pdf = new jsPDF('p', 'mm', 'a4');
      
      // Render each page to canvas ONE BY ONE to save iOS memory!
      for (let i = 0; i < pages.length; i++) {
        const canvas = await html2canvas(pages[i], {
          scale: 1.5, // 1.5 is crisp enough but prevents iOS memory crash
          useCORS: true,
          windowWidth: 1024,
          scrollY: 0
        });
        
        const imgData = canvas.toDataURL('image/jpeg', 0.95);
        if (i > 0) pdf.addPage();
        pdf.addImage(imgData, 'JPEG', 0, 0, 210, 297);
      }
      
      pdf.save('LStudio_Menu.pdf');
    } catch (err) {
      console.error('Error generating PDF:', err);
      alert('Failed to generate PDF. Please try again.');
    } finally {
      const wrapper = document.querySelector('.lumora-menu-wrapper');
      if (wrapper) wrapper.classList.remove('generating-pdf');
      setIsGeneratingPdf(false);
    }
  };

  const chunkArray = (array, size) => {
    const chunks = [];
    for (let i = 0; i < array.length; i += size) {
      chunks.push(array.slice(i, i + size));
    }
    return chunks;
  };

  const groupedItems = menuCategories.map((category) => ({
    ...category,
    items: category.groups.flatMap((group, groupIndex) =>
      group.items.map((service, itemIndex) => ({
        ...service,
        id: `${category.id}-${groupIndex}-${itemIndex}`,
        groupTitle: group.name,
      }))
    ),
  }));

  return (
    <>
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href={`${siteUrl}/menu`} />

        <meta property="og:locale" content="en_IN" />
        <meta property="og:type" content="website" />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDescription} />
        <meta property="og:url" content={`${siteUrl}/menu`} />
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
      <div className="lumora-menu-wrapper">
      {/* Action bar — hidden on print */}
      <div className="lumora-action-bar hide-on-print">
        <RouterLink to="/services" className="lumora-back-btn">
          &larr; Back to Services
        </RouterLink>
        <button onClick={handlePrint} className="lumora-download-btn" disabled={isGeneratingPdf}>
          {isGeneratingPdf ? 'Generating PDF...' : 'Download / Print Menu'}
        </button>
      </div>

      {/* Cover Page */}
      <section className="lumora-cover">
        <img src={isGeneratingPdf ? whiteLogoSrc : logoImg} alt="L Studio Logo" className="lumora-cover-logo" />
        <p>Premium Family Salon</p>
        <p className="lumora-cover-subtitle">Service Catalogue 2026</p>
      </section>

      {/* Category Pages */}
      {groupedItems.map((category, index) => {
        // Chunk items so that we strictly show a maximum of 8 items per page
        const itemChunks = chunkArray(category.items, 8);
        
        return (
          <React.Fragment key={category.id}>
            {/* Page A: Category Cover Image */}
            <section
              className="lumora-page lumora-category-cover"
              style={
                category.imageUrl
                  ? { backgroundImage: `url(${category.imageUrl})` }
                  : { backgroundColor: 'var(--lumora-bg)' }
              }
            >
              <div className="lumora-category-cover-title">
                <h2>{category.name}</h2>
              </div>
            </section>

            {/* Page B: Category Pricing List (Paginated) */}
            {itemChunks.map((chunk, chunkIndex) => (
              <section 
                key={`${category.id}-chunk-${chunkIndex}`} 
                className={`lumora-page lumora-pricing-page ${(index + chunkIndex) % 2 === 0 ? 'lumora-theme-dark' : 'lumora-theme-light'}`}
              >
                <div className="lumora-pricing-container">
                  <h3 className="lumora-pricing-title">{chunk[0].groupTitle}</h3>
                  <div className="lumora-price-list">
                    {chunk.map((item, itemIndex) => (
                      <React.Fragment key={item.id}>
                        {itemIndex > 0 && chunk[itemIndex - 1].groupTitle !== item.groupTitle && (
                          <h4 className="lumora-group-heading">{item.groupTitle}</h4>
                        )}
                        <div className="lumora-price-item">
                          <div className="lumora-price-row-line">
                            <span className="lumora-item-name">{item.name}</span>
                            <span className="lumora-item-price">{item.price}</span>
                          </div>
                        </div>
                      </React.Fragment>
                    ))}
                  </div>
                </div>
              </section>
            ))}
          </React.Fragment>
        );
      })}

      <section className="lumora-page lumora-pricing-page lumora-theme-light">
        <div className="lumora-pricing-container">
          <h3 className="lumora-pricing-title">Pricing Notes</h3>
          <div className="lumora-menu-notes">
            <p>A 5% GST is applicable on all services.</p>
            <p>*Marked prices may vary depending on hair length, density, and product usage where noted in the hair sections.</p>
            <p>Skin rejuvenating treatment prices marked * may vary depending on product usage and treatment requirements.</p>
          </div>
        </div>
      </section>

      {/* Back Cover */}
      <section className="lumora-cover lumora-back-cover">
        <div className="lumora-back-content">
          <img src={logoImg} alt="L Studio Logo" className="lumora-back-logo" />
          <p>PREMIUM FAMILY SALON</p>
          
          <div className="lumora-contact-info">
            <p>www.lstudiosalons.in</p>
            <br />
            <p>East Fort, Thrissur</p>
            <p>+91 940 033 3894</p>
            <br />
            <p>Shoba City Mall</p>
            <p>+91 999 538 3895</p>
          </div>
        </div>
        
        <div className="lumora-qr-container">
          <svg className="lumora-qr" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="100" height="100" fill="#EAE0D5" fillOpacity="0" />
            <path d="M10 10H40V40H10V10ZM20 20V30H30V20H20Z" fill="#221C17" />
            <path d="M60 10H90V40H60V10ZM70 20V30H80V20H70Z" fill="#221C17" />
            <path d="M10 60H40V90H10V60ZM20 70V80H30V70H20Z" fill="#221C17" />
            <rect x="50" y="10" width="5" height="40" fill="#221C17" />
            <rect x="50" y="55" width="5" height="35" fill="#221C17" />
            <rect x="10" y="50" width="45" height="5" fill="#221C17" />
            <rect x="60" y="50" width="30" height="5" fill="#221C17" />
            <rect x="70" y="60" width="20" height="10" fill="#221C17" />
            <rect x="60" y="75" width="10" height="15" fill="#221C17" />
            <rect x="80" y="75" width="10" height="15" fill="#221C17" />
            <rect x="40" y="60" width="15" height="10" fill="#221C17" />
          </svg>
        </div>
      </section>
    </div>
  </>
  );
}

export default Menu;