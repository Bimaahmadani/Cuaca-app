'use client'

import { useState } from 'react';
import WeatherForm from './WeatherForm';
import WeatherCard, {
  type VisualCrossingWeather,
} from './WeatherCard';

export default function WeatherApp() {
  // State untuk menyimpan input kota dari pengguna.
  const [city, setCity] = useState('');

  // Menyimpan data cuaca yang diterima dari route.ts.
  const [weather, setWeather] =   useState<VisualCrossingWeather | null>(null);

  // Mengontrol status loading selama request berlangsung.
  const [loading, setLoading] = useState(false);

  // Menyimpan pesan error jika request gagal.
  const [error, setError] = useState('');

  const fetchWeather = async (): Promise<void> => {
    // Menghapus spasi di awal dan akhir input.
    const searchCity = city.trim();

    // Validasi input sebelum mengirim request.
    if (!searchCity) {
      setError('Please enter a city name.');
      setWeather(null);
      return;
    }

    // Mengaktifkan loading dan menghapus error sebelumnya.
    setLoading(true);
    setError('');

    try {
      // Mengirim GET request ke Route Handler milik Next.js.
      // Nama kota dikirim sebagai query parameter.
      const response = await fetch(
        `/api/weather?city=${encodeURIComponent(searchCity)}`
      );

      // Mengubah response JSON menjadi objek JavaScript.
      const result = await response.json();

      // Memeriksa status HTTP dari route.ts.
      if (!response.ok) {
        throw new Error(
          result.error || 'Failed to fetch weather data.'
        );
      }

      // Menyimpan data cuaca dari properti data.
      setWeather(result.data);

    } catch (err) {
      // Menangani error dari request maupun proses parsing.
      setError(
        err instanceof Error
          ? err.message
          : 'An unexpected error occurred.'
      );

      setWeather(null);

    } finally {
      // Mematikan loading baik request berhasil maupun gagal.
      setLoading(false);
    }
  };

  return (
    <main className="flex flex-col gap-4 py-4 px-20">
      <WeatherForm
        city={city}
        setCity={setCity}
        fetchWeather={fetchWeather}
      />

      {loading && <p>Loading weather data...</p>}

      {error && <p className="text-red-500">{error}</p>}

      <WeatherCard weatherData={weather} />
    </main>
  );
}
