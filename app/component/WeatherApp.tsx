
'use client'

import { useState } from 'react';
import WeatherForm from './WeatherForm';

export default function WeatherApp() {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState<unknown>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchWeather = async (): Promise<void> => {
    const searchCity = city.trim();

    if (!searchCity) {
      setError('Please enter a city name.');
      return;
    }

    const apiKey = process.env.NEXT_PUBLIC_VISUALCR_API_KEY;

    if (!apiKey) {
      setError('API key is not configured.');
      return;
    }

    const url = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${encodeURIComponent(searchCity)}?key=${apiKey}`;

    setLoading(true);
    setError('');

    try {
      const response = await fetch(url);

      if (!response.ok) {
        const errorMessage = await response.text();
        throw new Error(errorMessage || 'Failed to fetch weather data.');
      }

      const data = await response.json();

      setWeather(data);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'An unexpected error occurred.'
      );
      setWeather(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex flex-col gap-4 p-4">
      <WeatherForm
        city={city}
        setCity={setCity}
        fetchWeather={fetchWeather}
      />

      {loading && <p>Loading weather data...</p>}

      {error && <p className="text-red-500">{error}</p>}

      {/* WeatherCard akan ditambahkan pada tahap berikutnya */}
    </main>
  );
}
