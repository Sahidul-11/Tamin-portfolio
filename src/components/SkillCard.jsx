import React from 'react'
export default function SkillCard({ title, skills }) {
  return (
    <div className="bg-gray-100 rounded-xl p-6 shadow hover:shadow-lg transition">
      <h3 className="text-xl font-semibold mb-4">{title}</h3>
      <ul className="space-y-1 text-gray-700">
        {skills.map((s, i) => <li key={i}>• {s}</li>)}
      </ul>
    </div>
  );
}
