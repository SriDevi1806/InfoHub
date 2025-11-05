import { useState } from 'react';
import { getQuote } from '../services/api';

export default function Quote() {
  const [quote, setQuote] = useState('');
  const [loading, setLoading] = useState(false);

  const handleClick = async () => {
    setLoading(true);
    const res = await getQuote();
    setQuote(res.quote);
    setLoading(false);
  };

  return (
    <div className="flex flex-col items-center text-center">
      <h2 className="text-2xl font-semibold text-indigo-700 mb-4">
        💬 Motivational Quote
      </h2>

      <button
        onClick={handleClick}
        className="bg-indigo-600 text-white px-5 py-2 rounded-lg hover:bg-indigo-700 transition-all font-medium shadow-md"
      >
        {loading ? 'Generating...' : 'Generate Quote'}
      </button>

      {quote && (
        <div className="mt-6 bg-indigo-50 p-4 rounded-xl shadow-inner w-full sm:w-80">
          <p className="text-gray-800 italic font-medium">
            “{quote}”
          </p>
        </div>
      )}
    </div>
  );
}
