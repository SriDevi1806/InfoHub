import { useState } from 'react';
import Weather from './components/Weather';
import Converter from './components/Converter';
import Quote from './components/Quote';

export default function App() {
  const [tab, setTab] = useState('weather');

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500">
      <div className="w-full max-w-md bg-white p-6 rounded-2xl shadow-2xl text-center transform transition-all hover:scale-[1.01]">
        <h1 className="text-3xl font-extrabold text-indigo-700 mb-6 drop-shadow-md">
          🌐 InfoHub
        </h1>

        <div className="flex justify-center space-x-3 mb-6">
          <button
            onClick={() => setTab('weather')}
            className={`px-4 py-2 rounded-lg font-semibold transition-all ${
              tab === 'weather'
                ? 'bg-indigo-600 text-white shadow-md'
                : 'bg-gray-100 hover:bg-indigo-100 text-indigo-600'
            }`}
          >
            Weather
          </button>
          <button
            onClick={() => setTab('converter')}
            className={`px-4 py-2 rounded-lg font-semibold transition-all ${
              tab === 'converter'
                ? 'bg-indigo-600 text-white shadow-md'
                : 'bg-gray-100 hover:bg-indigo-100 text-indigo-600'
            }`}
          >
            Currency
          </button>
          <button
            onClick={() => setTab('quote')}
            className={`px-4 py-2 rounded-lg font-semibold transition-all ${
              tab === 'quote'
                ? 'bg-indigo-600 text-white shadow-md'
                : 'bg-gray-100 hover:bg-indigo-100 text-indigo-600'
            }`}
          >
            Quote
          </button>
        </div>

        <div className="mt-4">
          {tab === 'weather' && <Weather />}
          {tab === 'converter' && <Converter />}
          {tab === 'quote' && <Quote />}
        </div>
      </div>
    </div>
  );
}
