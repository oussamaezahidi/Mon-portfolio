import React from 'react';
import './Contact.css';

const contactMethods = [
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
    ),
    title: 'Email',
    details: 'oussamaezahidi@gmail.com',
    link: 'mailto:oussamaezahidi@gmail.com'
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
    ),
    title: 'Téléphone',
    details: '+212 689 589 387',
    link: 'tel:+212689589387'
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
    ),
    title: 'Localisation',
    details: 'Casablanca, Maroc',
    link: '#'
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
    ),
    title: 'LinkedIn',
    details: 'linkedin.com/in/oussama-ezahidi-485921338',
    link: 'https://www.linkedin.com/in/oussama-ezahidi-485921338'
  }
];

const Contact = () => {
  return (
    <section id="contact" className="contact">
      <div className="container">
        
        {/* En-tête */}
        <div className="contact-header">
          <h2 className="section-title">Contactez-moi</h2>
          <p className="contact-subtitle">
            Vous avez un projet, une question ou une opportunité professionnelle ? N'hésitez pas à me joindre directement.
          </p>
        </div>

        <div className="contact-content-centered">
          <div className="contact-info-block glass-card">
            <h3 className="contact-info-title">Restons en contact</h3>
            <p className="contact-info-description">
              Vous pouvez me joindre directement via mon adresse email, mon numéro de téléphone ou mes réseaux sociaux.
            </p>
            
            <div className="contact-methods">
              {contactMethods.map((method, index) => (
                <a 
                  key={index}
                  href={method.link}
                  className="contact-method glass-card"
                  target={method.link.startsWith('http') ? '_blank' : '_self'}
                  rel="noopener noreferrer"
                >
                  <div className="method-icon">{method.icon}</div>
                  <div className="method-content">
                    <h4 className="method-title">{method.title}</h4>
                    <p className="method-details">{method.details}</p>
                  </div>
                </a>
              ))}
            </div>

            {/* Section Disponibilité */}
            <div className="availability glass-card">
              <h4>Disponibilité</h4>
              <div className="availability-status">
                <span className="status-indicator available"></span>
                <span>À la recherche d’une première opportunité professionnelle</span>
              </div>
              <p className="response-time">
                Contact : oussamaezahidi@gmail.com
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Contact;
