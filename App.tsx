
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import ArticleView from './components/ArticleView';
import Sidebar from './components/Sidebar';
import Footer from './components/Footer';
import { StickyAnchorAd, VignetteAd } from './components/Ads';
import { Page } from './types';
import { MOCK_ARTICLES } from './constants';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [pendingPage, setPendingPage] = useState<Page | null>(null);
  const [showVignette, setShowVignette] = useState(false);
  const [anchorAdClosed, setAnchorAdClosed] = useState(false);

  // Scroll to top on page change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  const handlePageChange = (page: Page) => {
    // If it's a different page, trigger Vignette Ad placeholder
    if (page !== currentPage) {
      setPendingPage(page);
      setShowVignette(true);
    }
  };

  const handleVignetteClose = () => {
    if (pendingPage) {
      setCurrentPage(pendingPage);
    }
    setShowVignette(false);
    setPendingPage(null);
  };

  const getPageLabel = (page: Page | null): string => {
    if (!page) return 'the site';
    switch (page) {
      case 'home': return 'Home';
      case 'hospitals': return 'Hospitals';
      case 'schemes': return 'Schemes';
      case 'about': return 'About';
      default: return 'the Article';
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-['Inter'] relative">
      <Header currentPage={currentPage} onPageChange={handlePageChange} />

      <main className="flex-grow pb-20 md:pb-0">
        {/* Only show Hero on Home or Hospitals search intent pages */}
        {(currentPage === 'home' || currentPage === 'hospitals') && <Hero />}

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16">
          <div className="flex flex-col lg:flex-row gap-12">
            
            {/* Main Content Area */}
            <div className="w-full lg:w-2/3">
              {currentPage === 'home' || currentPage === 'article' ? (
                <ArticleView article={MOCK_ARTICLES[0]} />
              ) : currentPage === 'hospitals' ? (
                <section>
                  <h2 className="text-4xl font-extrabold text-[#004a99] mb-8">Hospital Directory</h2>
                  <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
                    <p className="text-xl text-gray-700 mb-8">
                      Find contact information and specialties for the leading hospitals across India.
                    </p>
                    <ArticleView article={MOCK_ARTICLES[1]} />
                  </div>
                </section>
              ) : currentPage === 'schemes' ? (
                <section>
                  <h2 className="text-4xl font-extrabold text-[#004a99] mb-8">Government Health Schemes</h2>
                  <ArticleView article={MOCK_ARTICLES[0]} />
                </section>
              ) : (
                <section className="bg-white p-12 rounded-xl border border-gray-100 shadow-sm text-center">
                  <h2 className="text-4xl font-extrabold text-[#004a99] mb-6">About BharatHealth</h2>
                  <p className="text-xl text-gray-700 leading-relaxed mb-6">
                    BharatHealth is a dedicated informational portal designed to bridge the gap between Indian citizens and healthcare resources. Our mission is to make health information accessible to everyone, especially the elderly, through clear, readable, and verified content.
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
                    <div className="p-6 bg-blue-50 rounded-lg">
                      <div className="text-3xl mb-4">📍</div>
                      <h4 className="font-bold text-xl mb-2">Local Focus</h4>
                      <p className="text-gray-600">Region-specific data across India</p>
                    </div>
                    <div className="p-6 bg-blue-50 rounded-lg">
                      <div className="text-3xl mb-4">🛡️</div>
                      <h4 className="font-bold text-xl mb-2">Verified</h4>
                      <p className="text-gray-600">Info from official sources only</p>
                    </div>
                    <div className="p-6 bg-blue-50 rounded-lg">
                      <div className="text-3xl mb-4">👴</div>
                      <h4 className="font-bold text-xl mb-2">Accessible</h4>
                      <p className="text-gray-600">Designed for all age groups</p>
                    </div>
                  </div>
                </section>
              )}
            </div>

            {/* Sidebar */}
            <div className="w-full lg:w-1/3">
              <Sidebar />
            </div>

          </div>
        </div>
      </main>

      <Footer />

      {/* Sticky Anchor Ad for Mobile */}
      {!anchorAdClosed && <StickyAnchorAd onClose={() => setAnchorAdClosed(true)} />}

      {/* Vignette Ad Overlay */}
      {showVignette && <VignetteAd onClose={handleVignetteClose} targetPageLabel={getPageLabel(pendingPage)} />}

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
        @keyframes bounceIn {
          from { transform: translateY(100%); }
          to { transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fadeIn 0.3s ease-out forwards;
        }
        .animate-bounce-in {
          animation: bounceIn 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards;
        }
      `}</style>
    </div>
  );
};

export default App;
