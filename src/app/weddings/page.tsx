import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Weddings",
  description: "Pierre Vee — top wedding photographer. 10+ years experience, internationally awarded, Gauteng and beyond.",
};

const addOns = [
  { item: "Extra hours (incl. 25 edits + all usable photos)", price: "R2,500/hr" },
  { item: "Pre-wedding photoshoot", price: "R2,000" },
  { item: "Photobooth at the wedding", price: "R1,500" },
  { item: "A4 Coffee Table Photobook", price: "R2,000" },
  { item: "A1 Canvas", price: "R1,400" },
  { item: "A1 Framed Canvas", price: "R1,800" },
  { item: "30×30cm Professional Leatherback Album", price: "R5,000" },
  { item: "Kitchen Tea photoshoot (Photobooth & Props incl.)", price: "R2,500" },
  { item: "Video — 8 hours coverage", price: "R12,000" },
  { item: "Video — 10 hours coverage", price: "R15,000" },
  { item: "Rent the classic wedding car", price: "R3,500" },
];

const testimonials = [
  {
    quote: "Liefste Pierre! Ongelooflik baie dankie vir jou wonderlike werk en gees op ons groot dag! Jou fotos het ons asems weer en weer weggeslaan... Ons kon nie vra vir beter nie!!",
    author: "Erik Holm, akteur",
  },
  {
    quote: "I knew immediately who I wanted as our photographer. Pierre Vee — I give you more than 5 stars. Your professionalism, knowledge, skills and kindness are absolutely unmatched.",
    author: "Deané",
  },
  {
    quote: "BEST PHOTOGRAPHER EVER!! Pierre Vee was not only friendly and super professional — his photos were amazing and I got all my edits within a month. I can recommend him to any bride!",
    author: "Hello Peter Review",
  },
  {
    quote: "Dis great! Ek dink nie ek sal ooit weer so mooi kan lyk op foto's as op my troufoto's nie!",
    author: "Riandri",
  },
  {
    quote: "Ons het definitief ons fotograaf vir die res van ons lewe gekry — ons sal jou altyd vir al ons fotos vorentoe gebruik en vir almal verwys!",
    author: "Carmen",
  },
  {
    quote: "Die foto's is absoluut stunning!! Baie baie dankie. Jou werk is regtig amazing!",
    author: "Coelette",
  },
];

const weddingImages = [
  "https://static.wixstatic.com/media/5632b9_95e4d7f926004b55ac9696c5db3cceb9~mv2.jpg/v1/fill/w_528,h_350,al_c,q_90,enc_avif,quality_auto/5632b9_95e4d7f926004b55ac9696c5db3cceb9~mv2.jpg",
  "https://static.wixstatic.com/media/5632b9_70eb6db6e70a4bf3b6f93b2877c8851f~mv2.jpg/v1/fill/w_528,h_350,al_c,q_90,enc_avif,quality_auto/5632b9_70eb6db6e70a4bf3b6f93b2877c8851f~mv2.jpg",
  "https://static.wixstatic.com/media/5632b9_c5b27f5b7b5846b1a17f15e5a79e6d16~mv2.jpg/v1/fill/w_528,h_350,al_c,q_90,enc_avif,quality_auto/5632b9_c5b27f5b7b5846b1a17f15e5a79e6d16~mv2.jpg",
  "https://static.wixstatic.com/media/5632b9_85b156cbb118425da39536efff295dc9~mv2.jpg/v1/fill/w_528,h_350,al_c,q_90,enc_avif,quality_auto/5632b9_85b156cbb118425da39536efff295dc9~mv2.jpg",
  "https://static.wixstatic.com/media/5632b9_3a01f01df12b4dd3aba96ea1300736e8~mv2.jpg/v1/fill/w_528,h_350,al_c,q_90,enc_avif,quality_auto/5632b9_3a01f01df12b4dd3aba96ea1300736e8~mv2.jpg",
  "https://static.wixstatic.com/media/5632b9_22f989739af341f888aac22af70f7b67~mv2.jpg/v1/fill/w_528,h_350,al_c,q_90,enc_avif,quality_auto/5632b9_22f989739af341f888aac22af70f7b67~mv2.jpg",
];

