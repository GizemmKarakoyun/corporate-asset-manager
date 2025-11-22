'use client';

import { useState } from 'react';

export default function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div className="p-4 bg-gray-800 text-white rounded-lg mt-4">
      <p className="text-2xl mb-2">Sayı: {count}</p>
      <button 
        className="bg-blue-500 px-4 py-2 rounded hover:bg-blue-600"
        onClick={() => setCount(count + 1)}
      >
        Artır +
      </button>
    </div>
  );
}
