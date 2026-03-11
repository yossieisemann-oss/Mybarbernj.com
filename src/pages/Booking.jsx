import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, Scissors, Calendar as CalendarIcon, Clock, CheckCircle, ChevronRight, ChevronLeft, Home, Building } from 'lucide-react';
import { supabase } from '../lib/supabase';

// The Master Schedule
const ROUTE_SCHEDULE = [
    // MONDAY
    { id: 'm1', dayOfWeek: 1, timeFrame: '9:00 AM - 11:30 AM', location: 'Cedarbridge Corporate Park', zone: 'Lakewood Offices', type: 'anchor', microLocations: ['Cedarbridge Main Lot (Bldg A)', 'Building B Front', 'Medical Suites Area'], slots: ['09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM'] },
    { id: 'm2', dayOfWeek: 1, timeFrame: '12:00 PM - 2:30 PM', location: 'Prospect Park (Industrial)', zone: 'Lakewood Offices', type: 'anchor', microLocations: ['Central Cafe Lot', 'Rear Warehouses', 'Front Office Complex'], slots: ['12:00 PM', '12:30 PM', '01:00 PM', '01:30 PM'] },
    { id: 'm3', dayOfWeek: 1, timeFrame: '3:00 PM - 5:30 PM', location: 'BMG Area (7th & Forest)', zone: 'Lakewood Kollel', type: 'anchor', microLocations: ['7th & Forest Corner', 'BMG Main Lot', 'Nearby Apartment Complex'], slots: ['03:00 PM', '03:30 PM', '04:00 PM', '04:30 PM'] },
    { id: 'm4', dayOfWeek: 1, timeFrame: '6:30 PM - 10:00 PM', location: 'Harmony Rd Clubhouse Lot', zone: 'Jackson Residential', type: 'micro-anchor', microLocations: ['Harmony Clubhouse', 'Lower Cul-de-sac', 'Entrance Area'], slots: ['06:30 PM', '07:00 PM', '08:00 PM', '08:30 PM'] },

    // TUESDAY
    { id: 't1', dayOfWeek: 2, timeFrame: '9:00 AM - 11:30 AM', location: 'Avenue of the States', zone: 'Lakewood Offices', type: 'anchor', microLocations: ['Tower 1', 'Tower 2', '1500 Avenue of the States', '1776 Independence Plaza', 'Workspace by Bitbean', 'Liberty Plaza'], slots: ['09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM'] },
    { id: 't2', dayOfWeek: 2, timeFrame: '12:00 PM - 2:30 PM', location: 'Pine River Village Shul Lot', zone: 'Lakewood Residential', type: 'micro-anchor', microLocations: ['Main Shul Lot', 'Secondary Entrance'], slots: ['12:00 PM', '12:30 PM', '01:00 PM', '01:30 PM'] },
    { id: 't3', dayOfWeek: 2, timeFrame: '3:00 PM - 5:30 PM', location: 'Oak Street (Yeshivas)', zone: 'Lakewood Schools', type: 'anchor', microLocations: ['Yeshiva Ktanah Lot', 'Oak St Corner'], slots: ['03:00 PM', '03:30 PM', '04:00 PM', '04:30 PM'] },
    { id: 't4', dayOfWeek: 2, timeFrame: '6:30 PM - 10:00 PM', location: 'North Bay Ave Intersection', zone: 'Toms River Residential', type: 'micro-anchor', microLocations: ['North Bay Park', 'Local Shul Lot'], slots: ['06:30 PM', '07:00 PM', '08:00 PM', '08:30 PM'] },

    // WEDNESDAY
    { id: 'w1', dayOfWeek: 3, timeFrame: '9:00 AM - 11:30 AM', location: 'Swarthmore Ave / Industrial Hub', zone: 'Lakewood Industrial', type: 'anchor', microLocations: ['Complex A', 'Complex B', 'Main Intersection'], slots: ['09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM'] },
    { id: 'w2', dayOfWeek: 3, timeFrame: '12:00 PM - 2:30 PM', location: 'Coventry Square', zone: 'Lakewood Residential', type: 'micro-anchor', microLocations: ['Coventry Shul', 'Central Park Area'], slots: ['12:00 PM', '12:30 PM', '01:00 PM', '01:30 PM'] },
    { id: 'w3', dayOfWeek: 3, timeFrame: '3:00 PM - 5:30 PM', location: 'BMG Area (9th & Clifton)', zone: 'Lakewood Kollel', type: 'anchor', microLocations: ['9th & Clifton Corner', 'Tenth St Area'], slots: ['03:00 PM', '03:30 PM', '04:00 PM', '04:30 PM'] },
    { id: 'w4', dayOfWeek: 3, timeFrame: '6:30 PM - 10:00 PM', location: 'Manchester Central Clubhouse', zone: 'Manchester Residential', type: 'micro-anchor', microLocations: ['Main Clubhouse', 'East Entrance', 'West Cul-de-sac'], slots: ['06:30 PM', '07:00 PM', '08:00 PM', '08:30 PM'] },

    // THURSDAY
    { id: 'th1', dayOfWeek: 4, timeFrame: '9:00 AM - 11:30 AM', location: 'Downtown Lakewood', zone: 'Lakewood Central', type: 'anchor', microLocations: ['Municipal Lot', 'Clifton Ave Center', 'Town Square'], slots: ['09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM'] },
    { id: 'th2', dayOfWeek: 4, timeFrame: '12:00 PM - 2:30 PM', location: 'Chestnut Central Shul', zone: 'Lakewood Residential', type: 'micro-anchor', microLocations: ['Chestnut Shul', 'Nearby Retail Strip'], slots: ['12:00 PM', '12:30 PM', '01:00 PM', '01:30 PM'] },
    { id: 'th3', dayOfWeek: 4, timeFrame: '3:00 PM - 5:30 PM', location: 'Gourmet Glatt Plaza', zone: 'Lakewood Retail', type: 'anchor', microLocations: ['Main G.G. Lot', 'South Side Strip'], slots: ['03:00 PM', '03:30 PM', '04:00 PM', '04:30 PM'] },
    { id: 'th4', dayOfWeek: 4, timeFrame: '6:30 PM - 11:00 PM', location: 'Westgate Central Plaza', zone: 'Lakewood Pre-Shabbos', type: 'anchor', microLocations: ['Westgate Plaza Main', 'Hillside Blvd Entrance', 'Kelmer Place Area'], slots: ['06:30 PM', '07:30 PM', '08:30 PM', '09:30 PM', '10:30 PM'] },

    // FRIDAY
    { id: 'f1', dayOfWeek: 5, timeFrame: '8:00 AM - 10:30 AM', location: 'NPGS Plaza', zone: 'Lakewood Retail', type: 'anchor', microLocations: ['NPGS Main Lot', 'James St Side'], slots: ['08:00 AM', '08:30 AM', '09:00 AM', '09:30 AM', '10:00 AM'] },
    { id: 'f2', dayOfWeek: 5, timeFrame: '11:00 AM - 2:30 PM', location: 'Gourmet Glatt South', zone: 'Lakewood Retail', type: 'anchor', microLocations: ['Main Lot', 'Back Entrance'], slots: ['11:00 AM', '11:30 AM', '12:00 PM', '12:30 PM', '01:00 PM'] },

    // SUNDAY
    { id: 's1', dayOfWeek: 0, timeFrame: '9:00 AM - 12:30 PM', location: 'Toms River Center', zone: 'Toms River Hub', type: 'anchor', microLocations: ['Central Shul', 'Main Park Area'], slots: ['09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM', '11:00 AM'] },
    { id: 's2', dayOfWeek: 0, timeFrame: '1:30 PM - 4:30 PM', location: 'Brookwood Central Area', zone: 'Jackson Hub', type: 'micro-anchor', microLocations: ['Brookwood Center', 'County Line intersection'], slots: ['01:30 PM', '02:00 PM', '02:30 PM', '03:00 PM'] },
    { id: 's3', dayOfWeek: 0, timeFrame: '5:30 PM - 9:00 PM', location: 'Oak and Vine Shul Lot', zone: 'Lakewood Residential', type: 'micro-anchor', microLocations: ['Main Shul Lot', 'Vine St Corner'], slots: ['05:30 PM', '06:00 PM', '06:30 PM', '07:00 PM'] },
];

