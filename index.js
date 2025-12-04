
import { useState, useEffect } from 'react';
import Image from 'next/image';
import logo from '../public/logo.png';

export default function Home() {
  const [availableNumbers, setAvailableNumbers] = useState([]);
  const [results, setResults] = useState([]);
  const [name, setName] = useState('');
  const [lastDraw, setLastDraw] = useState(null);
  const [message, setMessage] = useState('');

  useEffect(() => {
    const savedResults = JSON.parse(localStorage.getItem('weLastResults')) || [];
    const allNumbers = Array.from({ length: 65 }, (_, i) => i.toString().padStart(2, '0'));
    const remaining = allNumbers.filter(n => !savedResults.map(r => r.number).includes(n));
    setResults(savedResults);
    setAvailableNumbers(remaining);
  }, []);

  const handleDraw = () => {
    if (!name) {
      setMessage('Vui lòng nhập tên!');
      return;
    }
    if (availableNumbers.length === 0) {
      setMessage('Tất cả số đã được bốc!');
      return;
    }
    const index = Math.floor(Math.random() * availableNumbers.length);
    const number = availableNumbers[index];
    const newResult = { name, number };
    const updatedResults = [...results, newResult];
    const updatedAvailable = availableNumbers.filter((_, i) => i !== index);

    setResults(updatedResults);
    setAvailableNumbers(updatedAvailable);
    setLastDraw(newResult);
    setName('');
    setMessage('');
    localStorage.setItem('weLastResults', JSON.stringify(updatedResults));
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-start bg-gradient-to-br from-blue-100 to-indigo-200 p-6">
      <div className="flex items-center gap-4 mb-4">
        <Image src={logo} alt="WeLAST Logo" width={80} height={80} />
        <h1 className="text-3xl font-bold text-yellow-600">WeLAST Lucky Draw</h1>
      </div>

      <div className="bg-white rounded-xl shadow-lg p-6 max-w-md w-full">
        <input
          type="text"
          placeholder="Nhập tên của bạn..."
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full border rounded-lg p-2 text-center focus:ring focus:ring-blue-300 mb-4"
        />
        <button
          onClick={handleDraw}
          className="w-full bg-yellow-500 hover:bg-yellow-600 text-white py-2 rounded-xl font-bold mb-4"
        >
          Bốc số 🎯
        </button>
        {message && <p className="text-red-600 text-center mb-2">{message}</p>}
        {lastDraw && (
          <div className="text-center mb-4">
            <p className="text-lg font-medium text-gray-700">{lastDraw.name} bốc được số:</p>
            <p className="text-5xl font-extrabold text-indigo-700 mt-2">{lastDraw.number}</p>
          </div>
        )}
        <div className="max-h-64 overflow-y-auto bg-gray-100 p-3 rounded-lg border">
          {results.length === 0 ? (
            <p className="text-gray-500 text-center">Chưa có ai bốc số...</p>
          ) : (
            <ul>
              {results.map((r, i) => (
                <li key={i} className="flex justify-between py-1 border-b last:border-none">
                  <span>{r.name}</span>
                  <span className="font-bold">{r.number}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
        <p className="mt-4 text-sm text-gray-500 text-center">Số còn lại: {availableNumbers.length}/65</p>
      </div>
    </div>
  );
}
