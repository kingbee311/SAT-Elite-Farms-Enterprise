import React from 'react';
import { Snail, Rabbit, Fish, Wheat, Egg, Scale } from 'lucide-react';

const services = [
  {
    title: 'Rabbit Farming',
    description:
      'Specialized in breeding, meat production, organic manure and value-added rabbit products.',
    icon: <Rabbit className="w-10 h-10" />,
  },
  {
    title: 'Poultry Production',
    description:
      'Quality broilers and layers raised under clean, sustainable conditions.',
    icon: <Egg className="w-10 h-10" />,
  },
  {
    title: 'Fishery',
    description:
      'Catfish rearing, fingerlings production and sustainable aquaculture practices.',
    icon: <Fish className="w-10 h-10" />,
  },
  {
    title: 'Snail & Quail Farming',
    description:
      'Healthy, nutrient-rich snails and quails raised with modern techniques.',
    icon: <Snail className="w-10 h-10" />,
  },
  {
    title: 'Crop Cultivation',
    description:
      'Organic crop farming for vegetables, grains and other food crops.',
    icon: <Wheat className="w-10 h-10" />,
  },
  {
    title: 'Feed Formulation',
    description:
      'Affordable, nutrient-balanced rabbit and livestock feed production.',
    icon: <Scale className="w-10 h-10" />,
  },
];

const Services = () => {
  return (
    <div className="bg-white py-12 px-6">
      <h2 className="text-3xl font-bold  text-emerald-700 text-center mb-4">
        Our Services
      </h2>
      <p className="text-center text-gray-600 mb-10 max-w-2xl mx-auto">
        We operate a sustainable and diversified agribusiness that integrates
        livestock, crop production and value-added processing to support food
        security and empowerment.
      </p>

      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
        {services.map((service, index) => (
          <div
            key={index}
            className="bg-gray-100 p-6 rounded-2xl shadow hover:shadow-lg transition"
          >
            <div className="text-emerald-600 mb-3">{service.icon}</div>
            <h3 className="font-bold text-xl mb-2">{service.title}</h3>
            <p className="text-gray-600">{service.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Services;
