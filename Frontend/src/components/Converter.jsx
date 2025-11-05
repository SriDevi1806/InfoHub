import { useState } from 'react';
import { convertCurrency } from '../services/api';

export default function Converter() {
  const [amount, setAmount] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleConvert = async (e) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);
    try {
      const res = await convertCurrency(amount, 'INR', 'USD');
      setResult(res.result);
    } catch (error) {
      setResult('Error');
    }
    setLoading(false);
  };

  return (
    <div className="flex flex-col items-center text-center">
      <h2 className="text-2xl font-semibold text-indigo-700 mb-4">
        💱 Currency Converter
      </h2>

      <form
        onSubmit={handleConvert}
        className="flex flex-col sm:flex-row items-center space-y-3 sm:space-y-0 sm:space-x-3 mb-6"
      >
        <input
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="Enter amount (INR)"
          className="border-2 border-indigo-400 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-gray-700"
        />
        <button
          type="submit"
          className="bg-indigo-600 text-white px-5 py-2 rounded-lg hover:bg-indigo-700 transition-all font-medium shadow-md"
        >
          {loading ? 'Converting...' : 'Convert'}
        </button>
      </form>

      {result && result !== 'Error' && (
        <div className="bg-indigo-50 p-4 rounded-xl shadow-inner w-full sm:w-80">
          <p className="text-lg font-semibold text-gray-800">
            💵 USD: <span className="text-indigo-700">{result.toFixed(2)}</span>
          </p>
        </div>
      )}

      {result === 'Error' && (
        <p className="text-red-600 font-medium">Conversion failed. Try again.</p>
      )}
    </div>
  );
}
