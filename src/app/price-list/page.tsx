import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Pricelist",
  description: "Pierre Vee Photography pricing — photoshoots from R2,500, wedding packages from R18,000, and print options.",
};

const faqs = [
  {
    q: "What can I expect from Pierre Vee?",
    a: "Pierre Vee is a high-end, professional, luxury photographer. His photos are of the highest quality and utmost creativity. What sets him apart is his creative editing style and his pride in service, speed, and excellence. Pierre is situated in Hartbeespoort, North West, near Johannesburg & Pretoria.",
  },
  {
    q: "When can I expect my photos?",
    a: "The online gallery where you can choose your favourites will be available within 5 working days. Choose your 20 favourite photos to be edited — final images delivered within a week in high-resolution JPG with no watermarks.",
  },
  {
    q: "Where are the photos taken?",
    a: "Pierre will suggest beautiful outdoor locations. You are also welcome to suggest a venue. Studio photos are available too. Locations outside a 50km radius from Hartbeespoort are charged at R4.50/km.",
  },
  {
    q: "What should we wear?",
    a: "Wear whatever makes you feel great! It looks beautiful when there are one or two colours shared between everyone, but it's not necessary. Aim a little smarter than usual — closer to semi-formal — as Pierre's photos tend to be timeless and evergreen.",
  },
  {
    q: "Why print through Pierre Vee Photography?",
    a: "The printed photos are absolute masterpieces. Each canvas is the highest possible quality and finish. Pierre personally oversees the printing to ensure correct colours and perfect framing — no heads or hands cropped by mistake!",
  },
  {
    q: "When do I make payment?",
    a: "Full payment books your date and time — first paid, first served! Weddings require a 50% deposit to secure your special day. Book as soon as possible to avoid disappointment.",
  },
];

const canvasPrices = [
  { size: "A3 (42 × 30cm)", canvas: "R900", framed: "R1,100" },
  { size: "A2 (60 × 40cm)", canvas: "R1,200", framed: "R1,400" },
  { size: "A1 (90 × 60cm)", canvas: "R1,400", framed: "R1,800" },
  { size: "A0 (120 × 80cm)", canvas: "R1,900", framed: "R2,400" },
];

const testimonials = [
  { quote: "Uitstekende foto's, baie dankie Pierre — my voorreg!", author: "Lochner de Kock, akteur" },
  { quote: "Beste fotograaf in die land. Dienste uitstekend en 'n mens voel soos familie.", author: "Zelda" },
  { quote: "Pierre Vee there isn't a room in our house that doesn't have your art in it!", author: "Bonita" },
  { quote: "YOU SO FRICKEN ROCKED THIS — I AM LITERALLY IN TEARS!!! This is not a happy client — this is an ecstatic client!", author: "Tanya" },
];

