import React, { useState, useEffect } from 'react';

// EXPLICIT URL IMPORTS FOR VITE / VERCEL COMPILATION
import logoImg from './assets/image_66d5ec.jpg';
import chocoImg from './assets/image_66ddeb.jpg';
import almondImg from './assets/image_66dd91.jpg';
import coconutImg from './assets/image_66ddcb.jpg';
import comboImg from './assets/image_66dd70.jpg';
import ribbonImg from './assets/image_66de30.jpg';
import storyImg from './assets/image_672fc6.jpg';

export default function App() {
  const [activeTab, setActiveTab] = useState<'all' | 'choco' | 'almond' | 'coconut'>('all');
  const [scrolled, setScrolled] = useState(false);
  const [selectedFaq, setSelectedFaq] = useState<number | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const WHATSAPP_LINK = "https://chat.whatsapp.com/Gkd4LC9wKb3DjPX3Mshkv0?s=cl&p=a&ilr=2";
  const INSTAGRAM_LINK = "https://www.instagram.com/nuvikacookies/";

  return (
    <div style={{
      backgroundColor: '#FFFDF9',
      color: '#4A3B32',
      fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      minHeight: '100vh',
      overflowX: 'hidden',
      lineHeight: '1.6'
    }}>
      
      {/* NAVIGATION BAR */}
      <nav style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        backgroundColor: scrolled ? '#4A3B32' : 'rgba(255, 253, 249, 0.96)',
        padding: '16px 40px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        boxShadow: scrolled ? '0 4px 20px rgba(0,0,0,0.12)' : 'none',
        transition: 'all 0.3s ease'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer' }} onClick={() => scrollToSection('hero')}>
          <div style={{
            width: '42px',
            height: '42px',
            borderRadius: '50%',
            overflow: 'hidden',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: '#321E14',
            border: scrolled ? '1px solid #FFFDF9' : '1px solid #4A3B32'
          }}>
            <img 
              src={logoImg} 
              alt="Nuvika Logo" 
              style={{ width: '100%', height: '100%', objectFit: 'contain' }} 
            />
          </div>
          <span style={{ fontWeight: '800', fontSize: '1.4rem', color: scrolled ? '#FFFDF9' : '#4A3B32', letterSpacing: '1.5px' }}>NUVIKA</span>
        </div>
        <div style={{ display: 'flex', gap: '30px', alignItems: 'center' }}>
          <button onClick={() => scrollToSection('story')} style={{ background: 'none', border: 'none', color: scrolled ? '#FFFDF9' : '#4A3B32', fontSize: '1rem', fontWeight: '600', cursor: 'pointer' }}>Story</button>
          <button onClick={() => scrollToSection('menu')} style={{ background: 'none', border: 'none', color: scrolled ? '#FFFDF9' : '#4A3B32', fontSize: '1rem', fontWeight: '600', cursor: 'pointer' }}>Menu</button>
          <button onClick={() => scrollToSection('gallery')} style={{ background: 'none', border: 'none', color: scrolled ? '#FFFDF9' : '#4A3B32', fontSize: '1rem', fontWeight: '600', cursor: 'pointer' }}>Aesthetics</button>
          <button onClick={() => scrollToSection('order')} style={{ backgroundColor: '#D4A373', color: '#FFF', border: 'none', padding: '10px 22px', borderRadius: '25px', fontWeight: '700', fontSize: '0.95rem', cursor: 'pointer', boxShadow: '0 4px 10px rgba(212,163,115,0.2)' }}>Order Now</button>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section id="hero" style={{
        minHeight: '85vh',
        color: '#FFFDF9',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        textAlign: 'center',
        padding: '140px 20px 60px 20px',
        background: `linear-gradient(rgba(74, 59, 50, 0.65), rgba(74, 59, 50, 0.9)), url(${chocoImg}) center/cover no-repeat`,
        backgroundColor: '#4A3B32'
      }}>
        <div style={{
          width: '130px',
          height: '130px',
          borderRadius: '50%',
          overflow: 'hidden',
          border: '3px solid #FFFDF9',
          marginBottom: '24px',
          boxShadow: '0 10px 30px rgba(0,0,0,0.35)',
          backgroundColor: '#321E14',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          <img 
            src={logoImg} 
            alt="Nuvika Branding Emblem" 
            style={{ width: '100%', height: '100%', objectFit: 'contain' }} 
          />
        </div>
        <h1 style={{ fontSize: '4.2rem', margin: '0 0 12px 0', fontWeight: '800', letterSpacing: '3px' }}>NUVIKA COOKIES</h1>
        <p style={{ fontSize: '1.75rem', color: '#E6CCB2', marginBottom: '40px', fontStyle: 'italic', fontWeight: '300', letterSpacing: '0.5px' }}>"Cookies with a New Vibe 🍪✨"</p>
        <button onClick={() => scrollToSection('menu')} style={{ backgroundColor: '#D4A373', color: '#FFF', border: 'none', padding: '16px 44px', borderRadius: '35px', fontSize: '1.1rem', fontWeight: '700', cursor: 'pointer', boxShadow: '0 6px 22px rgba(212, 163, 115, 0.45)' }}>
          Explore Menu & Rates
        </button>
      </section>

      {/* BRAND STORY SECTION */}
      <section id="story" style={{ padding: '110px 20px', backgroundColor: '#FFFDF9' }}>
        <div style={{ maxWidth: '1140px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '60px', alignItems: 'center' }}>
          <div style={{ overflow: 'hidden', borderRadius: '20px', boxShadow: '0 15px 35px rgba(74,59,50,0.08)', backgroundColor: '#E6CCB2' }}>
            <img 
              src={storyImg} 
              alt="Our Sweet Story Showcase" 
              style={{ width: '100%', height: 'auto', maxHeight: '450px', objectFit: 'cover', display: 'block' }} 
            />
          </div>
          <div style={{ padding: '10px' }}>
            <span style={{ color: '#D4A373', fontWeight: '700', letterSpacing: '2.5px', fontSize: '0.9rem', display: 'block', marginBottom: '8px' }}>SWEET BEGINNINGS</span>
            <h2 style={{ fontSize: '3rem', color: '#4A3B32', margin: '0 0 24px 0', fontWeight: '800', letterSpacing: '-0.5px' }}>Our Sweet Story</h2>
            <p style={{ fontSize: '1.15rem', color: '#5C4A3E', marginBottom: '22px', textAlign: 'justify' }}>
              Once just a university student balancing a massive dream with everyday classes, assignments, and late nights, I wanted to create something tangible that brought pure happiness to people. That is when I started baking in my own small kitchen.
            </p>
            <p style={{ fontSize: '1.15rem', color: '#5C4A3E', fontWeight: '500', textAlign: 'justify' }}>
              What began as a passionate solo project is now <strong>Nuvika Cookies</strong>—meticulously handcrafted with love, fresh premium ingredients, and a dedication to delivering dynamic smiles with every single bite.
            </p>
          </div>
        </div>
      </section>

      {/* DYNAMIC MENU SECTION */}
      <section id="menu" style={{ padding: '110px 20px', backgroundColor: '#FDF6F0' }}>
        <div style={{ maxWidth: '1140px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '50px' }}>
            <h2 style={{ fontSize: '3rem', color: '#4A3B32', fontWeight: '800', margin: '0 0 12px 0', letterSpacing: '-0.5px' }}>Flavors & Rates</h2>
            <p style={{ color: '#7A665A', fontSize: '1.15rem', maxWidth: '600px', margin: '0 auto' }}>Soft-baked premium textures. Fair student pricing. Always freshly prepared down to the order.</p>
          </div>
          
          {/* Filter Navigation Tabs */}
          <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '14px', marginBottom: '55px' }}>
            {['all', 'choco', 'almond', 'coconut'].map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab as any)}
                style={{
                  padding: '12px 28px',
                  borderRadius: '30px',
                  border: 'none',
                  backgroundColor: activeTab === tab ? '#4A3B32' : '#FFF',
                  color: activeTab === tab ? '#FFF' : '#4A3B32',
                  fontWeight: '700',
                  fontSize: '0.95rem',
                  cursor: 'pointer',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.03)',
                  textTransform: 'capitalize'
                }}
              >
                {tab === 'all' ? '✨ All Delights' : tab}
              </button>
            ))}
          </div>
          
          {/* Card Item Layout Display Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '35px' }}>
            {(activeTab === 'all' || activeTab === 'choco') && (
              <div style={cardStyle}>
                <div style={{ height: '280px', overflow: 'hidden', backgroundColor: '#E6CCB2' }}>
                  <img src={chocoImg} alt="Chocochip Cookie" style={cardImageStyle} />
                </div>
                <div style={{ padding: '30px' }}>
                  <h3 style={{ margin: '0 0 12px 0', fontSize: '1.5rem', fontWeight: '800' }}>🍫 Chocochip Cookie</h3>
                  <p style={{ color: '#6E5A4F', fontSize: '1rem', minHeight: '55px', margin: 0 }}>Classic, buttery dough base loaded heavily with rich chocolate chips and soft, gooey centers.</p>
                  <div style={priceRowStyle}><span>Single Piece</span><span style={{ fontWeight: '800', fontSize: '1.5rem', color: '#4A3B32' }}>Rs 300</span></div>
                </div>
              </div>
            )}
            
            {(activeTab === 'all' || activeTab === 'almond') && (
              <div style={cardStyle}>
                <div style={{ height: '280px', overflow: 'hidden', backgroundColor: '#E6CCB2' }}>
                  <img src={almondImg} alt="Almond Cookie" style={cardImageStyle} />
                </div>
                <div style={{ padding: '30px' }}>
                  <h3 style={{ margin: '0 0 12px 0', fontSize: '1.5rem', fontWeight: '800' }}>💛 Almond Cookie</h3>
                  <p style={{ color: '#6E5A4F', fontSize: '1rem', minHeight: '55px', margin: 0 }}>Rich, vanilla-infused gourmet dough topped generously with crisp, golden toasted almond flakes.</p>
                  <div style={priceRowStyle}><span>Single Piece</span><span style={{ fontWeight: '800', fontSize: '1.5rem', color: '#4A3B32' }}>Rs 350</span></div>
                </div>
              </div>
            )}
            
            {(activeTab === 'all' || activeTab === 'coconut') && (
              <div style={cardStyle}>
                <div style={{ height: '280px', overflow: 'hidden', backgroundColor: '#E6CCB2' }}>
                  <img src={coconutImg} alt="Coconut Cookie" style={cardImageStyle} />
                </div>
                <div style={{ padding: '30px' }}>
                  <h3 style={{ margin: '0 0 12px 0', fontSize: '1.5rem', fontWeight: '800' }}>🥥 Coconut Cookie</h3>
                  <p style={{ color: '#6E5A4F', fontSize: '1rem', minHeight: '55px', margin: 0 }}>Thick, aromatic signature cookie packed with shredded tropical sweet coconut flakes.</p>
                  <div style={priceRowStyle}><span>Single Piece</span><span style={{ fontWeight: '800', fontSize: '1.5rem', color: '#4A3B32' }}>Rs 350</span></div>
                </div>
              </div>
            )}
          </div>

          {/* Combo Offer Row Display Banner */}
          <div style={{ marginTop: '60px', backgroundColor: '#FFF', padding: '40px', borderRadius: '24px', boxShadow: '0 10px 30px rgba(74,59,50,0.03)', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '40px', alignItems: 'center' }}>
            <div>
              <span style={{ backgroundColor: '#FDF6F0', color: '#D4A373', padding: '6px 14px', borderRadius: '15px', fontWeight: '700', fontSize: '0.85rem', letterSpacing: '1px' }}>POPULAR CHOICE</span>
              <h3 style={{ fontSize: '1.8rem', margin: '12px 0 12px 0', fontWeight: '800' }}>📦 Mix & Match Flavor Combo</h3>
              <p style={{ color: '#6E5A4F', fontSize: '1.05rem', margin: '0 0 20px 0' }}>Can't settle on just one flavor profile? Build your own custom 3-pack assortment box by selecting a personalized variety of our signature bakes.</p>
              <span style={{ display: 'inline-block', border: '2px dashed #E6CCB2', color: '#4A3B32', padding: '10px 20px', borderRadius: '12px', fontWeight: '800', fontSize: '1.1rem' }}>Pack of 3 Custom: Rs 900</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'center', overflow: 'hidden', borderRadius: '16px', maxHeight: '300px', backgroundColor: '#E6CCB2' }}>
              <img src={comboImg} alt="Custom Mixed Flavor Batch" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
          </div>
        </div>
      </section>

      {/* BRAND AESTHETICS & ACCENTS GALLERY */}
      <section id="gallery" style={{ padding: '110px 20px', backgroundColor: '#FFFDF9' }}>
        <div style={{ maxWidth: '1140px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '60px' }}>
            <span style={{ color: '#D4A373', fontWeight: '700', letterSpacing: '2px', fontSize: '0.9rem' }}>VISUAL AESTHETICS</span>
            <h2 style={{ fontSize: '3rem', fontWeight: '800', margin: '6px 0 0 0', letterSpacing: '-0.5px' }}>Behind the Packaging</h2>
            <p style={{ color: '#6E5A4F', fontSize: '1.1rem', marginTop: '10px' }}>Crafted meticulously with satin-smooth brown ribbon decorations and custom label seals.</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '35px' }}>
            <div style={{ borderRadius: '20px', overflow: 'hidden', boxShadow: '0 12px 28px rgba(0,0,0,0.06)', height: '360px', backgroundColor: '#E6CCB2' }}>
              <img src={ribbonImg} alt="Branding & Ribbon Details" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
            <div style={{ borderRadius: '20px', overflow: 'hidden', boxShadow: '0 12px 28px rgba(0,0,0,0.06)', height: '360px', backgroundColor: '#E6CCB2' }}>
              <img src={chocoImg} alt="Premium Fresh Cookies Aesthetic" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
          </div>
        </div>
      </section>

      {/* DETAILED GUIDELINES ACCORDION */}
      <section style={{ padding: '90px 20px', backgroundColor: '#FDF6F0' }}>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <h2 style={{ textAlign: 'center', fontSize: '2.6rem', marginBottom: '45px', fontWeight: '800', color: '#4A3B32', letterSpacing: '-0.5px' }}>Ordering Guidelines</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {[
              { q: "How do I place an order for Nuvika Cookies?", a: "Simply click our social channels below to send us an Instagram Direct Message (DM) or pop straight into our WhatsApp group network!" },
              { q: "What is the advance booking notice window?", a: "Please submit all orders at least 2 days prior to your target pickup timeline. This ensures we can secure fresh premium components and complete baking without rushing." },
              { q: "Are the cookies crunchy or soft-baked?", a: "All Nuvika varieties are premium thick, soft-baked cookies. They offer beautiful golden crispy perimeter rims blended into hyper-chewy, dense interior centers." }
            ].map((item, idx) => (
              <div key={idx} style={{ border: '1px solid #E6CCB2', borderRadius: '14px', backgroundColor: '#FFF', overflow: 'hidden', boxShadow: '0 4px 10px rgba(74,59,50,0.01)' }}>
                <button 
                  onClick={() => setSelectedFaq(selectedFaq === idx ? null : idx)}
                  style={{ width: '100%', padding: '22px 25px', textAlign: 'left', background: 'none', border: 'none', fontWeight: '700', fontSize: '1.1rem', cursor: 'pointer', display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: '#4A3B32' }}
                >
                  <span style={{ paddingRight: '15px' }}>{item.q}</span>
                  <span style={{ fontSize: '0.85rem', color: '#D4A373' }}>{selectedFaq === idx ? '▲' : '▼'}</span>
                </button>
                {selectedFaq === idx && (
                  <div style={{ padding: '0 25px 22px 25px', color: '#6E5A4F', fontSize: '1.05rem', lineHeight: '1.7', borderTop: '1px solid #FDF6F0' }}>
                    {item.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER CALL-TO-ACTION */}
      <section id="order" style={{ backgroundColor: '#4A3B32', color: '#FFFDF9', padding: '100px 20px 60px 20px', textAlign: 'center' }}>
        <h2 style={{ fontSize: '3rem', margin: '0 0 16px 0', fontWeight: '800', letterSpacing: '-0.5px' }}>Ready for your first bite?</h2>
        <p style={{ fontSize: '1.25rem', color: '#E6CCB2', marginBottom: '45px', maxWidth: '600px', margin: '0 auto 45px auto' }}>Order 2 days in advance for maximum freshness. Tap either channel below to book your freshly baked custom batch!</p>
        
        {/* SIDE-BY-SIDE CONTACT BUTTON LAYOUT */}
        <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '20px', maxWidth: '680px', margin: '0 auto' }}>
          <a 
            href={INSTAGRAM_LINK} 
            target="_blank" 
            rel="noreferrer" 
            style={{ backgroundColor: '#D4A373', color: '#FFF', padding: '18px 36px', borderRadius: '40px', textDecoration: 'none', fontWeight: '700', fontSize: '1.05rem', flex: '1 1 280px', boxShadow: '0 8px 25px rgba(0,0,0,0.2)' }}
          >
            📸 DM US ON INSTAGRAM
          </a>
          <a 
            href={WHATSAPP_LINK} 
            target="_blank" 
            rel="noreferrer" 
            style={{ backgroundColor: '#25D366', color: '#FFF', padding: '18px 36px', borderRadius: '40px', textDecoration: 'none', fontWeight: '700', fontSize: '1.05rem', flex: '1 1 280px', boxShadow: '0 8px 25px rgba(0,0,0,0.2)' }}
          >
            💬 JOIN OUR WHATSAPP
          </a>
        </div>

        <div style={{ marginTop: '80px', paddingTop: '30px', borderTop: '1px solid #5C4A3E', fontSize: '0.95rem', opacity: 0.75, letterSpacing: '0.5px' }}>
          <p style={{ margin: '0 0 8px 0' }}>✨ Stay Connected: @nuvikacookies on Social Media Platforms</p>
          <p style={{ margin: 0 }}>© {new Date().getFullYear()} Nuvika Cookies. All Rights Reserved. Handcrafted Happiness in Small Batches.</p>
        </div>
      </section>
    </div>
  );
}

const cardStyle: React.CSSProperties = {
  backgroundColor: '#FFF',
  borderRadius: '20px',
  boxShadow: '0 8px 24px rgba(74,59,50,0.04)',
  overflow: 'hidden',
  display: 'flex',
  flexDirection: 'column'
};

const cardImageStyle: React.CSSProperties = {
  width: '100%',
  height: '100%',
  objectFit: 'cover',
  transition: 'transform 0.5s ease'
};

const priceRowStyle: React.CSSProperties = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginTop: '25px',
  paddingTop: '20px',
  borderTop: '1px solid #FDF6F0',
  fontWeight: '600',
  color: '#A69285',
  fontSize: '1rem'
};