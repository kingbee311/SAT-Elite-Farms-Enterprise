import React, { useState, useRef, useEffect } from 'react';

const About = ({ expanded = false }: { expanded?: boolean }) => {
  const [isExpanded, setIsExpanded] = useState(expanded);
  const fullText = `
SAT Elite Farms Enterprise is a forward-thinking and sustainability-driven agribusiness dedicated to integrating livestock and crop production into one cohesive and efficient system. Established with a commitment to improve food security and promote rural development, we focus on modern, ethical, and environmentally responsible farming practices that maximize productivity while preserving natural resources.
Our primary specialty is rabbit farming, where we have developed extensive capacity in breeding superior-quality rabbits, producing healthy and nutritious rabbit meat, generating organic manure, and creating value-added products that support both domestic consumption and agribusiness value chains. Through rabbit production, we actively empower women and youth by providing training, employment opportunities, and access to profitable agricultural ventures, strengthening households and local economies.
Beyond rabbit farming, SAT Elite Farms Enterprise has diversified into poultry, fishery, quail farming, snail production, crop cultivation, and rabbit feed formulation. These interconnected units allow us to maintain a resilient agricultural system with minimal waste, improved efficiency, and continuous innovation. By integrating animal and crop operations, we create nutrient cycles that enrich the soil, reduce production costs, and enhance overall farm sustainability.
Our enterprise remains committed to delivering high-quality agricultural products, adopting modern technologies, and promoting environmentally friendly solutions that sustain livelihoods, enrich communities, and contribute to the growth of Nigeria’s agricultural sector.
`;

  // EXTRACT TEXT UP TO SECOND FULL STOP (.)
  const sentences = fullText.split('.');
  const shortText =
    sentences.length >= 2 ? sentences[0] + '. ' + sentences[1] + '.' : fullText;

  const contentRef = useRef<HTMLParagraphElement>(null);
  const [contentHeight, setContentHeight] = useState('0px');

  useEffect(() => {
    if (contentRef.current) {
      setContentHeight(
        isExpanded ? `${contentRef.current.scrollHeight}px` : '0px'
      );
    }
  }, [isExpanded]);

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold text-emerald-700 mb-2">About Us</h1>

      {/* Smooth Expandable Section */}
      <div
        className="overflow-hidden transition-all duration-700 ease-in-out"
        style={{ maxHeight: contentHeight }}
      >
        <p ref={contentRef} className="leading-relaxed whitespace-pre-line">
          {fullText}
        </p>
      </div>

      {/* Collapsed Text (shows only when not expanded) */}
      {!isExpanded && <p className="mt-2 leading-relaxed">{shortText}</p>}

      {/* Toggle Button */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="text-blue-600 font-semibold mt-2 cursor-pointer hover:underline"
      >
        {isExpanded ? 'Read Less' : 'Read More'}
      </button>

      <h1 className="text-2xl font-bold text-emerald-700 mb-2 mt-4">Vision</h1>
      <p>
        To become a leading model of integrated and sustainable agribusiness in
        Africa recognized for innovation, quality production, youth and women
        empowerment, and a transformative contribution to food security and
        rural development.
      </p>

      <h1 className="text-2xl font-bold text-emerald-700 mb-2 mt-4">Mission</h1>
      <p>
        To produce high-quality livestock and crop products through
        environmentally responsible and integrated farming systems. To empower
        communities, especially women and youth, through training and
        capacity-building. To deliver value-added agricultural products that
        support national food security. To innovate continuously and promote
        sustainability at all levels.
      </p>
    </div>
  );
};

export default About;
