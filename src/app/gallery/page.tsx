import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Browse Pierre Vee's photography portfolio — families, weddings, maternity, and matric farewell.",
};

const categories = [
  {
    title: "Families",
    href: "/gallery",
    img: "https://static.wixstatic.com/media/5632b9_1725442549344e26b9bca0d0b39871f3~mv2.jpg/v1/fill/w_992,h_992,al_c/5632b9_1725442549344e26b9bca0d0b39871f3~mv2.jpg",
    desc: "Warm, evergreen family portraits that capture connection and love.",
  },
  {
    title: "Weddings",
    href: "/weddings",
    img: "https://static.wixstatic.com/media/5632b9_03e9079f0e5846bf9c3ae97c72706839~mv2.jpg/v1/fill/w_2002,h_1122,al_c/5632b9_03e9079f0e5846bf9c3ae97c72706839~mv2.jpg",
    desc: "Award-winning wedding photography — emotionally rich and artistically stunning.",
  },
  {
    title: "Maternity",
    href: "/gallery",
    img: "https://static.wixstatic.com/media/5632b9_0b38139ff607418091520b367280869f~mv2.jpg/v1/fill/w_2500,h_2500,al_c/5632b9_0b38139ff607418091520b367280869f~mv2.jpg",
    desc: "Celebrating the beauty of new life with soft, artistic maternity portraits.",
  },
  {
    title: "Matric Farewell",
    href: "/gallery",
    img: "https://static.wixstatic.com/media/5632b9_f5bd1e73f9064ddb87fedecef17bffd4~mv2.jpg/v1/fill/w_1945,h_1045,al_c/5632b9_f5bd1e73f9064ddb87fedecef17bffd4~mv2.jpg",
    desc: "Glamorous, vibrant matric farewell portraits that capture this milestone perfectly.",
  },
];

const galleryImages = [
  "https://static.wixstatic.com/media/5632b9_95e4d7f926004b55ac9696c5db3cceb9~mv2.jpg/v1/fill/w_528,h_350,al_c,q_90,enc_avif,quality_auto/5632b9_95e4d7f926004b55ac9696c5db3cceb9~mv2.jpg",
  "https://static.wixstatic.com/media/5632b9_70eb6db6e70a4bf3b6f93b2877c8851f~mv2.jpg/v1/fill/w_528,h_350,al_c,q_90,enc_avif,quality_auto/5632b9_70eb6db6e70a4bf3b6f93b2877c8851f~mv2.jpg",
  "https://static.wixstatic.com/media/5632b9_c5b27f5b7b5846b1a17f15e5a79e6d16~mv2.jpg/v1/fill/w_528,h_350,al_c,q_90,enc_avif,quality_auto/5632b9_c5b27f5b7b5846b1a17f15e5a79e6d16~mv2.jpg",
  "https://static.wixstatic.com/media/5632b9_0e2d964807034ed6955308cfb2856a09~mv2.jpg/v1/fill/w_528,h_700,al_c,q_90,enc_avif,quality_auto/5632b9_0e2d964807034ed6955308cfb2856a09~mv2.jpg",
  "https://static.wixstatic.com/media/5632b9_85b156cbb118425da39536efff295dc9~mv2.jpg/v1/fill/w_528,h_350,al_c,q_90,enc_avif,quality_auto/5632b9_85b156cbb118425da39536efff295dc9~mv2.jpg",
  "https://static.wixstatic.com/media/5632b9_3a01f01df12b4dd3aba96ea1300736e8~mv2.jpg/v1/fill/w_528,h_350,al_c,q_90,enc_avif,quality_auto/5632b9_3a01f01df12b4dd3aba96ea1300736e8~mv2.jpg",
  "https://static.wixstatic.com/media/5632b9_989fec0cb4254982864fba1cd595047b~mv2.jpg/v1/fill/w_528,h_700,al_c,q_90,enc_avif,quality_auto/5632b9_989fec0cb4254982864fba1cd595047b~mv2.jpg",
  "https://static.wixstatic.com/media/5632b9_22f989739af341f888aac22af70f7b67~mv2.jpg/v1/fill/w_528,h_350,al_c,q_90,enc_avif,quality_auto/5632b9_22f989739af341f888aac22af70f7b67~mv2.jpg",
  "https://static.wixstatic.com/media/5632b9_a06b8fa3717d4552b216ff7867f1a828~mv2.jpg/v1/fill/w_528,h_700,al_c,q_90,enc_avif,quality_auto/5632b9_a06b8fa3717d4552b216ff7867f1a828~mv2.jpg",
];

export default function GalleryPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative h-[420px] md:h-[500px] flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://static.wixstatic.com/media/5632b9_1725442549344e26b9bca0d0b39871f3~mv2.jpg/v1/fill/w_992,h_992,al_c/5632b9_1725442549344e26b9bca0d0b39871f3~mv2.jpg"
            alt="Gallery"
            fill
            className="object-cover object-[center_30%]"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-dark via-navy-dark/40 to-navy-dark/30" />
        </div>
        <div className="relative z-10 px-6 pb-12 max-w-7xl mx-auto w-full">
          <p className="section-label">Portfolio</p>
          <h1 className="font-serif text-5xl md:text-6xl text-white">Gallery</h1>
        </div>
      </section>

      {/* Categories */}
      <section className="py-20 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {categories.map((cat) => (
            <Link
              key={cat.title}
              href={cat.href}
              className="group relative overflow-hidden aspect-video img-hover-zoom"
            >
              <Image
                src={cat.img}
                alt={cat.title}
                fill
                className="object-cover object-[center_25%]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/80 via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 p-8">
                <h2 className="font-serif text-3xl text-white mb-2">{cat.title}</h2>
                <p className="text-white/70 text-sm font-sans max-w-xs opacity-0 translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
                  {cat.desc}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Photo Grid */}
      <section className="pb-24 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <p className="section-label">Selected Work</p>
          <h2 className="section-heading">Recent Photography</h2>
          <div className="divider-navy" />
        </div>
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
          {galleryImages.map((img, i) => (
            <div key={i} className="break-inside-avoid img-hover-zoom overflow-hidden">
              <Image
                src={img}
                alt={`Gallery photo ${i + 1}`}
                width={528}
                height={400}
                className="w-full h-auto object-cover"
              />
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-warm-gray text-center px-6">
        <p className="section-label">Ready?</p>
        <h2 className="section-heading mb-4">Let&apos;s Create Your Story</h2>
        <div className="divider-navy" />
        <p className="text-charcoal/60 font-sans max-w-md mx-auto mb-8">
          Book your photoshoot from R2,500 and receive 20 professionally edited masterpieces.
        </p>
        <a
          href="https://wa.me/27827312925"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-pill"
        >
          WhatsApp to Book
        </a>
      </section>
    </>
  );
}
