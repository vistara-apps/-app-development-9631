import React, { useState } from 'react';
import { Header } from './components/Header';
import { Dashboard } from './components/Dashboard';

function App() {
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    // TODO: Implement search functionality
    console.log('Searching for:', query);
  };

  return (
    <div className="min-h-screen bg-bg">
      <Header onSearch={handleSearch} />
      
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-6">
        <Dashboard />
      </main>

      {/* Footer */}
      <footer className="bg-surface border-t border-gray-200 mt-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 bg-gradient-to-br from-accent to-primary rounded-md flex items-center justify-center">
                  <span className="text-white font-bold text-xs">GL</span>
                </div>
                <span className="font-bold text-gray-900">GrantLoom</span>
              </div>
              <p className="text-sm text-gray-600">
                Never miss a grant. Get hyper-niche alerts for your small business.
              </p>
            </div>
            
            <div>
              <h3 className="font-semibold text-gray-900 mb-3">Features</h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>Grant Alerts</li>
                <li>Eligibility Checker</li>
                <li>Deadline Tracking</li>
                <li>Document Checklist</li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold text-gray-900 mb-3">Support</h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>Help Center</li>
                <li>Contact Us</li>
                <li>Privacy Policy</li>
                <li>Terms of Service</li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold text-gray-900 mb-3">Pricing</h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>Free Plan</li>
                <li>Premium ($10/mo)</li>
                <li>Enterprise</li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-200 mt-8 pt-6 text-center text-sm text-gray-600">
            © 2024 GrantLoom. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;