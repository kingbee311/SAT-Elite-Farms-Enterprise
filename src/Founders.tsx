import React from 'react';
import { Link } from 'react-router-dom';

const Founders = () => {
  const team = [
    {
      name: 'Ahmad Ibrahim',
      tile: 'Farmer',
      position: 'Managing Director',
      bio: 'Ahmad Ibrahim is a dynamic crop scientist and agripreneur with broad knowledge across multiple areas of agriculture. As Managing Director, he combines his scientific expertise with hands-on farming experience to drive efficient production systems and sustainable growth. Beyond the fields, Ahmad is also a web developer, using technology to enhance agricultural management and connect farmers to modern solutions.',
      image: 'Ahmad.jpg',
    },
    {
      name: 'Alhaji Musa Shakira',
      tile: 'Farmer',
      position: 'Secretary',
      bio: 'A visionary agripreneur with a deep passion for agriculture, Alhaji Musa Shakira leads the company with a mission to empower farmers and transform local agriculture into a profitable, sustainable enterprise. Her leadership is rooted in experience, innovation, and a lifelong commitment to improving food security and community livelihoods.',
      image: 'shakirat.jpg',
    },
    {
      name: 'Theophilus Alli',
      tile: 'Farmer',
      position: 'Chairman of the Board',
      bio: 'Theophilus Alli is a skilled crop scientist, farmer, and financial analyst with a unique ability to merge technical agricultural expertise with sound financial strategy. As Chairman of the Board, he ensures the company’s financial health while supporting sustainable farm investments and data-driven decision-making to maximize productivity and profitability.',
      image: 'theophillus.jpg',
    },
  ];
  return (
    <>
      <section className="bg-gray-50 py-9 px-6" id="team">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-emerald-700 mb-6">
            Meet Our Team
          </h2>
          <p className="text-gray-600 mb-12 max-w-2xl mx-auto">
            The leadership driving our vision of sustainable agriculture and
            farmer prosperity.
          </p>

          <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3">
            {team.map((member, index) => (
              <div
                key={index}
                className="bg-white shadow-lg rounded-2xl p-6 hover:shadow-2xl transition duration-300"
              >
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-32 h-32 mx-auto rounded-full object-cover border-4 border-emerald-500 mb-4"
                />
                <h3 className="text-xl font-semibold text-emerald-700">
                  {member.tile} {member.name}
                </h3>
                <p className="text-sm text-gray-500 mb-3">{member.position}</p>
                <p className="text-gray-600 text-sm">{member.bio}</p>

                <Link to="/bios" className="hover:text-orange-200 transition">
                  READ MORE
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Founders;
