import Image from "next/image";
import Link from "next/link";

const services = [
  {
    title: "Weddings",
    desc: "10+ years of capturing love stories. International award-winning wedding photography with two photographers, 150 pro edits, and a music slideshow.",
    href: "/weddings",
    img: "https://static.wixstatic.com/media/5632b9_03e9079f0e5846bf9c3ae97c72706839~mv2.jpg/v1/fill/w_2002,h_1122,al_c/5632b9_03e9079f0e5846bf9c3ae97c72706839~mv2.jpg",
  },
  {
    title: "Families",
    desc: "Evergreen portraits that capture the warmth and connection of your family — edited until they look like a piece of art.",
    href: "/gallery",
    img: "https://static.wixstatic.com/media/5632b9_1725442549344e26b9bca0d0b39871f3~mv2.jpg/v1/fill/w_992,h_992,al_c/5632b9_1725442549344e26b9bca0d0b39871f3~mv2.jpg",
  },
  {
    title: "Photography Classes",
    desc: "From beginner to master class — learn the art and craft of photography directly from an internationally recognised award-winner.",
    href: "/photography-classes",
    img: "https://static.wixstatic.com/media/5632b9_f5bd1e73f9064ddb87fedecef17bffd4~mv2.jpg/v1/fill/w_1945,h_1045,al_c/5632b9_f5bd1e73f9064ddb87fedecef17bffd4~mv2.jpg",
  },
];

const testimonials = [
  {
    quote: "Pierre Vee is phenomenal. He has this amazing talent to take the nature surrounding the person he is photographing, and turn that surroundings into a poem that envelops that person.",
    author: "Corneille",
  },
  {
    quote: "BEST PHOTOGRAPHER EVER!! Pierre Vee was not only friendly and respectful, but super professional. His photos were amazing and I got all my edits within a month!",
    author: "Hello Peter Review",
  },
  {
    quote: "Pierre there isn't a room in our house that doesn't have your art in it!",
    author: "Bonita",
  },
];

const stats = [
  { value: "10+", label: "Years Experience" },
  { value: "#3", label: "World Wedding Photographer" },
  { value: "#5", label: "World Babies & Children" },
  { value: "100s", label: "Happy Clients" },
];

