import React from 'react';
import Header from './Header';
import Footer from './Footer';

const people = [
  {
    name: 'Ahmad Ibrahim',
    title: 'Agripreneur | Agric Educator | Managing Director - SAT EliteFarms Enterprise',
    location: 'Minna, Niger State, Nigeria',
    bio: [
      'Ahmad Ibrahim is a purpose-driven agripreneur from Niger State, Nigeria, with a strong commitment to sustainable agriculture, youth empowerment, and food security. Born on 26 November 1998 in Minna, Niger State, Ahmad has consistently demonstrated passion, discipline, and leadership in both his academic and professional journey.',
      'He is the Managing Director of SAT EliteFarms Enterprise, where he combines hands-on agricultural practice with digital innovation to build scalable agribusiness solutions. His work focuses on promoting modern farming techniques, supporting small-scale and backyard farmers, and empowering young people and women to see agriculture as a profitable and impactful career path.',
      'With a background in agriculture and complementary skills in graphic design and web development, Ahmad bridges the gap between traditional farming and modern technology.',
    ],
    mission:
      'To inspire and support young people and women to embrace agribusiness as a viable, profitable, and sustainable career while contributing to food security in Nigeria.',
    education: [
      'BSc Agriculture – Ibrahim Badamasi Babangida University, Lapai (2024)',
      'NYSC – Completed August 2025 ',
    ],
    skills: [
      'Agribusiness Development',
      'Sustainable Agriculture',
      'Graphic Design',
      'Web Development',
      'Youth & Women Empowerment',
    ],
    certificates: [
      'National Youth Service Corps',
      'MasterCard Foundation Certificate in Soilless Farming',
      'Lolo/Ketso Basketball tournament',
    ],
    interests: ['Basketball', 'Novel Writing'],
  },
  {
    name: 'Alli Theophilus Umakhe',
    title:
      'Agricultural Practitioner | Agripreneur | Educator | Chairman - SAT EliteFarms Enterprise',
    location: 'Zaria, Kaduna State, Nigeria',
    bio: [
      'Alli Theophilus Umakhe is a dedicated agricultural practitioner, agripreneur, and educator from Edo State, Nigeria. Born in October 1996 in Zaria, Kaduna State, Alli has demonstrated an unwavering commitment to advancing sustainable agriculture, skills development, and community empowerment throughout his academic and professional journey.',
      'He serves as the Chairman of the Board at Sat EliteFarms Enterprise, where he leverages his expertise in sustainable farming practices, livestock and crop production, and agribusiness consultancy to provide innovative agricultural solutions. Alli combines hands-on agricultural knowledge with skills in social media management, graphic design, data analysis, and human resource management to drive growth and education in the agribusiness sector.',
      'Through his work, Alli focuses on equipping youth, farmers, and entrepreneurs with practical agricultural and business skills that enhance productivity, promote food security, and generate economic opportunities. His approach blends innovation, consultancy, and training to create tangible impacts within communities.',
    ],
    mission:
      'to equip youth, farmers, and entrepreneurs with practical agricultural and agribusiness knowledge that enhances productivity, promotes food security, and creates economic opportunities',
    education: [
      'BSc Agricultural Engineering – Federal University of Technology, Minna, Niger State. (2024)',
      'NYSC – Completed August 2025 ',
    ],
    skills: [
      'Sustainable Farming Practices',
      'Agribusiness Consultancy',
      'Social Media Management',
      'Youth & Women Empowerment',
      'Graphic Design',
      'Data Analysis (Microsoft Excel)',
      'Human Resource Management',
    ],
    certificates: [
      'Certificate in Digital Marketing and Sales Management',
      'Certificate in Innovative Thinking',
      'Certificate in Cybersecurity Fundamentals',
      'MasterCard Foundation Certificate in Soilless Farming',
      'Certificate in Project Management and Human Resource Management',
      'Customer Service Management',
    ],
    interests: ['Agricultural Research and Innovation', 'Reading'],
  },
];

const BioCard = ({ person }: { person: (typeof people)[number] }) => {
  return (
    <div className="bg-white w-full h-full p-4 space-y-6">
      <div>
        <h2 className="text-3xl font-bold">{person.name}</h2>
        <p className="text-md text-gray-600 mt-1">
          {person.title}
          <br />
          {person.location}
        </p>
      </div>

      <div>
        <h3 className="text-xl font-semibold">Biography</h3>
        {person.bio.map((paragraph: string, index: number) => (
          <p key={index} className="text-gray-700 leading-relaxed mt-2">
            {paragraph}
          </p>
        ))}
      </div>

      <div>
        <h3 className="text-xl font-semibold">Mission & Vision</h3>
        <p className="text-gray-700 leading-relaxed">{person.mission}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <h3 className="text-xl font-semibold">Education</h3>
          <ul className="list-disc list-inside text-gray-700">
            {person.education.map((item: string, index: number) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-xl font-semibold">Core Skills</h3>
          <ul className="list-disc list-inside text-gray-700">
            {person.skills.map((skill: string, index: number) => (
              <li key={index}>{skill}</li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-xl font-semibold">
            Achievements & Certificationss
          </h3>
          <ul className="list-disc list-inside text-gray-700">
            {person.certificates.map((certificates: string, index: number) => (
              <li key={index}>{certificates}</li>
            ))}
          </ul>
        </div>
      </div>
      <div>
        <h3 className="text-xl font-semibold">Personal Interests</h3>
        <p className="text-gray-700">{person.interests.join(', ')}</p>
      </div>
    </div>
  );
};

const Bios = () => {
  return (
    <section className="bg-gray-100 min-h-screen flex flex-col">
      <Header />
      {people.map((person, index) => (
        <BioCard key={index} person={person} />
      ))}
      <Footer />
    </section>
  );
};

export default Bios;
