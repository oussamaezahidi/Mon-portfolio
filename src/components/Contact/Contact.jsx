import React, { useState } from 'react';
import emailjs from '@emailjs/browser';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitMessage('');

    // Configuration EmailJS : Remplacez par vos identifiants
    // Obtenez-les sur https://www.emailjs.com/
    const serviceId = 'service_aawhxxk';
    const templateId = 'template_3layl4g';
    const publicKey = 'PqM0bUIt-mqODHY4p';

    const templateParams = {
      from_name: formData.name,
      from_email: formData.email,
      subject: formData.subject,
      message: formData.message,
    };

    emailjs.send(serviceId, templateId, templateParams, publicKey)
      .then((response) => {
        setSubmitMessage({
          type: 'success',
          text: 'Message envoyé avec succès ! Je vous répondrai dans les plus brefs délais.'
        });
        setFormData({ name: '', email: '', subject: '', message: '' });
      })
      .catch((error) => {
        console.error('Erreur EmailJS:', error);
        setSubmitMessage({ type: 'error', text: "Une erreur s'est produite. Veuillez réessayer." });
      })
      .finally(() => {
        setIsSubmitting(false);
      });
  };

  const contactMethods = [
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/></svg>
      ),
      title: 'Email',
      details: 'oussamaezahidi@gmail.com',
      link: 'mailto:oussamaezahidi@gmail.com'
    },
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M20.01 15.38c-1.23 0-2.42-.2-3.53-.56-.35-.12-.74-.03-1.01.24l-1.57 1.97c-2.83-1.44-5.15-3.75-6.59-6.59l1.97-1.57c.27-.27.36-.66.25-1.01-.37-1.11-.56-2.3-.56-3.53 0-.55-.45-1-1-1H4.39c-.55 0-1 .45-1 1 0 9.39 7.61 17 17 17 .55 0 1-.45 1-1v-4.95c0-.55-.45-1-1-1z"/></svg>
      ),
      title: 'Téléphone',
      details: '06 8958 93 87',
      link: 'tel:+212689589387'
    },
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>
      ),
      title: 'Localisation',
      details: 'Casablanca, Maroc',
      link: '#'
    },
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
      ),
      title: 'LinkedIn',
      details: 'linkedin.com/in/oussama-ezahidi-485921338',
      link: 'https://www.linkedin.com/in/oussama-ezahidi-485921338'
    }
  ];

  return (
    <section id="contact" className="contact">
      <div className="container">
        
        {/* En-tête */}
        <div className="contact-header">
          <h2 className="section-title">Contactez-moi</h2>
          <p className="contact-subtitle">
            Vous avez un projet en tête ? Discutons-en !
          </p>
        </div>

        <div className="contact-content">
          
          {/* Colonne gauche - Informations de contact */}
          <div className="contact-info">
            <h3 className="contact-info-title">Informations de contact</h3>
            <p className="contact-info-description">
              N'hésitez pas à me contacter pour toute question 
              ou opportunité de collaboration.
            </p>
            
            <div className="contact-methods">
              {contactMethods.map((method, index) => (
                <a 
                  key={index}
                  href={method.link}
                  className="contact-method"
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
            <div className="availability">
              <h4>Disponibilité</h4>
              <div className="availability-status">
                <span className="status-indicator available"></span>
                <span>Disponible pour de nouvelles opportunités</span>
              </div>
              <p className="response-time">
                Temps de réponse: 24-48 heures
              </p>
            </div>
          </div>

          {/* Colonne droite - Formulaire */}
          <div className="contact-form-container">
            <h3 className="form-title">Envoyez un message</h3>
            
            {/* Message de confirmation */}
            {submitMessage && (
              <div className={`submit-message ${submitMessage.type}`}>
                {submitMessage.text}
              </div>
            )}

            <form onSubmit={handleSubmit} className="contact-form">
              
              <div className="form-group">
                <label htmlFor="name" className="form-label">
                  Nom complet *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="form-input"
                  placeholder="Votre nom"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="email" className="form-label">
                  Email *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="form-input"
                  placeholder="votre@email.com"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="subject" className="form-label">
                  Sujet *
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className="form-input"
                  placeholder="Sujet du message"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="message" className="form-label">
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  className="form-textarea"
                  placeholder="Décrivez votre projet ou votre demande..."
                  rows="6"
                  required
                ></textarea>
              </div>

              <button 
                type="submit" 
                className="btn btn-primary submit-btn"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Envoi en cours...' : 'Envoyer le message'}
              </button>

            </form>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Contact;