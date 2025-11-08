import ExperienceCard from "@/components/ExperienceCard";

export default function page() {
  const experiences = [
    {
      role: "Volunteering Intern, VIP-5",
      date: "Jan 2025 - Aug 2025",
      details: [
        "Coordinated Passport Week 2025 events serving 500+ applicants.",
        "Assisted international delegations from Nepal, Pakistan, and Turkey.",
        "Supported events like Unlock the China, Study in Germany, and Virtual AI Camp 2025."
      ]
    },
    {
      role: "Co-ordinator, DIU ITM Club",
      date: "Dec 2024 - Present",
      details: [
        "Led ITM Summit 2025 event logistics.",
        "Organized ITM Sports Fest 2025 and managed registrations."
      ]
    },
    {
      role: "Executive, Hult Prize at DIU",
      date: "Dec 2024 - Present",
      details: [
        "Worked on promotional campaigns and branding initiatives to enhance outreach."
      ]
    }
  ];

  return (
    <div className="py-16 px-6 max-w-5xl mx-auto">
      <h1 className="text-3xl font-bold mb-10 text-center">Work Experience</h1>
      <div className="space-y-6">
        {experiences.map((exp, i) => (
          <ExperienceCard key={i} {...exp} />
        ))}
      </div>
    </div>
  );
}
