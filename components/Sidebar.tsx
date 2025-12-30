
import React from 'react';
import { MOCK_ARTICLES } from '../constants';

const Sidebar: React.FC = () => {
  return (
    <aside className="space-y-8">
      {/* Related Articles */}
      <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
        <h3 className="text-2xl font-bold text-[#004a99] mb-6">Related Articles</h3>
        <ul className="space-y-6">
          {MOCK_ARTICLES.slice(0, 3).map((article) => (
            <li key={article.id} className="group cursor-pointer">
              <span className="text-xs font-bold text-blue-600 uppercase tracking-wider block mb-1">
                {article.category}
              </span>
              <h4 className="text-lg font-bold text-gray-800 group-hover:text-[#004a99] transition-colors leading-snug">
                {article.title}
              </h4>
              <p className="text-sm text-gray-500 mt-1">{article.date}</p>
            </li>
          ))}
        </ul>
      </div>

      {/* Advertisement Box - Square Ad with fixed ratio to prevent CLS */}
      <div className="bg-gray-100 rounded-xl border-2 border-dashed border-gray-300 overflow-hidden">
        <div className="w-full aspect-square flex flex-col items-center justify-center p-8 text-center">
          <span className="text-xs font-bold text-gray-400 tracking-[0.2em] mb-4">ADVERTISEMENT</span>
          <div className="text-gray-400">
            <p className="text-lg font-bold text-[#004a99] mb-2">Life Coverage Plans</p>
            <p className="text-sm">Premium protection starting at ₹500/month</p>
            <p className="text-xs mt-4 italic">Support BharatHealth</p>
          </div>
        </div>
      </div>

      {/* Quick Links */}
      <div className="bg-[#004a99] p-6 rounded-xl shadow-lg">
        <h3 className="text-xl font-bold text-white mb-4">Quick Resources</h3>
        <ul className="space-y-3">
          {['Emergency Contacts', 'Ambulance Services', 'Blood Banks', 'Pharmacy Directory'].map((link) => (
            <li key={link}>
              <button className="text-blue-100 hover:text-white flex items-center text-lg">
                <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                </svg>
                {link}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
};

export default Sidebar;
