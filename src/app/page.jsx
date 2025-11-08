import HeroSection from "@/components/HeroSection";
import SkillCard from "@/components/SkillCard";

export default function HomePage() {
  return (
     <div className='bg-linear-gradient(to_top,_rgb(15,23,42),_rgb(88,28,135),_rgb(15,23,42)) min-h-screen text-white'>
      <HeroSection />

      <section id="skills" className="py-16 px-6">
        <h2 className="text-3xl font-bold text-center mb-10">Key Skills</h2>
        <div className="grid md:grid-cols-3 gap-6">
          <SkillCard title="Technical" skills={["C", "Python", "SQL", "Canva", "ChatGPT"]} />
          <SkillCard
            title="Soft Skills"
            skills={[
              "Leadership",
              "Teamwork",
              "Communication",
              "Critical Thinking",
              "Event Management",
            ]}
          />
          <SkillCard title="Creative" skills={["Photography", "Video Editing"]} />
        </div>
      </section>
    </div>
  );
}