const SERVICES = [
    { id: 'haircut', name: 'The Executive Cut', price: 60, duration: '30m' },
    { id: 'beard', name: 'Beard Sculpting', price: 40, duration: '15m' },
    { id: 'combo', name: 'The Executive Combo', price: 90, duration: '45m' },
];

// Helper to get the next N upcoming instances of a specific day of the week
const getUpcomingDatesForDayOfWeek = (targetDayOfWeek, count = 3) => {
    const dates = [];
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    for (let i = 0; i < 30; i++) { // Check next 30 days
        const d = new Date(today);
        d.setDate(today.getDate() + i);
        if (d.getDay() === targetDayOfWeek) {
            dates.push({
                id: d.toISOString(),
                fullDateStr: d.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' }),
                shortDateStr: d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }),
                dayOfWeek: d.getDay(),
                dateObj: d
            });
            if (dates.length === count) break;
        }
    }
    return dates;
};

export default function Booking() {
    const navigate = useNavigate();
    const [step, setStep] = useState(1);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitError, setSubmitError] = useState('');

    const [formData, setFormData] = useState({
        locationGroup: null,
        selectedDate: null, // The specific generated date object they chose
        time: null,
        service: null,
        name: '',
        phone: '',
        microLocation: '',
        customMicroLocation: ''
    });

    // Group the raw schedule into unique Locations, then by Day of Week
    const groupedLocations = useMemo(() => {
        const map = new Map();
        ROUTE_SCHEDULE.forEach(route => {
            if (!map.has(route.location)) {
                map.set(route.location, {
                    name: route.location,
                    zone: route.zone,
                    type: route.type,
                    dayOfWeek: route.dayOfWeek,
                    scheduleEntries: []
                });
            }
            map.get(route.location).scheduleEntries.push(route);
        });

        const locArray = Array.from(map.values());

        const days = [
            { id: 1, name: 'Monday' },
            { id: 2, name: 'Tuesday' },
            { id: 3, name: 'Wednesday' },
            { id: 4, name: 'Thursday' },
            { id: 5, name: 'Friday' },
            { id: 0, name: 'Sunday' }
        ];

        return days.map(d => ({
            ...d,
            locations: locArray.filter(loc => loc.dayOfWeek === d.id)
        })).filter(d => d.locations.length > 0);
    }, []);

    const handleLocationSelect = (loc) => {
        setFormData({ ...formData, locationGroup: loc, selectedDate: null, time: null, microLocation: '', customMicroLocation: '' });
        setStep(2); // Auto advance to date/time selection
    };

    const handleDateSelect = (dateObj) => {
        setFormData({ ...formData, selectedDate: dateObj, time: null });
    };

    const handleTimeSelect = (time) => {
        setFormData({ ...formData, time });
    };

    const handleNext = () => setStep(s => s + 1);
    const handleBack = () => setStep(s => s - 1);

    const handleSubmit = async () => {
        setIsSubmitting(true);
        setSubmitError('');

        try {
            const finalMicroLocation = formData.microLocation === 'Other' ? formData.customMicroLocation : formData.microLocation;

            const { error } = await supabase
                .from('bookings')
                .insert([
                    {
                        customer_name: formData.name,
                        customer_phone: formData.phone,
                        location_group: formData.locationGroup.name,
                        micro_location: finalMicroLocation,
                        booking_date: formData.selectedDate.id, // e.g., '2023-12-05'
                        booking_time: formData.time,
                        service_name: formData.service.name,
                        service_price: formData.service.price
                    }
                ]);

            if (error) throw error;

            console.log('Booking Submitted successfully to Supabase!');
            navigate('/success');
        } catch (error) {
            console.error('Submission Error:', error);
            setSubmitError('Failed to confirm your appointment. Please check your connection or try again.');
        } finally {
            setIsSubmitting(false);
        }
    };

    const isMicroAnchor = formData.locationGroup?.type === 'micro-anchor';

    return (
        <div className="container" style={{ padding: '3rem 1rem', maxWidth: '700px', minHeight: '100vh' }}>

            <header style={{ marginBottom: '2.5rem', textAlign: 'left' }}>
                <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem', color: 'var(--color-primary)' }}>Book Appointment</h1>
                <p className="text-muted">Efficient, reliable, and entirely on your schedule.</p>
            </header>

            {/* PROGRESS INDICATOR */}
            <div style={{ display: 'flex', gap: '8px', marginBottom: '3rem' }}>
                {[1, 2, 3, 4, 5].map(num => (
                    <div key={num} style={{
                        height: '6px',
                        flex: 1,
                        background: step >= num ? 'var(--color-primary)' : 'var(--color-border)',
                        borderRadius: '3px',
                        transition: 'background 0.3s ease'
                    }} />
                ))}
            </div>

            <div className="card fade-in" style={{ padding: '2rem' }}>

                {/* STEP 1: CHOOSE ANCHOR OR ZONE */}
                {step === 1 && (
                    <div className="fade-in">
                        <h2 className="mb-2" style={{ fontSize: '1.25rem' }}>1. Select Your Route</h2>
                        <p style={{ color: 'var(--color-text-muted)', marginBottom: '1.5rem', fontSize: '0.95rem' }}>
                            Choose a corporate park or a neighborhood micro-anchor where we station the truck.
                        </p>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                            {groupedLocations.map(group => (
                                <div key={group.name} className="fade-in">
                                    <h3 style={{ fontSize: '1.25rem', color: 'var(--color-primary)', borderBottom: '1px solid var(--color-border)', paddingBottom: '0.5rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                        <CalendarIcon size={18} /> {group.name} Routes
                                    </h3>
                                    <div style={{ display: 'grid', gap: '12px' }}>
                                        {group.locations.map(loc => (
                                            <button
                                                key={loc.name}
                                                className={`location-card ${formData.locationGroup?.name === loc.name ? 'active' : ''}`}
                                                onClick={() => handleLocationSelect(loc)}
                                            >
                                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                                    <div style={{ textAlign: 'left' }}>
                                                        <div style={{ fontWeight: 700, fontSize: '1.05rem', color: 'var(--color-text)', marginBottom: '4px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                                                            {loc.type === 'micro-anchor' ? <Home size={16} /> : <Building size={16} />}
                                                            {loc.name}
                                                        </div>
                                                        <div style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
                                                            <MapPin size={14} /> {loc.zone}
                                                            <span style={{ color: 'var(--color-border)' }}>|</span>
                                                            <span style={{ color: loc.type === 'micro-anchor' ? 'var(--color-success)' : 'var(--color-primary)', fontWeight: 600 }}>
                                                                {loc.type === 'micro-anchor' ? 'Micro-Anchor' : 'Corporate Anchor'}
                                                            </span>
                                                            <span style={{ color: 'var(--color-border)' }}>|</span>
                                                            <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                                                                <Clock size={12} /> {loc.scheduleEntries[0]?.timeFrame}
                                                            </span>
                                                        </div>
                                                    </div>
                                                    <ChevronRight size={20} style={{ color: 'var(--color-text-muted)', marginTop: '4px' }} />
                                                </div>
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div style={{ marginTop: '2rem', padding: '1rem', background: 'var(--color-surface)', border: '1px solid var(--color-border)', borderRadius: '8px', fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>
                            <strong>Groups of 4+:</strong> We offer VIP Doorstep Service anywhere in our service area off-route. Call us at 732-BARBERS to book a group.
                        </div>
                    </div>
                )}


                {/* STEP 2: EXACT LOCATION */}
                {step === 2 && formData.locationGroup && (
                    <div className="fade-in">
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '1.5rem', paddingBottom: '1rem', borderBottom: '1px solid var(--color-border)' }}>
                            <button onClick={() => setStep(1)} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '4px', display: 'flex' }}>
                                <ChevronLeft size={20} />
                            </button>
                            <div>
                                <h2 style={{ fontSize: '1.25rem', margin: 0 }}>2. Select Exact Location</h2>
                                <p style={{ color: 'var(--color-text-muted)', margin: 0, fontSize: '0.9rem' }}>
                                    Where exactly in {formData.locationGroup.name}?
                                </p>
                            </div>
                        </div>

                        <div style={{ display: 'grid', gap: '12px' }}>
                            {Array.from(new Set(formData.locationGroup.scheduleEntries.flatMap(e => e.microLocations))).map(loc => (
                                <button
                                    key={loc}
                                    className={`location-card ${formData.microLocation === loc ? 'active' : ''}`}
                                    onClick={() => {
                                        setFormData({ ...formData, microLocation: loc, customMicroLocation: '' });
                                        setStep(3); // Auto-advance to date & time
                                    }}
                                >
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                        <div style={{ fontWeight: 600, fontSize: '1.05rem', color: formData.microLocation === loc ? 'var(--color-primary)' : 'var(--color-text)' }}>
                                            {loc}
                                        </div>
                                        <ChevronRight size={20} style={{ color: 'var(--color-text-muted)' }} />
                                    </div>
                                </button>
                            ))}

                            <button
                                className={`location-card ${formData.microLocation === 'Other' ? 'active' : ''}`}
                                onClick={() => setFormData({ ...formData, microLocation: 'Other' })}
                            >
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <div style={{ fontWeight: 600, fontSize: '1.05rem', color: formData.microLocation === 'Other' ? 'var(--color-primary)' : 'var(--color-text)' }}>
                                        Other (Type specific building)
                                    </div>
                                    <ChevronRight size={20} style={{ color: 'var(--color-text-muted)' }} />
                                </div>
                            </button>
                        </div>

                        {formData.microLocation === 'Other' && (
                            <div className="fade-in" style={{ marginTop: '1.5rem', background: 'var(--color-surface)', border: '1px solid var(--color-border)', borderRadius: '8px', padding: '1.25rem' }}>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600, fontSize: '0.9rem' }}>Enter specific building or address</label>
                                <input
                                    type="text"
                                    className="input-field"
                                    placeholder="e.g., Suite 402, Building C"
                                    value={formData.customMicroLocation}
                                    onChange={(e) => setFormData({ ...formData, customMicroLocation: e.target.value })}
                                />
                                <div style={{ marginTop: '1rem', display: 'flex', justifyContent: 'flex-end' }}>
                                    <button
                                        className="btn-primary"
                                        disabled={!formData.customMicroLocation.trim()}
                                        onClick={() => setStep(3)}
                                    >
                                        Continue <ChevronRight size={18} />
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                )}

                {/* STEP 3: DATE & TIME */}
                {step === 3 && formData.locationGroup && (
                    <div className="fade-in">
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '1.5rem', paddingBottom: '1rem', borderBottom: '1px solid var(--color-border)' }}>
                            <button onClick={() => setStep(2)} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '4px', display: 'flex' }}>
                                <ChevronLeft size={20} />
                            </button>
                            <div>
                                <h2 style={{ fontSize: '1.25rem', margin: 0 }}>3. Select Date & Time</h2>
                                <p style={{ color: 'var(--color-text-muted)', margin: 0, fontSize: '0.9rem' }}>
                                    Parked at {formData.locationGroup.name}
                                </p>
                            </div>
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                            {/* We iterate over the schedule entries for this specific location (e.g. usually just 1, maybe 2) */}
                            {formData.locationGroup.scheduleEntries.map(entry => {
                                // For each entry, get the next 3 upcoming dates for that day of the week
                                const upcomingDates = getUpcomingDatesForDayOfWeek(entry.dayOfWeek, 3);

                                return (
                                    <div key={entry.id}>
                                        <h3 style={{ fontSize: '1rem', color: 'var(--color-text-muted)', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '6px' }}>
                                            <Clock size={16} /> Schedule: {entry.timeFrame}
                                        </h3>

                                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
                                            {upcomingDates.map(dateObj => {
                                                const isSelected = formData.selectedDate?.id === dateObj.id;
                                                return (
                                                    <div key={dateObj.id} style={{ border: `1px solid ${isSelected ? 'var(--color-primary)' : 'var(--color-border)'}`, borderRadius: '8px', overflow: 'hidden' }}>

                                                        {/* Date Header: Clickable to select */}
                                                        <button
                                                            style={{
                                                                width: '100%', padding: '12px', textAlign: 'center', border: 'none', cursor: 'pointer',
                                                                background: isSelected ? 'var(--color-primary)' : 'var(--color-surface)',
                                                                color: isSelected ? '#0A0A0B' : 'var(--color-text)',
                                                                borderBottom: `1px solid ${isSelected ? 'var(--color-primary)' : 'var(--color-border)'}`,
                                                                fontWeight: 600, fontSize: '0.95rem'
                                                            }}
                                                            onClick={() => handleDateSelect(dateObj)}
                                                        >
                                                            {dateObj.shortDateStr}
                                                        </button>

                                                        {/* Time Slots: Only show if this date is selected */}
                                                        {isSelected && (
                                                            <div className="fade-in" style={{ padding: '12px', background: 'var(--color-bg)' }}>
                                                                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '8px' }}>
                                                                    {entry.slots.map(time => (
                                                                        <button
                                                                            key={time}
                                                                            className={`time-pill ${formData.time === time ? 'active' : ''}`}
                                                                            onClick={() => handleTimeSelect(time)}
                                                                        >
                                                                            {time}
                                                                        </button>
                                                                    ))}
                                                                </div>
                                                            </div>
                                                        )}
                                                    </div>
                                                )
                                            })}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>

                        <div style={{ marginTop: '2rem', display: 'flex', justifyContent: 'space-between', borderTop: '1px solid var(--color-border)', paddingTop: '1.5rem' }}>
                            <button className="btn-secondary" onClick={() => setStep(2)}><ChevronLeft size={18} /> Change Exact Location</button>
                            <button className="btn-primary" disabled={!formData.time || !formData.selectedDate} onClick={handleNext}>
                                Continue to Service <ChevronRight size={18} />
                            </button>
                        </div>
                    </div>
                )}


                {/* STEP 4: SERVICE */}
                {step === 4 && (
                    <div className="fade-in">
                        <h2 className="mb-4" style={{ fontSize: '1.25rem' }}>4. Select Service</h2>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            {SERVICES.map(s => (
                                <button
                                    key={s.id}
                                    className={`service-card ${formData.service?.id === s.id ? 'active' : ''}`}
                                    onClick={() => setFormData({ ...formData, service: s })}
                                >
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%', marginBottom: '4px' }}>
                                        <span style={{ fontWeight: 600, fontSize: '1.1rem' }}>{s.name}</span>
                                        <span style={{ fontWeight: 700, color: 'var(--color-primary)' }}>${s.price}</span>
                                    </div>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>
                                        <Clock size={14} /> {s.duration}
                                    </div>
                                </button>
                            ))}
                        </div>

                        <div style={{ marginTop: '2rem', display: 'flex', justifyContent: 'space-between', borderTop: '1px solid var(--color-border)', paddingTop: '1.5rem' }}>
                            <button className="btn-secondary" onClick={handleBack}><ChevronLeft size={18} /> Back</button>
                            <button className="btn-primary" disabled={!formData.service} onClick={handleNext}>
                                Continue to Details <ChevronRight size={18} />
                            </button>
                        </div>
                    </div>
                )}


                {/* STEP 5: DETAILS & CONFIRMATION */}
                {step === 5 && (
                    <div className="fade-in">
                        <h2 className="mb-4" style={{ fontSize: '1.25rem' }}>5. Final Details</h2>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2.5rem' }}>
                            <div className="form-group">
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600, fontSize: '0.9rem' }}>Full Name</label>
                                <input
                                    type="text"
                                    className="input-field"
                                    placeholder="Enter your name"
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                />
                            </div>
                            <div className="form-group">
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600, fontSize: '0.9rem' }}>Mobile Number</label>
                                <input
                                    type="tel"
                                    className="input-field"
                                    placeholder="For reservation updates"
                                    value={formData.phone}
                                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                />
                            </div>


                        </div>

                        <div style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)', borderRadius: '8px', overflow: 'hidden', marginBottom: '2rem' }}>
                            <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--color-border)' }}>
                                <div style={{ fontWeight: 700, fontSize: '1.2rem', marginBottom: '1rem', color: 'var(--color-primary)' }}>{formData.service?.name}</div>

                                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', color: 'var(--color-text)' }}>
                                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                                        <CalendarIcon size={20} style={{ color: 'var(--color-text-muted)', flexShrink: 0, marginTop: '2px' }} />
                                        <div>
                                            <div style={{ fontWeight: 600 }}>{formData.selectedDate?.fullDateStr}</div>
                                            <div style={{ color: 'var(--color-text-muted)' }}>At {formData.time}</div>
                                        </div>
                                    </div>

                                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                                        {isMicroAnchor ? <Home size={20} style={{ color: 'var(--color-text-muted)', flexShrink: 0, marginTop: '2px' }} /> : <Building size={20} style={{ color: 'var(--color-text-muted)', flexShrink: 0, marginTop: '2px' }} />}
                                        <div>
                                            <div style={{ fontWeight: 600 }}>
                                                {formData.microLocation === 'Other' && formData.customMicroLocation
                                                    ? formData.customMicroLocation
                                                    : formData.microLocation || `Parked at ${formData.locationGroup?.name}`}
                                            </div>
                                            <div style={{ color: 'var(--color-text-muted)' }}>
                                                {formData.locationGroup?.name}, {formData.locationGroup?.zone}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div style={{ padding: '1.25rem 1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'var(--color-bg)' }}>
                                <span style={{ fontWeight: 600, color: 'var(--color-text-muted)' }}>Total Due at Service</span>
                                <span style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--color-primary)' }}>${formData.service?.price}</span>
                            </div>
                        </div>

                        {submitError && (
                            <div className="fade-in" style={{ padding: '1rem', background: 'rgba(229, 62, 62, 0.1)', border: '1px solid #E53E3E', color: '#FC8181', borderRadius: '8px', marginBottom: '1.5rem', fontSize: '0.9rem', textAlign: 'center' }}>
                                {submitError}
                            </div>
                        )}

                        <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid var(--color-border)', paddingTop: '1.5rem' }}>
                            <button className="btn-secondary" onClick={handleBack} disabled={isSubmitting}><ChevronLeft size={18} /> Back</button>
                            <button
                                className="btn-primary"
                                disabled={!formData.name || !formData.phone || !formData.microLocation || (formData.microLocation === 'Other' && !formData.customMicroLocation) || isSubmitting}
                                onClick={handleSubmit}
                                style={{ background: 'var(--color-success)' }}
                            >
                                {isSubmitting ? 'Confirming...' : 'Confirm Appointment'} {!isSubmitting && <CheckCircle size={18} />}
                            </button>
                        </div>
                    </div>
                )}

            </div>

            <style>{`
                /* Location Cards */
                .location-card {
                    background: var(--color-surface);
                    border: 1px solid var(--color-border);
                    border-radius: 8px;
                    padding: 1.25rem;
                    cursor: pointer;
                    text-align: left;
                    transition: all 0.2s;
                    width: 100%;
                }
                .location-card:hover {
                    border-color: var(--color-text-muted);
                    background: var(--color-bg);
                }
                .location-card.active {
                    border-color: var(--color-primary);
                    background: var(--color-bg);
                    box-shadow: 0 0 0 1px var(--color-primary);
                }

                /* Time Pills */
                .time-pill {
                    background: var(--color-surface);
                    border: 1px solid var(--color-border);
                    border-radius: 4px;
                    padding: 8px;
                    font-size: 0.85rem;
                    font-weight: 600;
                    color: var(--color-text);
                    cursor: pointer;
                    transition: all 0.2s;
                    width: 100%;
                }
                .time-pill:hover {
                    border-color: var(--color-primary);
                    color: var(--color-primary);
                }
                .time-pill.active {
                    background: var(--color-primary);
                    border-color: var(--color-primary);
                    color: #0A0A0B;
                }

                /* Service Cards */
                .service-card {
                    background: var(--color-surface);
                    border: 1px solid var(--color-border);
                    border-radius: 8px;
                    padding: 1.25rem;
                    cursor: pointer;
                    text-align: left;
                    transition: all 0.2s;
                    color: var(--color-text);
                    width: 100%;
                }
                .service-card:hover { border-color: var(--color-text-muted); }
                .service-card.active {
                    border-color: var(--color-primary);
                    background: var(--color-bg);
                    box-shadow: 0 0 0 1px var(--color-primary);
                }

                /* Input Fields */
                .input-field {
                    width: 100%;
                    padding: 12px 14px;
                    border: 1px solid var(--color-border);
                    border-radius: 6px;
                    font-size: 1rem;
                    background: var(--color-bg);
                    color: var(--color-text);
                    transition: border-color 0.2s;
                    font-family: inherit;
                }
                .input-field:focus {
                    outline: none;
                    border-color: var(--color-primary);
                    box-shadow: 0 0 0 3px rgba(201, 169, 110, 0.15);
                }
            `}</style>
        </div>
    );
}
