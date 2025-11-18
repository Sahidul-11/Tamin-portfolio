
import React from 'react';

const ExperienceCard = ({ role, date, details }) => {
  return (
    <div className="bg-white p-6 rounded-lg shadow hover:shadow-md transition">
      <h3 className="text-xl font-semibold text-blue-600">{role}</h3>
      <p className="text-sm text-gray-500 mb-2">{date}</p>
      <ul className="list-disc list-inside text-gray-700 space-y-1">
        {details.map((d, i) => <li key={i}>{d}</li>)}
      </ul>
    </div>
  );
};

export default ExperienceCard;
