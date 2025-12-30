
import React from 'react';
import { Article } from '../types';
import HospitalTable from './HospitalTable';

interface ArticleViewProps {
  article: Article;
}

const ArticleView: React.FC<ArticleViewProps> = ({ article }) => {
  return (
    <article className="bg-white p-6 md:p-12 rounded-2xl border border-gray-100 shadow-sm">
      {/* Top Ad - Leaderboard with Fixed Aspect Ratio to prevent CLS */}
      <div className="bg-blue-50 border-2 border-dashed border-blue-100 rounded-xl mb-10 overflow-hidden">
        <div className="w-full aspect-[4/1] md:aspect-[8/1] flex flex-col items-center justify-center p-4">
          <span className="text-[10px] font-bold text-blue-400 tracking-widest uppercase mb-1 block">ADVERTISEMENT</span>
          <p className="text-gray-600 font-bold text-sm md:text-lg">Free Cancer Screening Camps in Your Area</p>
          <p className="text-xs text-blue-500 hidden md:block">Limited time offer: Valid at all Govt centers</p>
        </div>
      </div>

      <header className="mb-12">
        <div className="flex flex-wrap items-center gap-3 text-blue-600 font-bold text-sm uppercase mb-6 tracking-wider">
          <span className="bg-blue-100 px-3 py-1 rounded-full">{article.category}</span>
          <span className="text-gray-300 hidden sm:inline">•</span>
          <span className="text-gray-500">{article.date}</span>
        </div>
        <h1 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-8 leading-[1.15]">
          {article.title}
        </h1>
        <img 
          src={article.image} 
          alt={article.title} 
          className="w-full h-auto max-h-[500px] object-cover rounded-2xl shadow-lg mb-4"
        />
        <p className="text-sm text-gray-400 italic">Authoritative Guide for Patients and Families</p>
      </header>

      <div className="prose max-w-none">
        <p className="text-xl md:text-2xl text-gray-800 leading-[1.6] mb-12 font-medium">
          {article.content}
        </p>

        {article.sections?.map((section, idx) => (
          <div key={idx} className="mb-10">
            {section.level === 'h2' ? (
              <h2 className="text-2xl md:text-4xl font-bold text-[#004a99] mt-16 mb-6 border-b-2 border-blue-50 pb-4">
                {section.title}
              </h2>
            ) : (
              <h3 className="text-xl md:text-2xl font-bold text-gray-900 mt-10 mb-5">
                {section.title}
              </h3>
            )}
            
            {Array.isArray(section.content) ? (
              <div className="bg-gray-50 p-6 md:p-8 rounded-xl border-l-4 border-[#004a99] space-y-4">
                {section.content.map((p, pIdx) => (
                  <p key={pIdx} className="text-lg md:text-xl text-gray-700 leading-relaxed">
                    {p}
                  </p>
                ))}
              </div>
            ) : (
              <p className="text-lg md:text-xl text-gray-700 leading-relaxed whitespace-pre-line">
                {section.content}
              </p>
            )}

            {/* Middle Ad placement after first major H2 with Fixed Aspect Ratio */}
            {idx === 0 && (
              <div className="bg-gray-50 border-2 border-dashed border-gray-200 rounded-xl my-12 overflow-hidden">
                <div className="w-full aspect-[2/1] md:aspect-video flex flex-col items-center justify-center p-6 text-center">
                  <span className="text-xs font-bold text-gray-400 tracking-widest uppercase mb-4 block">ADVERTISEMENT</span>
                  <div className="text-xl md:text-3xl text-[#004a99] font-bold">Trusted Palliative Care Services</div>
                  <p className="text-gray-500 mt-2 text-sm md:text-lg">Home nursing and support for cancer patients</p>
                </div>
              </div>
            )}
          </div>
        ))}

        <div className="mt-16 bg-blue-50 p-8 rounded-2xl">
          <h2 className="text-2xl md:text-3xl font-bold text-[#004a99] mb-8">Quick Hospital Reference Table</h2>
          <HospitalTable />
        </div>

        {article.faqs && (
          <section className="mt-20">
            <h2 className="text-2xl md:text-4xl font-bold text-gray-900 mb-10">Frequently Asked Questions</h2>
            <div className="space-y-6">
              {article.faqs.map((faq, fIdx) => (
                <div key={fIdx} className="border-b border-gray-200 pb-6">
                  <h4 className="text-xl font-bold text-[#004a99] mb-3">Q: {faq.question}</h4>
                  <p className="text-lg text-gray-700 leading-relaxed">A: {faq.answer}</p>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Bottom Ad with Fixed Height to avoid CLS */}
      <div className="bg-gray-900 text-white rounded-2xl mt-20 shadow-2xl overflow-hidden relative min-h-[400px]">
        <div className="relative z-10 p-8 md:p-16 text-center flex flex-col items-center justify-center h-full">
          <span className="text-xs font-bold text-blue-400 tracking-[0.3em] uppercase mb-4 block">ADVERTISEMENT</span>
          <h3 className="text-2xl md:text-4xl font-bold mb-4">Affordable Health Insurance for Seniors</h3>
          <p className="text-gray-400 mb-10 text-lg md:text-xl max-w-2xl">Compare 50+ plans from India's leading providers with zero pre-policy medical checkups required.</p>
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-10 py-4 rounded-full font-bold transition-all transform hover:scale-105 text-lg">
            Compare Plans Now
          </button>
        </div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-800 rounded-full -mr-32 -mt-32 opacity-10"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-blue-600 rounded-full -ml-24 -mb-24 opacity-10"></div>
      </div>
    </article>
  );
};

export default ArticleView;
