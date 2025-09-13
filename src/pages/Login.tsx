import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import Button from '../components/ui/Button';

export default function Login() {
  const [email, setEmail] = useState('');
  const [role, setRole] = useState<'creator' | 'client'>('client');
  const { setUser } = useApp();
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Mock login - create user based on role
    const mockUser = {
      userId: role === 'client' ? 'client1' : 'creator1',
      email,
      role,
      profile: {
        name: role === 'client' ? 'John Smith' : 'Sarah Wilson',
        avatar: role === 'client' 
          ? 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&h=150&fit=crop&crop=face'
          : 'https://images.unsplash.com/photo-1494790108755-2616b4e44c24?w=150&h=150&fit=crop&crop=face',
        bio: role === 'client' ? 'Product Manager at TechCorp' : 'Senior UI/UX Designer',
        ...(role === 'creator' && {
          skills: ['UI/UX Design', 'Figma', 'Prototyping'],
          rating: 4.9,
          isVetted: true
        })
      }
    };

    setUser(mockUser);
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-dark-bg flex items-center justify-center">
      <div className="w-full max-w-md">
        <div className="bg-dark-surface rounded-lg shadow-dark-card p-8">
          <div className="text-center mb-8">
            <div className="flex items-center justify-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold">CF</span>
              </div>
              <span className="text-2xl font-bold text-dark-text">CreatorFlow</span>
            </div>
            <p className="text-dark-textSecondary">Sign in to your account</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-dark-text mb-2">
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3 py-2 bg-dark-bg border border-dark-border rounded-lg text-dark-text placeholder-dark-textSecondary focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                placeholder="Enter your email"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-dark-text mb-2">
                Role
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setRole('client')}
                  className={`p-3 rounded-lg border text-center transition-colors ${
                    role === 'client'
                      ? 'bg-primary text-white border-primary'
                      : 'bg-dark-bg border-dark-border text-dark-textSecondary hover:border-primary'
                  }`}
                >
                  Client
                </button>
                <button
                  type="button"
                  onClick={() => setRole('creator')}
                  className={`p-3 rounded-lg border text-center transition-colors ${
                    role === 'creator'
                      ? 'bg-primary text-white border-primary'
                      : 'bg-dark-bg border-dark-border text-dark-textSecondary hover:border-primary'
                  }`}
                >
                  Creator
                </button>
              </div>
            </div>

            <Button type="submit" className="w-full">
              Sign In
            </Button>
          </form>

          <p className="text-center text-sm text-dark-textSecondary mt-6">
            Demo app - use any email to sign in
          </p>
        </div>
      </div>
    </div>
  );
}