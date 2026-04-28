"use client";
import { useState } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

export default function ReservationPage() {
  const [formData, setFormData] = useState({
    name: '', lastName: '', email: '', phone: '',
    brandName: '', service: '', budget: ''
  });
  const [status, setStatus] = useState({ type: '', message: '' });

  const handleChange = (e: any) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    setStatus({ type: 'info', message: 'Envoi en cours...' });

    try {
      const response = await fetch('http://localhost:5000/api/reservations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatus({ type: 'success', message: 'Réservation envoyée avec succès !' });
        setFormData({ name: '', lastName: '', email: '', phone: '', brandName: '', service: '', budget: '' });
      } else {
        setStatus({ type: 'error', message: 'Erreur lors de l\'envoi. Veuillez réessayer.' });
      }
    } catch (error) {
      setStatus({ type: 'error', message: 'Erreur de connexion au serveur.' });
    }
  };

  return (
    <div style={{ backgroundColor: 'rgba(255, 253, 235, 0.95)', minHeight: '100vh', display: 'flex', alignItems: 'center', padding: '60px 0' }}>
      <div className="container" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px', alignItems: 'start' }}>
        
        {/* CÔTÉ GAUCHE : INFOS */}
        <div style={{ color: '#E8DBB3', position: 'sticky', top: '120px' }} className="animate-up">
          <h1 style={{ fontSize: '3.5rem', fontWeight: '900', lineHeight: '1.1', marginBottom: '30px' }}>
            Discutons de <br />
            <span style={{ color: 'var(--primary-color)' }}>l'avenir.</span>
          </h1>
          <p style={{ fontSize: '1.1rem', color: '#AAA', lineHeight: '1.6', marginBottom: '50px', maxWidth: '500px' }}>
            Transformez vos idées en réalité numérique. Notre équipe d'experts est prête à vous accompagner.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
            <ContactItem icon={Mail} title="E-MAIL" value="contact@brandshift.com" />
            <ContactItem icon={Phone} title="TÉLÉPHONE" value="+212 6 00 65 90 91" />
            <ContactItem icon={MapPin} title="ADRESSE" value="13 Rue Badr, Meknès 50000" />
          </div>
        </div>

        {/* CÔTÉ DROIT : FORMULAIRE COMPLET */}
        <div className="animate-up" style={{ animationDelay: '0.2s' }}>
          <div style={{ 
            backgroundColor: 'white', 
            padding: '40px', 
            borderRadius: '30px', 
            boxShadow: '0 25px 50px rgba(0,0,0,0.3)',
            color: '#333'
          }}>
            <h2 style={{ fontSize: '1.8rem', fontWeight: '800', marginBottom: '10px' }}>Envoyez-nous un message</h2>
            <p style={{ color: '#666', marginBottom: '25px', fontSize: '0.9rem' }}>Veuillez remplir tous les champs obligatoires.</p>

            {status.message && (
              <div style={{ 
                padding: '12px', borderRadius: '10px', marginBottom: '20px', fontSize: '0.85rem',
                backgroundColor: status.type === 'success' ? '#DEF7EC' : '#FDE8E8',
                color: status.type === 'success' ? '#03543F' : '#9B1C1C'
              }}>
                {status.message}
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginBottom: '15px' }}>
                <div className="form-group">
                  <label style={labelStyle}>PRÉNOM</label>
                  <input type="text" name="name" placeholder="Prénom" style={inputStyle} value={formData.name} onChange={handleChange} required />
                </div>
                <div className="form-group">
                  <label style={labelStyle}>NOM</label>
                  <input type="text" name="lastName" placeholder="Nom" style={inputStyle} value={formData.lastName} onChange={handleChange} required />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginBottom: '15px' }}>
                <div className="form-group">
                  <label style={labelStyle}>EMAIL PRO</label>
                  <input type="email" name="email" placeholder="email@exemple.com" style={inputStyle} value={formData.email} onChange={handleChange} required />
                </div>
                <div className="form-group">
                  <label style={labelStyle}>TÉLÉPHONE</label>
                  <input type="text" name="phone" placeholder="+212..." style={inputStyle} value={formData.phone} onChange={handleChange} required />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginBottom: '15px' }}>
                <div className="form-group">
                  <label style={labelStyle}>NOM DE LA MARQUE</label>
                  <input type="text" name="brandName" placeholder="Votre entreprise" style={inputStyle} value={formData.brandName} onChange={handleChange} required />
                </div>
                <div className="form-group">
                  <label style={labelStyle}>BUDGET ESTIMÉ</label>
                  <select name="budget" style={inputStyle} value={formData.budget} onChange={handleChange}>
                    <option value="">Sélectionner...</option>
                    <option value="< 5000">Moins de 5000 MAD</option>
                    <option value="5000-15000">5000 - 15000 MAD</option>
                    <option value="15000-30000">15000 - 30000 MAD</option>
                    <option value="> 30000">Plus de 30000 MAD</option>
                  </select>
                </div>
              </div>

              <div className="form-group" style={{ marginBottom: '25px' }}>
                <label style={labelStyle}>SERVICE D'INTÉRÊT</label>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                   {['Branding', 'Production Vidéo', 'Marketing Digital', 'Social Media', 'Site Web', 'Autre'].map(s => (
                     <label key={s} style={{ 
                        display: 'flex', alignItems: 'center', gap: '8px', padding: '10px', 
                        border: formData.service === s ? '2px solid var(--primary-color)' : '1px solid #EEE', 
                        borderRadius: '10px', cursor: 'pointer', fontSize: '0.8rem',
                        transition: 'all 0.2s ease',
                        backgroundColor: formData.service === s ? 'rgba(206, 38, 38, 0.05)' : 'transparent'
                     }}>
                       <input 
                        type="radio" name="service" value={s} 
                        onChange={handleChange} checked={formData.service === s} required
                        style={{ accentColor: 'var(--primary-color)' }}
                       />
                       {s}
                     </label>
                   ))}
                </div>
              </div>

              <button type="submit" className="btn-primary" style={{ 
                width: '100%', padding: '15px', borderRadius: '12px', display: 'flex', 
                alignItems: 'center', justifyContent: 'center', gap: '10px', fontSize: '1rem',
                boxShadow: '0 10px 20px rgba(206, 38, 38, 0.2)'
              }}>
                Lancer la collaboration <Send size={18} />
              </button>
            </form>
          </div>
        </div>

        {/* SECTION CARTE (MAPS) */}
        <div style={{ marginTop: '80px', borderRadius: '30px', overflow: 'hidden', boxShadow: '0 20px 40px rgba(0,0,0,0.1)', height: '400px', width: '100%', gridColumn: 'span 2' }}>
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3312.441865364139!2d-5.5298811!3d33.891152!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd9ff4f6a15a09c5%3A0x633513b194d2e737!2s13%20Rue%20Badr%2C%20Mekn%C3%A8s%2050000!5e0!3m2!1sfr!2sma!4v1714310500000!5m2!1sfr!2sma" 
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>


      </div>
    </div>
  );
}

const labelStyle = {
    display: 'block',
    fontSize: '0.65rem',
    fontWeight: '800',
    color: '#999',
    marginBottom: '6px',
    letterSpacing: '0.05em'
};

const inputStyle = {
    width: '100%',
    padding: '12px 15px',
    borderRadius: '10px',
    border: '1px solid #EEE',
    backgroundColor: '#F9F9F9',
    fontSize: '0.9rem',
    outline: 'none',
    transition: 'border-color 0.2s'
};

function ContactItem({ icon: Icon, title, value }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
      <div style={{ 
        width: '45px', height: '45px', borderRadius: '12px', 
        backgroundColor: 'rgba(255, 255, 255, 0.05)', 
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        color: 'var(--primary-color)',
        border: '1px solid rgba(255,255,255,0.1)'
      }}>
        <Icon size={20} />
      </div>
      <div>
        <div style={{ fontSize: '0.65rem', fontWeight: '800', color: '#666', letterSpacing: '0.1em' }}>{title}</div>
        <div style={{ fontSize: '1rem', fontWeight: '600' }}>{value}</div>
      </div>
    </div>
  );
}
