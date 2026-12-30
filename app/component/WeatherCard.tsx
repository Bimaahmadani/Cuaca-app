
import { useState } from 'react';
import { MapIcon } from './icon';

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
    cloudcover: number;
    icon:string;
    pressure: number;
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
    month: 'short',
    // year: 'numeric',
  };

  const weatherIcons: Record<string, string> = {
  'clear-day': '☀️',
  'clear-night': '🌙',
  'partly-cloudy-day': '🌤️',
  'partly-cloudy-night': '☁️',
  'cloudy': '☁️',
  'rain': '🌧️',
  'snow': '🌨️',
  'fog': '🌫️',
  'wind': '💨',
};

const icon = weatherIcons[weatherData.currentConditions.icon] ?? '🌤️';

  return (
    <section className="weather-card mt-4">
      {/* Nama kota atau alamat lokasi hasil pencarian. */}
        <div className="flex items-center gap-1 mb-2">
          <MapIcon/>
          <h2 className="city text-base font-medium">
            {weatherData.resolvedAddress}
          </h2>
        </div>

      {/* current weather card & details */}
      <div className="weather-info flex flex-wrap gap-4 bg-linear-to-b from-gray-100/40 to-gray-700/40 border-2 border-gray-400 rounded-2xl p-4">
         
         <div className="w-full">
            {/* Tanggal berdasarkan waktu pengamatan cuaca. */}
            <p className="date font-medium mb-2 text-gray-300">
              {weatherDate.toLocaleDateString('us-Us', dateOptions)}
            </p>
         </div>
        

        {/* Menampilkan suhu dan tombol pergantian satuan. */}
        <div className="temperature flex text-6xl font-medium text-gray-100">
          {/* weather icon */}
          {icon}
          
          {/* temperature */}
          {renderTemperature(current.temp)}
          <div className="flex flex-col justify-start items-baseline ml-2">
            <button
              type="button"
              onClick={toggleTemperature}
              className="temp-unit text-lg font-medium"
              aria-label="Change temperature unit"
            >
              {isCelsius ? '°C' : '°F'}
            </button>
          </div>
        </div>

         {/* Deskripsi kondisi cuaca. */}
          <div className="description flex flex-col">
            <p className="text-xl font-semibold">{current.conditions}</p>
            <p className="text-base font-Light text-gray-400">Feels like 
              {renderTemperature(current.temp + (isCelsius ? 2 : 3))}°</p>
          </div>

          {/* Informasi tambahan mengenai cuaca. */}
          <div className="flex justify-between mt-4 w-full">
            <div className="flex flex-col gap-1 items-start">
              <p className="text-sm font-light text-gray-400">Wind speed</p>
               <p className="text-sm font-light text-gray-100">{current.windspeed} km/h</p>
            </div>
            <div className="flex flex-col gap-1 items-start">
                <p className="text-sm font-light text-gray-400">Humidity</p>
                <p className="text-sm font-light text-gray-100">{current.humidity} %</p>
            </div>
            <div className="flex flex-col gap-1 items-start">
              <p className="text-sm font-light text-gray-400">Pressure</p>
              <p className="text-sm font-light text-gray-100">{current.pressure} mb</p>
            </div>
            <div className="flex flex-col gap-1 items-start">
              <p className="text-sm font-light text-gray-400">Cloud Cover</p>
              <p className="text-sm font-light text-gray-100">{current.cloudcover} %</p>
            </div>
          </div>

      </div>

    </section>
  );
}