export default function PriceListPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative h-[380px] md:h-[460px] flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://static.wixstatic.com/media/5632b9_f5bd1e73f9064ddb87fedecef17bffd4~mv2.jpg/v1/fill/w_1945,h_1045,al_c/5632b9_f5bd1e73f9064ddb87fedecef17bffd4~mv2.jpg"
            alt="Pricelist"
            fill
            className="object-cover object-center"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-dark via-navy-dark/50 to-navy-dark/20" />
        </div>
        <div className="relative z-10 px-6 pb-12 max-w-7xl mx-auto w-full">
          <p className="section-label">Transparent Pricing</p>
          <h1 className="font-serif text-5xl md:text-6xl text-white">Pricelist</h1>
        </div>
      </section>

      {/* Opening quote */}
      <section className="py-16 px-6 bg-warm-gray text-center">
        <p className="font-serif text-xl md:text-2xl text-charcoal/65 italic max-w-3xl mx-auto leading-relaxed">
          &ldquo;Pierre Vee is phenomenal. He has this amazing talent to take the nature surrounding the
          person he is photographing, and turn that surroundings into a poem that envelops that person.&rdquo;
        </p>
        <p className="text-navy text-xs tracking-widest uppercase font-sans mt-4">— Corneille</p>
      </section>

      {/* Main photoshoot package */}
      <section className="py-24 px-6 max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <p className="section-label">Standard Sessions</p>
          <h2 className="section-heading">Any Photoshoot</h2>
          <div className="divider-navy" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="card-light flex flex-col items-center text-center">
            <p className="text-navy/60 text-xs tracking-widest uppercase font-sans mb-2">Weekdays</p>
            <p className="font-serif text-6xl text-navy mb-2">R 2,500</p>
            <p className="text-charcoal/40 text-sm font-sans">Monday – Thursday</p>
          </div>
          <div className="card-light flex flex-col items-center text-center border-navy/30">
            <p className="text-navy/60 text-xs tracking-widest uppercase font-sans mb-2">Weekends</p>
            <p className="font-serif text-6xl text-navy mb-2">R 3,000</p>
            <p className="text-charcoal/40 text-sm font-sans">Friday – Sunday (+R500)</p>
          </div>
        </div>

        <div className="mt-10 card-light">
          <h3 className="font-serif text-xl text-charcoal mb-6">What&apos;s Included</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              "✔ Relaxed, guided session to help you look your best",
              "✔ 1-hour photo session",
              "✔ Online gallery within 5 days",
              "✔ Choose your own 20 favourite photos to be edited",
              "✔ Extra photos available at R125 each",
              "✔ Final images emailed in hi-res JPG",
              "✔ No watermarks — ready to use!",
              "✔ Classic car add-on available for R2,500",
            ].map((item) => (
              <p key={item} className="text-charcoal/65 font-sans text-sm">{item}</p>
            ))}
          </div>
          <div className="mt-8 pt-6 border-t border-mid-gray text-center">
            <a
              href="https://wa.me/27827312925"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-pill"
            >
              WhatsApp to Book
            </a>
          </div>
        </div>

        {/* Events */}
        <div className="mt-8 card-light text-center">
          <h3 className="font-serif text-2xl text-charcoal mb-3">Corporates / Parties / Events</h3>
          <p className="font-serif text-4xl text-navy mb-2">R 2,500</p>
          <p className="text-charcoal/50 text-sm font-sans">+ R1,000 per extra hour · All usable photos on USB</p>
        </div>

        <div className="mt-4 text-center">
          <Link href="/weddings" className="btn-navy">
            View Wedding Packages →
          </Link>
        </div>
      </section>

      {/* Prints & Canvas */}
      <section className="py-24 bg-warm-gray px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <p className="section-label">Premium Prints</p>
            <h2 className="section-heading">Canvas &amp; Print Pricing</h2>
            <div className="divider-navy" />
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm font-sans">
              <thead>
                <tr className="border-b border-mid-gray">
                  <th className="text-left text-navy text-xs tracking-widest uppercase py-3 pr-8">Size</th>
                  <th className="text-left text-navy text-xs tracking-widest uppercase py-3 pr-8">Canvas</th>
                  <th className="text-left text-navy text-xs tracking-widest uppercase py-3">Framed Canvas</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {canvasPrices.map((row) => (
                  <tr key={row.size}>
                    <td className="text-charcoal/65 py-4 pr-8">{row.size}</td>
                    <td className="text-charcoal/65 py-4 pr-8">{row.canvas}</td>
                    <td className="text-charcoal/65 py-4">{row.framed}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { label: "Coffee Table Photobook", price: "R2,000" },
              { label: "30×30cm Professional Leatherback Album", price: "R5,000" },
              { label: "Backdrop & Props for your party", price: "R1,000" },
            ].map((item) => (
              <div key={item.label} className="card-light text-center">
                <p className="text-charcoal/65 text-sm font-sans mb-2">{item.label}</p>
                <p className="text-navy font-serif text-2xl">{item.price}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 flex gap-4 justify-center">
            <div className="relative w-full max-w-sm aspect-square">
              <Image
                src="https://static.wixstatic.com/media/5632b9_b759d79fd2cd4422a57f8612641d0cd5~mv2.jpg/v1/fit/w_528,h_525,q_90,enc_avif,quality_auto/5632b9_b759d79fd2cd4422a57f8612641d0cd5~mv2.jpg"
                alt="Canvas print example"
                fill
                className="object-cover"
              />
            </div>
            <div className="hidden md:block relative w-full max-w-sm aspect-square">
              <Image
                src="https://static.wixstatic.com/media/5632b9_9013ef76eebd42549e965c49766c054e~mv2.jpg/v1/fit/w_528,h_525,q_90,enc_avif,quality_auto/5632b9_9013ef76eebd42549e965c49766c054e~mv2.jpg"
                alt="Canvas print example 2"
                fill
                className="object-cover"
              />
            </div>
          </div>

          <div className="mt-10 card-light">
            <h3 className="font-serif text-xl text-charcoal mb-4">Why Print Through Pierre Vee?</h3>
            <p className="text-charcoal/60 font-sans leading-relaxed text-sm">
              The Framed Canvas is the absolute pinnacle of quality — printed on 100% cotton canvas
              with a 4.5cm thick beveled frame that sits on a knife&apos;s edge for a sharp and perfect
              finish. Placed within a dark coffee-brown synthetic wood frame, it is flush against
              the frame for a seamless look. High quality materials, long-lasting durability, and
              premium printing will meet and exceed your expectations.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 px-6 max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <p className="section-label">Everything You Need to Know</p>
          <h2 className="section-heading">FAQ</h2>
          <div className="divider-navy" />
          <p className="text-charcoal/50 font-sans text-sm mt-4">Best time for photos: 5:30pm – 6:30pm ✦</p>
        </div>
        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div key={i} className="card-light">
              <h3 className="font-serif text-lg text-charcoal mb-3">{faq.q}</h3>
              <p className="text-charcoal/60 font-sans text-sm leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-charcoal/50 font-sans mb-6">
            Travel outside 50km radius from Hartbeespoort: R4.50/km
          </p>
          <a
            href="https://wa.me/27827312925"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-pill"
          >
            WhatsApp: 082 731 2925
          </a>
          <p className="text-charcoal/30 text-sm font-sans mt-4">or email pierrevee1@gmail.com</p>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-warm-gray px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10">
            <p className="section-label">Client Words</p>
            <h2 className="section-heading">What the Clients Say</h2>
            <div className="divider-navy" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {testimonials.map((t) => (
              <div key={t.author} className="card-light flex flex-col gap-4">
                <p className="text-charcoal/65 font-sans leading-relaxed text-sm italic flex-1">&ldquo;{t.quote}&rdquo;</p>
                <p className="text-navy text-xs tracking-widest uppercase font-sans">— {t.author}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
