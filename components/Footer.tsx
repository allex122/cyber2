
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center mb-6">
              <div className="w-8 h-8 bg-[#004a99] rounded flex items-center justify-center mr-2">
                <span className="text-white font-bold">B</span>
              </div>
              <span className="text-2xl font-bold">BharatHealth</span>
            </div>
            <p className="text-gray-400 text-lg leading-relaxed max-w-sm">
              Empowering Indian citizens with accurate, up-to-date healthcare information and resource directories. Your health is our priority.
            </p>
          </div>
          <div>
            <h4 className="text-xl font-bold mb-6 text-white">Resources</h4>
            <ul className="space-y-4">
              {['Hospitals', 'Health Schemes', 'First Aid Tips', 'Nearby Clinics'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-gray-400 hover:text-white transition-colors text-lg">{item}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-xl font-bold mb-6 text-white">Help</h4>
            <ul className="space-y-4">
              {['Contact Us', 'Privacy Policy', 'Terms of Use', 'Disclaimer'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-gray-400 hover:text-white transition-colors text-lg">{item}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-800 pt-8 text-center text-gray-500 text-sm">
          <p>© {new Date().getFullYear()} BharatHealth Information Services. All rights reserved.</p>
          <p className="mt-2 italic">Disclaimer: This information is for educational purposes. Consult a doctor for medical advice.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