export default function WeddingsPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[85vh] flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://static.wixstatic.com/media/5632b9_03e9079f0e5846bf9c3ae97c72706839~mv2.jpg/v1/fill/w_2002,h_1122,al_c/5632b9_03e9079f0e5846bf9c3ae97c72706839~mv2.jpg"
            alt="Wedding Photography by Pierre Vee"
            fill
            className="object-cover object-center"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-dark via-navy-dark/50 to-navy-dark/20" />
        </div>
        <div className="relative z-10 px-6 pb-16 max-w-7xl mx-auto w-full">
          <p className="section-label">Luxury Wedding Photography</p>
          <h1 className="font-serif text-5xl md:text-7xl text-white leading-tight max-w-2xl">
            Your Day,<br />
            <span className="italic text-navy">Immortalised</span>
          </h1>
        </div>
      </section>

      {/* Intro */}
      <section className="py-24 px-6 max-w-4xl mx-auto text-center">
        <p className="section-label">Thank You for Thinking of Me</p>
        <h2 className="section-heading mb-6">Your Peace of Mind is My Promise</h2>
        <div className="divider-navy" />
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
          {[
            {
              icon: "✔",
              text: "When you invest in my wedding photography, you're not just paying for photos — you're investing in experience, reliability, and peace of mind.",
            },
            {
              icon: "✔",
              text: "I have been photographing weddings for over 10 years. I will guide you every step of the way — calmly, professionally, and unobtrusively.",
            },
            {
              icon: "✔",
              text: "From the small, emotional moments to the big celebrations, my focus is to make you look and feel your absolute best.",
            },
            {
              icon: "✔",
              text: "My greatest responsibility is to ensure your memories are captured beautifully, safely, and with care — so you can relive your wedding day for years to come.",
            },
          ].map((point, i) => (
            <div key={i} className="flex gap-4 items-start">
              <span className="text-navy text-lg flex-shrink-0 mt-0.5">{point.icon}</span>
              <p className="text-charcoal/65 font-sans leading-relaxed text-sm">{point.text}</p>
            </div>
          ))}
        </div>
        <a
          href="https://wa.me/27827312925"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-pill inline-block mt-12"
        >
          WhatsApp to Book
        </a>
      </section>

      {/* Gallery strip */}
      <section className="px-6 max-w-7xl mx-auto pb-16">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {weddingImages.map((img, i) => (
            <div key={i} className="img-hover-zoom aspect-video overflow-hidden">
              <Image src={img} alt={`Wedding ${i + 1}`} width={528} height={350} className="w-full h-full object-cover" />
            </div>
          ))}
        </div>
      </section>

      {/* Package */}
      <section className="py-24 bg-warm-gray px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <p className="section-label">Investment</p>
            <h2 className="section-heading">Wedding Package</h2>
            <div className="divider-navy" />
          </div>
          <div className="card-light text-center mb-8">
            <p className="text-navy/60 text-sm tracking-widest uppercase font-sans mb-2">Starting from</p>
            <p className="font-serif text-6xl text-navy mb-6">R 18 000</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 text-left max-w-2xl mx-auto mb-8">
              {[
                "🌿 6 Hours coverage",
                "🌿 2 Photographers",
                "🌿 150 Pro Edits",
                "🌿 700–1,000 HD photos",
                "🌿 Music Slideshow",
                "🌿 Free Gift",
              ].map((item) => (
                <p key={item} className="text-charcoal/65 text-sm font-sans">{item}</p>
              ))}
            </div>
            <p className="text-charcoal/40 text-xs font-sans">50% deposit secures your date · Venues outside Gauteng: R4.50/km</p>
          </div>

          {/* Add-ons */}
          <h3 className="font-serif text-2xl text-charcoal mb-6 text-center">Optional Add-ons</h3>
          <div className="divide-y divide-mid-gray">
            {addOns.map((a) => (
              <div key={a.item} className="flex justify-between items-center py-4">
                <span className="text-charcoal/65 font-sans text-sm">{a.item}</span>
                <span className="text-navy font-sans text-sm font-medium ml-4 flex-shrink-0">{a.price}</span>
              </div>
            ))}
          </div>

          <div className="mt-12 p-8 border border-navy/20 bg-navy-dark">
            <p className="text-charcoal/60 font-sans text-sm leading-relaxed text-center">
              All photos delivered on USB memory stick with a free gift.<br />
              Contact Pierre for trusted wedding suppliers: Hair &amp; Make-up (Andea), Wedding cars (Riaan), Video (Jacques), MC (GP).
            </p>
          </div>

          <div className="text-center mt-8">
            <a
              href="https://wa.me/27827312925"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-pill"
            >
              Let&apos;s Have Coffee &amp; Chat
            </a>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <p className="section-label">Couples Who Trusted Me</p>
          <h2 className="section-heading">Wedding Testimonials</h2>
          <div className="divider-navy" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div key={t.author} className="card-light flex flex-col gap-4">
              <p className="text-charcoal/65 font-sans leading-relaxed text-sm flex-1 italic">&ldquo;{t.quote}&rdquo;</p>
              <p className="text-navy text-xs tracking-widest uppercase font-sans">— {t.author}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