export default function HomePage() {
  return (
    <>
      {/* ── HERO ── */}
      <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://static.wixstatic.com/media/5632b9_624f9dc0a0d3466f98c7dc8cbad41772~mv2.jpg/v1/fill/w_1000,h_667,al_c/5632b9_624f9dc0a0d3466f98c7dc8cbad41772~mv2.jpg"
            alt="Pierre Vee Photography hero"
            fill
            className="object-cover object-center"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-navy-dark/75 via-navy/60 to-navy-dark/80" />
        </div>

        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          <p className="text-white/70 text-xs tracking-[0.35em] uppercase font-sans font-medium mb-6">
            Award-Winning Luxury Photography
          </p>
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl text-white leading-tight mb-6">
            Pierre Vee
            <span className="block italic text-navy-100">Photography</span>
          </h1>
          <p className="text-white/65 text-lg md:text-xl font-sans font-light max-w-xl mx-auto mb-10 leading-relaxed">
            Hartbeespoort, Northwest South Africa — capturing timeless art from
            weddings to families, maternity to milestones.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://wa.me/27827312925"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-pill"
            >
              Book a Session
            </a>
            <Link href="/gallery" className="inline-block px-8 py-3 border border-white/60 text-white text-sm tracking-widest uppercase transition-all duration-300 hover:bg-white hover:text-navy font-sans font-medium rounded-full">
              View Gallery
            </Link>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40">
          <div className="w-px h-12 bg-white/50 animate-pulse" />
          <span className="text-white text-xs tracking-widest uppercase font-sans">Scroll</span>
        </div>
      </section>

      {/* ── STATS ── */}
      <section className="bg-navy border-y border-navy-light/20">
        <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <p className="font-serif text-4xl text-white mb-2">{s.value}</p>
              <p className="text-white/50 text-xs tracking-widest uppercase font-sans">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section className="py-28 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="section-label">What I Offer</p>
          <h2 className="section-heading">Photography for Every Moment</h2>
          <div className="divider-navy" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {services.map((s) => (
            <Link
              key={s.title}
              href={s.href}
              className="group relative overflow-hidden aspect-[3/4] block img-hover-zoom"
            >
              <Image
                src={s.img}
                alt={s.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/90 via-navy/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-8">
                <h3 className="font-serif text-2xl text-white mb-2">{s.title}</h3>
                <p className="text-white/75 text-sm font-sans leading-relaxed mb-4 opacity-0 translate-y-4 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
                  {s.desc}
                </p>
                <span className="text-navy-100 text-xs tracking-widest uppercase font-sans">
                  View More →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ── ABOUT TEASER ── */}
      <section className="py-24 bg-warm-gray border-y border-mid-gray">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div className="relative aspect-square max-w-md">
            <Image
              src="https://static.wixstatic.com/media/5632b9_1ccb3a5f1ec349d5b7dac0ae7a97060d~mv2.jpg/v1/fill/w_502,h_497,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/VEE.jpg"
              alt="Pierre Vee"
              fill
              className="object-cover"
            />
            <div className="absolute -bottom-4 -right-4 w-full h-full border-2 border-navy/20 -z-10" />
          </div>
          <div>
            <p className="section-label">The Photographer</p>
            <h2 className="section-heading mb-6">Art Through the Lens</h2>
            <div className="w-12 h-px bg-navy mb-8" />
            <p className="text-charcoal/65 font-sans leading-relaxed mb-6">
              Pierre Vee is a high-end, professional, luxury photographer — internationally
              award-winning, including the{" "}
              <strong className="text-charcoal">#3 wedding photographer in the world</strong> and{" "}
              <strong className="text-charcoal">#5 internationally for Babies &amp; Children</strong> by Pixoto.com.
            </p>
            <p className="text-charcoal/65 font-sans leading-relaxed mb-8">
              To him, photography is more than just a hobby. It&apos;s an art form. He doesn&apos;t
              just stay up to date with the latest styles — he studies them.
            </p>
            <blockquote className="border-l-2 border-navy pl-6 mb-8">
              <p className="text-charcoal/70 font-serif italic text-lg leading-relaxed">
                &ldquo;Let&apos;s see if we can win some awards together with your photos!&rdquo;
              </p>
            </blockquote>
            <Link href="/about" className="btn-navy">
              Read My Story
            </Link>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="py-28 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="section-label">Client Love</p>
          <h2 className="section-heading">What People Say</h2>
          <div className="divider-navy" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div key={t.author} className="card-light flex flex-col gap-6">
              <svg className="w-8 h-8 text-navy/20" fill="currentColor" viewBox="0 0 32 32">
                <path d="M10 8C5.6 8 2 11.6 2 16s3.6 8 8 8 8-3.6 8-8V8h-8zm12 0c-4.4 0-8 3.6-8 8s3.6 8 8 8 8-3.6 8-8V8h-8z" />
              </svg>
              <p className="text-charcoal/65 font-sans leading-relaxed text-sm flex-1">{t.quote}</p>
              <p className="text-navy text-xs tracking-widest uppercase font-sans">— {t.author}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── QUICK LINKS (mirroring the original pill buttons) ── */}
      <section className="py-20 bg-warm-gray border-y border-mid-gray px-6">
        <div className="max-w-lg mx-auto flex flex-col gap-4">
          {[
            { href: "/gallery", label: "Gallery" },
            { href: "/photography-classes", label: "Fotografie Klasse" },
            { href: "/weddings", label: "Weddings" },
            { href: "/about", label: "About Pierre Vee" },
            { href: "/price-list", label: "Pricelist" },
          ].map((link) => (
            <Link key={link.href} href={link.href} className="btn-pill text-center w-full">
              {link.label}
            </Link>
          ))}
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://static.wixstatic.com/media/5632b9_03e9079f0e5846bf9c3ae97c72706839~mv2.jpg/v1/fill/w_2002,h_1122,al_c/5632b9_03e9079f0e5846bf9c3ae97c72706839~mv2.jpg"
            alt="Book a session"
            fill
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-navy-dark/80" />
        </div>
        <div className="relative z-10 text-center px-6 max-w-2xl mx-auto">
          <p className="text-white/60 text-xs tracking-[0.3em] uppercase font-sans font-medium mb-4">
            Ready to Create Art?
          </p>
          <h2 className="font-serif text-4xl md:text-5xl text-white mb-6 leading-tight">
            Book Your Session Today
          </h2>
          <p className="text-white/60 font-sans leading-relaxed mb-10">
            From R2,500 — Relax, be guided, and walk away with 20 professionally
            edited photos that will last a lifetime.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://wa.me/27827312925"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-pill"
            >
              WhatsApp to Book
            </a>
            <Link href="/price-list" className="inline-block px-8 py-3 border border-white/60 text-white text-sm tracking-widest uppercase transition-all duration-300 hover:bg-white hover:text-navy font-sans font-medium rounded-full">
              View Pricing
            </Link>
          </div>
        </div>
      </section>

      {/* ── FOOTER TAGLINE ── */}
      <div className="bg-white py-6 text-center border-t border-mid-gray">
        <p className="text-charcoal/40 text-xs tracking-widest uppercase font-sans">
          Pierre Vee Photography near Hartbeespoort, Northwest South Africa
        </p>
      </div>
    </>
  );
}
