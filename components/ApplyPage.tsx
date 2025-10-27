
import React, { useState } from 'react';

interface SignUpPageProps {
  onNavigate: (page: string) => void;
  onSignUp: (email: string, password: string) => boolean;
}

const ApplyPage: React.FC<SignUpPageProps> = ({ onNavigate, onSignUp }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email.trim() || !password.trim() || !confirmPassword.trim()) {
      setError('All fields are required.');
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    if (password.length < 8) {
      setError('Password must be at least 8 characters long.');
      return;
    }

    const signUpSuccess = onSignUp(email, password);
    if (signUpSuccess) {
      onNavigate('home');
    }
  };

  const handleLoginClick = (e: React.MouseEvent) => {
    e.preventDefault();
    onNavigate('login');
  };

  return (
    <div className="animate-fade-in py-16 md:py-20 bg-brand-light-gray flex items-center justify-center min-h-full">
      <div className="container mx-auto px-6">
        <div className="max-w-md mx-auto bg-white rounded-lg shadow-xl p-8 md:p-12">
          <div className="text-center mb-8">
            <h1 className="font-serif text-4xl font-bold text-brand-dark">
              Create an Account
            </h1>
            <p className="text-gray-600 mt-2">Join our community to read and engage.</p>
          </div>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-6">
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-brand-teal focus:border-brand-teal sm:text-sm bg-white text-black"
                  placeholder="you@example.com"
                  aria-label="Email Address"
                />
              </div>
              <div>
                <label htmlFor="password"className="block text-sm font-medium text-gray-700">
                  Password
                </label>
                <input
                  type="password"
                  id="password"
                  name="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-brand-teal focus:border-brand-teal sm:text-sm bg-white text-black"
                  placeholder="••••••••"
                  aria-label="Password"
                />
              </div>
              <div>
                <label htmlFor="confirm-password"className="block text-sm font-medium text-gray-700">
                  Confirm Password
                </label>
                <input
                  type="password"
                  id="confirm-password"
                  name="confirm-password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                  className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-brand-teal focus:border-brand-teal sm:text-sm bg-white text-black"
                  placeholder="••••••••"
                  aria-label="Confirm Password"
                />
              </div>
              
              {error && <p className="text-sm text-red-600 text-center">{error}</p>}

              <div>
                <button
                  type="submit"
                  className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-semibold text-white bg-brand-dark hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-dark transition-colors"
                >
                  Sign Up
                </button>
              </div>
            </div>
          </form>
          <p className="mt-8 text-center text-sm text-gray-600">
            Already have an account?{' '}
            <a href="#" onClick={handleLoginClick} className="font-medium text-brand-teal hover:text-brand-teal-dark">
              Login
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default ApplyPage;
