import { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      {/* Card */}
      <div className="p-6 bg-white rounded-2xl shadow-md w-80 text-center">
        {/* Title */}
        <div className="text-2xl font-bold mb-4">Counter</div>

        {/* Counter Value */}
        <div className="text-xl font-mono mb-6">{count}</div>

        {/* Button Row */}
        <div className="flex gap-4">
          <button
            onClick={() => setCount(count -10)}
            className="flex-1 p-4 bg-green-500 text-white rounded-lg hover:bg-green-600 transition"
          >
            Increment
          </button>

          <button
            onClick={() => setCount(count + 15)}
            className="flex-1 p-4 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
          >
            Decrement
          </button>
        </div>
      </div>
    </div>
  );
}
