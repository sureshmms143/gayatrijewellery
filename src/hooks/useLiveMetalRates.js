import { useState, useEffect } from 'react';

export function useLiveMetalRates() {
  const [rates, setRates] = useState({
    gold22k: 11560, // Today's Telangana 22K fallback
    gold18k: 9458,  // 18K fallback
    silver: 158,    // Silver per gm fallback
  });

  useEffect(() => {
    const fetchLiveRates = async () => {
      const CACHE_KEY = 'geetha_goldapi_rates_v3';
      const cached = JSON.parse(localStorage.getItem(CACHE_KEY));
      const SIX_HOURS = 6 * 60 * 60 * 1000; // Save free quota (4 calls/day)

      if (cached && Date.now() - cached.timestamp < SIX_HOURS) {
        setRates(cached.data);
        return;
      }

      try {
        const headers = {
          'x-access-token': 'YOUR_GOLDAPI_KEY', // <-- Mee GoldAPI key ikkada pettandi
          'Content-Type': 'application/json',
        };

        const [goldRes, silverRes] = await Promise.all([
          fetch('https://goldapi.io', { headers }),
          fetch('https://goldapi.io', { headers }),
        ]);

        const goldData = await goldRes.json();
        const silverData = await silverRes.json();

        // GoldAPI direct ga price_gram_22k & price_gram_18k isthundi!
        if (goldData?.price_gram_22k && silverData?.price_gram_24k) {
          // +10% Indian Import Duty & Retail Bullion Premium adjustment
          const updated = {
            gold22k: Math.round(goldData.price_gram_22k * 1.10),
            gold18k: Math.round(goldData.price_gram_18k * 1.10),
            silver: Math.round(silverData.price_gram_24k * 1.10),
          };

          setRates(updated);
          localStorage.setItem(
            CACHE_KEY,
            JSON.stringify({ data: updated, timestamp: Date.now() })
          );
        }
      } catch (error) {
        console.error('GoldAPI fetch failed:', error);
      }
    };

    fetchLiveRates();
  }, []);

  return rates;
}
