import { useState } from 'react';
import { getWeather } from '../services/api';

export default function Weather() {
  const [city, setCity] = useState('');
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleFetch = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setData(null);
    try {
      const result = await getWeather(city);
      setData(result);
    } catch (err) {
      setError('City not found or API error');
    }
    setLoading(false);
  };

  return (
    <div className="flex flex-col items-center">
      <h2 className="text-2xl font-semibold text-indigo-700 mb-4">
        🌦 Weather Info
      </h2>

      <form
        onSubmit={handleFetch}
        className="flex flex-col sm:flex-row items-center space-y-3 sm:space-y-0 sm:space-x-3 mb-6"
      >
        <input
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Enter city"
          className="border-2 border-indigo-400 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-gray-700"
        />
        <button
          type="submit"
          className="bg-indigo-600 text-white px-5 py-2 rounded-lg hover:bg-indigo-700 transition-all font-medium"
        >
          Get Weather
        </button>
      </form>

      {loading && (
        <p className="text-gray-600 animate-pulse">Fetching data...</p>
      )}
      {error && (
        <p className="text-red-600 font-medium mt-2">{error}</p>
      )}

      {data && (
        <div className="mt-4 bg-indigo-50 rounded-xl p-4 w-full sm:w-80 shadow-md text-gray-700">
          <p className="text-lg font-semibold">
            Temperature: <span className="text-indigo-700">{data.temperature}°C</span>
          </p>
          <p>Feels Like: {data.feels_like}°C</p>
          <p className="italic capitalize">{data.description}</p>
        </div>
      )}
    </div>
  );
}
