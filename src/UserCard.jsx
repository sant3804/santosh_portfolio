
import { useState } from "react";

export default function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [forgot, setForgot] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle login logic here
    alert(`Login: ${email}\nPassword: ${password}`);
  };

  const handleForgot = () => {
    setForgot(true);
    // Handle forgot password logic here
    alert("Password reset link sent to your email.");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200 py-8">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl border border-gray-200 p-8 flex flex-col items-center">
        <img src="https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg" alt="Amazon" className="h-10 mb-8" />
        <form
          onSubmit={handleSubmit}
          className="w-full flex flex-col items-center"
        >
          <h1 className="text-2xl font-bold mb-4 text-gray-800">Sign in</h1>
          <div className="w-full flex flex-col items-center justify-center">
            <div className="w-full flex flex-col gap-5 items-center">
              <div className="w-full flex flex-col gap-1">
                <label className="text-sm font-semibold text-gray-700" htmlFor="email">Email or mobile phone number</label>
                <input
                  id="email"
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-yellow-400 transition w-full"
                  required
                />
              </div>
              <div className="w-full flex flex-col gap-1">
                <label className="text-sm font-semibold text-gray-700" htmlFor="password">Password</label>
                <input
                  id="password"
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-yellow-400 transition w-full"
                  required
                />
              </div>
              <div className="w-full flex justify-between items-center">
                <button
                  type="button"
                  onClick={handleForgot}
                  className="text-blue-600 text-xs hover:underline"
                >
                  Forgot your password?
                </button>
              </div>
              <button
                type="submit"
                className="w-full bg-yellow-400 hover:bg-yellow-500 text-gray-900 rounded-md px-4 py-2 font-semibold border border-yellow-500 shadow-sm transition"
              >
                Sign in
              </button>
              {forgot && (
                <p className="text-green-600 text-xs text-center mt-2">Check your email for reset instructions.</p>
              )}
            </div>
          </div>
        </form>
        <div className="text-xs text-gray-600 text-center mt-8 px-2">
          By continuing, you agree to Amazon's <span className="text-blue-600 hover:underline cursor-pointer">Conditions of Use</span> and <span className="text-blue-600 hover:underline cursor-pointer">Privacy Notice</span>.
        </div>
        <div className="flex items-center w-full my-8">
          <div className="flex-grow border-t border-gray-300"></div>
          <span className="mx-3 text-gray-400 text-xs">New to Amazon?</span>
          <div className="flex-grow border-t border-gray-300"></div>
        </div>
        <button className="w-full bg-gradient-to-r from-yellow-300 to-yellow-400 border border-yellow-500 rounded-md px-4 py-2 text-sm font-semibold hover:from-yellow-400 hover:to-yellow-500 transition">Create your Amazon account</button>
      </div>
    </div>
  );
}
