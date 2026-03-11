import React from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle } from 'lucide-react';

export default function Success() {
    const navigate = useNavigate();

    return (
        <div className="container" style={{ textAlign: 'center', paddingTop: '4rem' }}>
            <CheckCircle size={80} color="var(--color-gold)" style={{ marginBottom: '2rem' }} />
            <h1>Booking Confirmed</h1>
            <p style={{ color: 'var(--color-text-muted)', maxWidth: '400px', margin: '1rem auto' }}>
                We have received your booking. You will receive a confirmation text shortly.
                We look forward to seeing you.
            </p>
            <button className="btn-primary" onClick={() => navigate('/')}>
                Back to Home
            </button>
        </div>
    );
}
