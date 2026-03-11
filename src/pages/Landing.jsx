import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Scissors, MapPin, Calendar, Clock, CheckCircle, ArrowRight } from 'lucide-react';

export default function Landing() {
  const navigate = useNavigate();

  return (
    <div className="landing-page">
      {/* Header/Nav */}
      <header style={{ background: 'var(--color-surface)', borderBottom: '1px solid var(--color-border)', padding: '1rem 0' }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: '700', fontSize: '1.25rem', color: 'var(--color-primary)' }}>
            <Scissors size={24} /> MyBarber
          </div>
          <button className="btn-primary" style={{ padding: '8px 16px', fontSize: '0.9rem' }} onClick={() => navigate('/booking')}>
            Book Now
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section style={{ padding: 'calc(var(--spacing-xl) + 2rem) 0 var(--spacing-lg) 0', backgroundColor: 'var(--color-surface)', borderBottom: '1px solid var(--color-border)' }}>
        <div className="container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', maxWidth: '800px' }}>

          <div style={{ display: 'inline-block', padding: '6px 12px', borderRadius: '4px', backgroundColor: 'rgba(201, 169, 110, 0.1)', color: 'var(--color-primary)', fontSize: '0.875rem', fontWeight: '700', marginBottom: '1.5rem', textTransform: 'uppercase', letterSpacing: '0.5px', border: '1px solid rgba(201, 169, 110, 0.2)' }}>
            Professional Mobile Grooming
          </div>

          <h1 style={{ fontSize: 'clamp(2.5rem, 6vw, 4rem)', marginBottom: '1.5rem', lineHeight: '1.1' }}>
            The Barbershop <br /> That Comes To You.
          </h1>

          <p style={{ fontSize: '1.25rem', color: 'var(--color-text-muted)', marginBottom: '2.5rem', maxWidth: '600px', lineHeight: '1.6' }}>
            Highly efficient, ultra-reliable haircuts for Lakewood professionals and Yeshiva students. Zero waiting room, zero wasted time.
          </p>

          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center' }}>
            <button className="btn-primary" style={{ padding: '16px 32px', fontSize: '1.1rem' }} onClick={() => navigate('/booking')}>
              Schedule an Appointment <ArrowRight size={20} />
            </button>
          </div>

          <div style={{ display: 'flex', gap: '2rem', marginTop: '3rem', color: 'var(--color-text-muted)', fontSize: '0.9rem', flexWrap: 'wrap', justifyContent: 'center', fontWeight: '500' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><CheckCircle size={18} color="var(--color-success)" /> Based in Lakewood</span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><CheckCircle size={18} color="var(--color-success)" /> Top-Rated Barbers</span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><CheckCircle size={18} color="var(--color-success)" /> Fast & Efficient</span>
          </div>
        </div>
      </section>

      {/* How We Reach You / Anchor Strategy */}
      <section style={{ padding: 'var(--spacing-xl) 0' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>How We Reach You</h2>
            <p style={{ color: 'var(--color-text-muted)', maxWidth: '600px', margin: '0 auto', fontSize: '1.1rem', lineHeight: '1.6' }}>
              We use a strategic routing system to guarantee efficiency and convenience, whether you're at work, at yeshiva, or at home.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>

            <div className="card">
              <div style={{ color: 'white', marginBottom: '1.5rem', background: 'var(--color-primary)', display: 'inline-flex', padding: '1rem', borderRadius: '8px' }}>
                <MapPin size={32} strokeWidth={2} />
              </div>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '0.75rem' }}>1. Corporate Anchors</h3>
              <p style={{ color: 'var(--color-text-muted)', lineHeight: '1.6' }}>
                During business hours, we park at major hubs like Avenue of the States and Cedarbridge. Select your exact corporate building when booking, step out of your office, and get right back to your day with zero wait time.
              </p>
            </div>

            <div className="card">
              <div style={{ color: 'white', marginBottom: '1.5rem', background: 'var(--color-primary)', display: 'inline-flex', padding: '1rem', borderRadius: '8px' }}>
                <Clock size={32} strokeWidth={2} />
              </div>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '0.75rem' }}>2. Neighborhood Micro-Anchors</h3>
              <p style={{ color: 'var(--color-text-muted)', lineHeight: '1.6' }}>
                In the evenings and weekends, we map our routes to specific subdivisions (e.g., Pine River Village, North Bay Ave). We park at the local clubhouse or a central point so you just walk down the block.
              </p>
            </div>

            <div className="card">
              <div style={{ color: 'white', marginBottom: '1.5rem', background: 'var(--color-primary)', display: 'inline-flex', padding: '1rem', borderRadius: '8px' }}>
                <Calendar size={32} strokeWidth={2} />
              </div>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '0.75rem' }}>3. VIP Group Booking</h3>
              <p style={{ color: 'var(--color-text-muted)', lineHeight: '1.6' }}>
                Got a group? If you book <strong>4 or more haircuts</strong> at once, we will bypass the route schedule and come directly to your doorstep anywhere in our service area.
              </p>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
