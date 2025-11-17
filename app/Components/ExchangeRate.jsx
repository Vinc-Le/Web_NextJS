'use client';
import React, { useState, useEffect, useCallback } from 'react';

function ExchangeRate() {
    const [rateDisplay, setRateDisplay] = useState('Loading...');
    const [timestamp, setTimestamp] = useState('Fetching latest rate...');
    const [isLoading, setIsLoading] = useState(true);

    const fetchExchangeRate = useCallback(async () => {
        setIsLoading(true);
        setRateDisplay('Loading...');
        setTimestamp('Fetching latest rate...');
        
        try {
            const response = await fetch('https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/usd.json');
            if (!response.ok) throw new Error('Network response was not ok');

            const data = await response.json();
            const rate = data.usd.vnd;

            const formattedRate = rate.toLocaleString('vi-VN', { 
                minimumFractionDigits: 0, 
                maximumFractionDigits: 2 
            });

            setRateDisplay(`1 USD = ${formattedRate} VND`);
                const now = new Date();
                setTimestamp(`Updated: ${now.toLocaleTimeString('vi-VN')}`);
        } catch (error) {
            console.error('Error getting exchange rate:', error);
            setRateDisplay('Error');
            setTimestamp('Could not fetch data.');
        } finally {
            setIsLoading(false); 
        }
    }, []);

    useEffect(() => {
        fetchExchangeRate();
    }, [fetchExchangeRate]);

    const handleRefresh = (event) => {
        event.preventDefault(); 
        if (!isLoading) {
            fetchExchangeRate();
        }
    };

    return (
        <section className="services" id="exchange-rate">
            <h2 className="heading"><span>Exchange Rate</span></h2>

            <div className="services-container">
                <div className="services-box" id="rate-box">
                    <i className='bx bx-dollar-circle'></i>
                    <h3>USD → VND</h3>
                    <h4 id="rate-display">{rateDisplay}</h4>
                    <p id="rate-timestamp">{timestamp}</p>
                    
                    <a 
                        href="#" 
                        className="btn" 
                        id="refresh-rate-btn" 
                        onClick={handleRefresh}
                        style={{ opacity: isLoading ? 0.7 : 1, pointerEvents: isLoading ? 'none' : 'auto' }}
                    >
                        {isLoading ? 'Refreshing...' : 'Refresh'}
                    </a>
                </div>
            </div>
        </section>
    );
}

export default ExchangeRate;