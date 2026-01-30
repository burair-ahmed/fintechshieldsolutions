"use client"
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';

const TaxoraPopup = () => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        // Show popup after a short delay
        const timer = setTimeout(() => {
            setIsVisible(true);
        }, 1000);

        return () => clearTimeout(timer);
    }, []);

    const handleClose = () => {
        setIsVisible(false);
    };

    if (!isVisible) return null;

    return (
        <div className="taxora-popup-overlay" style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            backgroundColor: 'rgba(0, 0, 0, 0.7)',
            zIndex: 9999,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            padding: '20px'
        }}>
            <div className="taxora-popup-content" style={{
                position: 'relative',
                backgroundColor: '#fff',
                padding: '40px',
                borderRadius: '15px',
                maxWidth: '600px',
                width: '100%',
                textAlign: 'center',
                boxShadow: '0 5px 30px rgba(0,0,0,0.3)',
                animation: 'fadeInUp 0.5s ease-out'
            }}>
                <button 
                    onClick={handleClose}
                    style={{
                        position: 'absolute',
                        top: '15px',
                        right: '15px',
                        background: 'none',
                        border: 'none',
                        fontSize: '24px',
                        cursor: 'pointer',
                        color: '#333'
                    }}
                >
                    &times;
                </button>

                <div className="popup-header mb-20">
                    <h2 style={{ fontSize: '28px', marginBottom: '10px' }}>Introducing <strong>Taxora</strong></h2>
                    <h5 className="sub-title text-primary" style={{ color: '#d33383', fontSize: '18px' }}>Premier Taxation Department</h5>
                </div>

                <div className="popup-body mb-30">
                    <p style={{ fontSize: '16px', lineHeight: '1.6', color: '#666' }}>
                        Fintech Shield Solutions is proud to announce our specialized taxation department. 
                        Taxora brings you expert solutions for individual and business tax filings, 
                        planning, and compliance.
                    </p>
                </div>

                <div className="popup-footer">
                    <Link href="/taxora" className="btn btn-gradient circle btn-md" onClick={handleClose}>
                        Explore Taxora Services
                    </Link>
                </div>
            </div>
            <style jsx>{`
                @keyframes fadeInUp {
                    from {
                        opacity: 0;
                        transform: translate3d(0, 40px, 0);
                    }
                    to {
                        opacity: 1;
                        transform: translate3d(0, 0, 0);
                    }
                }
            `}</style>
        </div>
    );
};

export default TaxoraPopup;
