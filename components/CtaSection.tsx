
import React from 'react';

interface CtaSectionProps {
  onNavigate: (page: string) => void;
}

const CtaSection: React.FC<CtaSectionProps> = ({ onNavigate }) => {
  const handleApplyClick = (e: React.MouseEvent) => {
    e.preventDefault();
    onNavigate('apply');
  };

  return (
    <section className="bg-brand-dark py-20">
      <div className="container mx-auto px-6">
        <div className="bg-white rounded-2xl shadow-xl max-w-3xl mx-auto p-12 text-center">
          <h2 className="text-2xl md:text-3xl text-brand-text mb-6">
            Stay in loop with everyone you need to know
          </h2>
          <a
            href="#"
            onClick={handleApplyClick}
            className="bg-brand-dark text-white px-8 py-3 rounded-md hover:bg-gray-800 transition-colors font-semibold text-md"
          >
            Sign Up
          </a>
        </div>
      </div>
    </section>
  );
};

export default CtaSection;