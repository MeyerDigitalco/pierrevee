import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Photography Classes",
  description: "Learn photography with Pierre Vee — from beginner to master class, practical sessions, and camera equipment.",
};

const classTypes = [
  {
    title: "Beginner Class",
    description:
      "New to photography? This class takes you from zero to confident — understanding your camera settings, composition basics, and how to find great light.",
    icon: "📷",
  },
  {
    title: "Intermediate Class",
    description:
      "Build on the basics with more advanced techniques: creative composition, off-camera flash, and how to tell a story through your photos.",
    icon: "🎯",
  },
  {
    title: "Master Class",
    description:
      "The ultimate experience — shooting and editing like a professional. Learn Pierre's signature post-processing workflow in Lightroom and Photoshop.",
    icon: "🏆",
  },
  {
    title: "Practical Sessions",
    description:
      "Real-world, hands-on shooting sessions. Pierre will be right there with you, guiding your eye and refining your technique on location.",
    icon: "🌟",
  },
];

const classSubPages = [
  {
    title: "Practical Classes",
    href: "https://www.pierrevee.com/landing",
    desc: "Hands-on sessions with Pierre — shoot and learn in real environments.",
    img: "https://static.wixstatic.com/media/5632b9_1725442549344e26b9bca0d0b39871f3~mv2.jpg/v1/fill/w_992,h_992,al_c/5632b9_1725442549344e26b9bca0d0b39871f3~mv2.jpg",
  },
  {
    title: "Start as a Photographer",
    href: "https://www.pierrevee.com/roadmap",
    desc: "A complete roadmap for turning your passion into a career.",
    img: "https://static.wixstatic.com/media/5632b9_f5bd1e73f9064ddb87fedecef17bffd4~mv2.jpg/v1/fill/w_1945,h_1045,al_c/5632b9_f5bd1e73f9064ddb87fedecef17bffd4~mv2.jpg",
  },
  {
    title: "Camera Equipment",
    href: "https://www.pierrevee.com/camera-stuff-for-sale",
    desc: "Recommended and available camera gear — trusted by Pierre himself.",
    img: "https://static.wixstatic.com/media/5632b9_0b38139ff607418091520b367280869f~mv2.jpg/v1/fill/w_2500,h_2500,al_c/5632b9_0b38139ff607418091520b367280869f~mv2.jpg",
  },
  {
    title: "Photography Shop",
    href: "https://www.pierrevee.com/leer-fotografie",
    desc: "Online resources, guides, and tutorials to deepen your photographic knowledge.",
    img: "https://static.wixstatic.com/media/5632b9_03e9079f0e5846bf9c3ae97c72706839~mv2.jpg/v1/fill/w_2002,h_1122,al_c/5632b9_03e9079f0e5846bf9c3ae97c72706839~mv2.jpg",
  },
];

export default function PhotographyClassesPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative h-[480px] md:h-[560px] flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://static.wixstatic.com/media/5632b9_1725442549344e26b9bca0d0b39871f3~mv2.jpg/v1/fill/w_992,h_992,al_c/5632b9_1725442549344e26b9bca0d0b39871f3~mv2.jpg"
            alt="Photography Classes"
            fill
            className="object-cover object-[center_20%]"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-dark via-navy-dark/50 to-navy-dark/10" />
        </div>
        <div className="relative z-10 px-6 pb-16 max-w-7xl mx-auto w-full">
          <p className="section-label">Learn from an Award Winner</p>
          <h1 className="font-serif text-5xl md:text-7xl text-white leading-tight">
            Photography<br />
            <span className="italic text-navy">Classes</span>
          </h1>
        </div>
      </section>

      {/* Intro */}
      <section className="py-20 px-6 max-w-3xl mx-auto text-center">
        <p className="section-label">Fotografie Klasse</p>
        <h2 className="section-heading mb-6">From Beginner to Master</h2>
        <div className="divider-navy" />
        <p className="text-charcoal/60 font-sans leading-relaxed mt-8">
          Pierre Vee is an internationally award-winning photographer who believes photography is a
          craft that can be taught, learned, and mastered. He offers a range of classes — from
          picking up a camera for the very first time, to mastering advanced editing techniques in
          Lightroom and Photoshop.
        </p>
        <p className="text-charcoal/60 font-sans leading-relaxed mt-4">
          Whether you want to take better photos of your family, launch a photography career, or
          simply understand the art form — Pierre will guide you every step of the way.
        </p>
      </section>

      {/* Class types */}
      <section className="pb-24 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {classTypes.map((c) => (
            <div key={c.title} className="card-light flex gap-6 items-start">
              <span className="text-3xl flex-shrink-0">{c.icon}</span>
              <div>
                <h3 className="font-serif text-xl text-charcoal mb-3">{c.title}</h3>
                <p className="text-charcoal/60 font-sans text-sm leading-relaxed">{c.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Sub-page links */}
      <section className="py-20 bg-warm-gray px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <p className="section-label">Explore</p>
            <h2 className="section-heading">All Class Offerings</h2>
            <div className="divider-navy" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {classSubPages.map((page) => (
              <a
                key={page.title}
                href={page.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative overflow-hidden aspect-video img-hover-zoom block"
              >
                <Image
                  src={page.img}
                  alt={page.title}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/90 via-navy-dark/20 to-transparent" />
                <div className="absolute bottom-0 left-0 p-8">
                  <h3 className="font-serif text-2xl text-white mb-2">{page.title}</h3>
                  <p className="text-white/70 text-sm font-sans opacity-0 translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
                    {page.desc}
                  </p>
                  <span className="text-navy text-xs tracking-widest uppercase font-sans mt-2 inline-block">
                    View →
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 text-center max-w-2xl mx-auto">
        <p className="section-label">Enquire Now</p>
        <h2 className="section-heading mb-6">Ready to Level Up?</h2>
        <div className="divider-navy" />
        <p className="text-charcoal/60 font-sans leading-relaxed mt-8 mb-10">
          Contact Pierre via WhatsApp or email to find out about current class schedules, pricing,
          and availability.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="https://wa.me/27827312925"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-pill"
          >
            WhatsApp: 082 731 2925
          </a>
          <a href="mailto:pierrevee1@gmail.com" className="btn-navy">
            Email Pierre
          </a>
        </div>
      </section>
    </>
  );
}
