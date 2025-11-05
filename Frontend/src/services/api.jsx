const BASE_URL = import.meta.env.VITE_API_BASE || 'http://localhost:5000/api';


export async function getWeather(city) {
const res = await fetch(`${BASE_URL}/weather?city=${city}`);
if (!res.ok) throw new Error('Weather not found');
return res.json();
}


export async function convertCurrency(amount, from, to) {
const res = await fetch(`${BASE_URL}/convert?amount=${amount}&from=${from}&to=${to}`);
if (!res.ok) throw new Error('Conversion error');
return res.json();
}


export async function getQuote() {
const res = await fetch(`${BASE_URL}/quote`);
if (!res.ok) throw new Error('Quote fetch failed');
return res.json();
}