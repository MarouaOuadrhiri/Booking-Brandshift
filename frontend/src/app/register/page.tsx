"use client";
import { useState } from 'react';
import Link from 'next/link';

export default function RegisterPage() {
  const [formData, setFormData] = useState({
    email: '', password: '', firstName: '', lastName: '',
    brandName: '', brandEmail: '', brandPhone: '', brandLocation: ''
  });
  const [message, setMessage] = useState({ type: '', text: '' });

  const handleChange = (e: any) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRegister = async (e: any) => {
    e.preventDefault();
    const res = await fetch('http://localhost:5000/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData)
    });
    const data = await res.json();
    if (res.ok) {
      setMessage({ type: 'success', text: data.message });
      setFormData({ email: '', password: '', firstName: '', lastName: '', brandName: '', brandEmail: '', brandPhone: '', brandLocation: '' });
    } else {
      setMessage({ type: 'error', text: data.error });
    }
  };

  return (
    <div className="section container" style={{ maxWidth: '800px', marginTop: '2rem' }}>
      <div className="glass-card" style={{ padding: '40px' }}>
        <h2 className="section-title" style={{ fontSize: '2rem', marginBottom: '10px' }}>Créer un compte</h2>
        <p style={{ textAlign: 'center', color: '#666', marginBottom: '30px' }}>Rejoignez BrandShift pour gérer vos projets.</p>
        
        {message.text && (
          <p style={{ textAlign: 'center', color: message.type === 'success' ? '#059669' : '#dc2626', marginBottom: '20px', fontWeight: 'bold' }}>{message.text}</p>
        )}

        <form onSubmit={handleRegister}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
            <div className="form-group">
              <label className="form-label">Prénom</label>
              <input type="text" name="firstName" className="form-control" value={formData.firstName} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label className="form-label">Nom</label>
              <input type="text" name="lastName" className="form-control" value={formData.lastName} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label className="form-label">Email Personnel (Connexion)</label>
              <input type="email" name="email" className="form-control" value={formData.email} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label className="form-label">Mot de passe</label>
              <input type="password" name="password" className="form-control" value={formData.password} onChange={handleChange} required />
            </div>
          </div>

          <div style={{ margin: '30px 0 20px', borderTop: '1px solid #EEE', paddingTop: '20px' }}>
            <h3 style={{ fontSize: '1.2rem', marginBottom: '15px', color: 'var(--primary-color)' }}>Informations de la Marque</h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                <div className="form-group">
                <label className="form-label">Nom de la Marque</label>
                <input type="text" name="brandName" className="form-control" value={formData.brandName} onChange={handleChange} required />
                </div>
                <div className="form-group">
                <label className="form-label">Email de la Marque</label>
                <input type="email" name="brandEmail" className="form-control" value={formData.brandEmail} onChange={handleChange} required />
                </div>
                <div className="form-group">
                <label className="form-label">Téléphone de la Marque</label>
                <input type="text" name="brandPhone" className="form-control" value={formData.brandPhone} onChange={handleChange} required />
                </div>
                <div className="form-group">
                <label className="form-label">Lieu de la Marque</label>
                <input type="text" name="brandLocation" className="form-control" value={formData.brandLocation} onChange={handleChange} required />
                </div>
            </div>
          </div>

          <button type="submit" className="btn-primary" style={{ width: '100%', padding: '15px', marginTop: '10px' }}>S'inscrire maintenant</button>
        </form>
        <p style={{ marginTop: '20px', textAlign: 'center', fontSize: '0.9rem' }}>
          Déjà un compte ? <Link href="/login" style={{ color: 'var(--primary-color)', fontWeight: 'bold' }}>Se connecter</Link>
        </p>
      </div>
    </div>
  );
}
