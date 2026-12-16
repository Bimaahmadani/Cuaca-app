
import { useState } from 'react';

// Mendefinisikan struktur data cuaca yang kita gunakan.
// Tipe ini mengikuti struktur response Visual Crossing.
export interface VisualCrossingWeather {
  resolvedAddress: string;

  currentConditions: {
    datetimeEpoch: number;
    temp: number;
    conditions: string;
    windspeed: number;
    humidity: number;
  };
}

// Mendefinisikan tipe props yang diterima WeatherCard.
interface WeatherCardProps {
  weatherData: VisualCrossingWeather | null;
}

export default function WeatherCard({
  weatherData,
}: WeatherCardProps) {
  // Mengatur satuan suhu.
  // true = Celsius, false = Fahrenheit.
  const [isCelsius, setIsCelsius] = useState(true);

  // Mengubah satuan suhu ketika tombol diklik.
  const toggleTemperature = () => {
    setIsCelsius((previous) => !previous);
  };

  // Mengonversi suhu Celsius ke Fahrenheit.
  const renderTemperature = (temperature: number) => {
    if (isCelsius) {
      return Math.round(temperature);
    }

    return Math.round((temperature * 9) / 5 + 32);
  };

  // Jika belum ada data cuaca, jangan tampilkan card.
  if (!weatherData) {
    return null;
  }

  // Mengambil informasi kondisi cuaca saat ini.
  const current = weatherData.currentConditions;

  // Mengonversi Unix timestamp menjadi tanggal JavaScript.
  const weatherDate = new Date(current.datetimeEpoch * 1000);

  // Mengatur format tanggal yang akan ditampilkan.
  const dateOptions: Intl.DateTimeFormatOptions = {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  };

  return (
    <section className="weather-card">
      {/* Nama kota atau alamat lokasi hasil pencarian. */}
      <h2 className="city">
        {weatherData.resolvedAddress}
      </h2>

      {/* Tanggal berdasarkan waktu pengamatan cuaca. */}
      <p className="date">
        {weatherDate.toLocaleDateString('id-ID', dateOptions)}
      </p>

      {/* Menampilkan suhu dan tombol pergantian satuan. */}
      <div className="temperature">
        {renderTemperature(current.temp)}

        <span>
          <button
            type="button"
            onClick={toggleTemperature}
            className="temp-unit"
            aria-label="Change temperature unit"
          >
            {isCelsius ? '°C | °F' : '°F | °C'}
          </button>
        </span>
      </div>

      {/* Deskripsi kondisi cuaca. */}
      <p className="description">
        {current.conditions}
      </p>

      {/* Informasi tambahan mengenai cuaca. */}
      <div className="weather-details">

        {/* Kecepatan angin. */}
        <div className="col">
          <div>
            <p>{current.windspeed} km/h</p>
            <p>Wind speed</p>
          </div>
        </div>

        {/* Tingkat kelembapan udara. */}
        <div className="col">
          <div>
            <p>{current.humidity} %</p>
            <p>Humidity</p>
          </div>
        </div>

      </div>
    </section>
  );
}
