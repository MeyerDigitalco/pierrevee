import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Pierre Vee",
  description: "Learn about Pierre Vee — internationally award-winning luxury photographer based near Hartbeespoort, Northwest South Africa.",
};

const awards = [
  { stat: "#3", label: "Wedding Photographer in the World", source: "Pixoto.com 2019" },
  { stat: "#5", label: "Babies & Children Internationally", source: "Pixoto.com 2019" },
  { stat: "#1", label: "Photo of the Day — Multiple Awards", source: "Pixoto.com" },
  { stat: "2015", label: "Photo of the Year — Kormorant Newspaper", source: "Cover feature" },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative h-[420px] md:h-[520px] flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://static.wixstatic.com/media/5632b9_0b38139ff607418091520b367280869f~mv2.jpg/v1/fill/w_2500,h_2500,al_c/5632b9_0b38139ff607418091520b367280869f~mv2.jpg"
            alt="About Pierre Vee"
            fill
            className="object-cover object-[center_20%]"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-dark via-navy-dark/50 to-navy-dark/20" />
        </div>
        <div className="relative z-10 px-6 pb-12 max-w-7xl mx-auto w-full">
          <p className="section-label">The Artist Behind the Lens</p>
          <h1 className="font-serif text-5xl md:text-6xl text-white">About Pierre Vee</h1>
        </div>
      </section>

      {/* Main bio */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
          <div className="relative">
            <Image
              src="https://static.wixstatic.com/media/5632b9_1ccb3a5f1ec349d5b7dac0ae7a97060d~mv2.jpg/v1/fill/w_502,h_497,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/VEE.jpg"
              alt="Pierre Vee"
              width={502}
              height={497}
              className="w-full h-auto object-cover"
            />
            <div className="absolute -bottom-4 -right-4 border border-navy/30 w-full h-full -z-10" />
          </div>
          <div>
            <p className="section-label">In English</p>
            <h2 className="font-serif text-3xl text-charcoal mb-6">A Passion for Art</h2>
            <div className="w-12 h-px bg-navy mb-8" />
            <div className="space-y-5 text-charcoal/65 font-sans leading-relaxed">
              <p>
                Pierre Vee is a high-end, professional, luxury photographer. He is an award-winning
                photographer, including various #1 &lsquo;Photo of the Day&rsquo; awards on Pixoto. Pierre has
                also won the &lsquo;2015 Photo of the Year&rsquo; competition, appearing on the cover of the
                Kormorant newspaper.
              </p>
              <p>
                His work has been published in the media, including the international photo magazine{" "}
                <em>Fine Art Emotions</em>. He holds a diploma in both Advanced Photography and
                Photoshop &amp; Lightroom editing.
              </p>
              <p>
                Pierre teaches several photography classes, ranging from Beginner to the ultimate Master
                Class.
              </p>
              <p>
                To him, photography is more than just a hobby. It&apos;s an art form. He doesn&apos;t just
                stay up to date with the latest styles — he studies them. Pierre is always looking for
                the &lsquo;arty farty&rsquo; angle for his photo collection. Whether it be children, maternity, or
                wedding photos — he loves to edit until it looks like a piece of art!
              </p>
            </div>
            <blockquote className="border-l-2 border-navy pl-6 my-8">
              <p className="text-charcoal/80 font-serif italic text-xl leading-relaxed">
                &ldquo;Let&apos;s see if we can win some awards together with your photos!&rdquo;
              </p>
            </blockquote>
            <Link href="/price-list" className="btn-navy">
              Book a Session
            </Link>
          </div>
        </div>
      </section>

      {/* Afrikaans bio */}
      <section className="py-20 bg-warm-gray px-6">
        <div className="max-w-3xl mx-auto">
          <p className="section-label text-center">In Afrikaans</p>
          <h2 className="font-serif text-3xl text-charcoal text-center mb-6">&apos;n Passie vir Kuns</h2>
          <div className="divider-navy" />
          <div className="mt-10 space-y-5 text-charcoal/60 font-sans leading-relaxed">
            <p>
              Pierre Vee is &lsquo;n hoogs professionele en luukse fotograaf, spesiaal vir hulle wat
              immergroen en foutlose herinneringe wil verewig.
            </p>
            <p>
              Pierre is &lsquo;n bekroonde fotograaf, wat verskeie internasionale #1 foto&apos;s insluit. Sy
              werk is ook in verskeie media gepubliseer, onder andere die internasionale
              Foto-tydskrif, <em>&quot;Fine Art Emotions.&quot;</em> Hy het &lsquo;n diploma in &quot;Advanced Photography&quot;
              sowel as in Photoshop en Lightroom editing.
            </p>
            <p>
              Pierre bied ook verskeie fotografieklasse aan, insluitend &lsquo;n Beginnersklas tot en met
              die uiteindelike Meesterklas.
            </p>
            <p>
              In 2019 is Pierre aangewys as die no. 3 fotograaf in die wêreld vir die kategorie
              &quot;Wedding&quot;, sowel as die no. 5 internasionale fotograaf vir kategorie &quot;Babies &amp;
              Children&quot; deur die webtuiste Pixoto.com.
            </p>
            <p className="text-navy font-serif italic text-lg text-center pt-4">
              &ldquo;Kom ons kyk of ons saam &lsquo;n paar toekennings kan verower met jou foto&apos;s!
              Ek sien uit om jou te ontmoet.&rdquo;
            </p>
          </div>
        </div>
      </section>

      {/* Awards */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <p className="section-label">Achievements</p>
          <h2 className="section-heading">International Recognition</h2>
          <div className="divider-navy" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {awards.map((a) => (
            <div key={a.label} className="card-light text-center">
              <p className="font-serif text-5xl text-navy mb-3">{a.stat}</p>
              <p className="text-charcoal/80 font-sans text-sm mb-2 leading-snug">{a.label}</p>
              <p className="text-charcoal/30 text-xs font-sans tracking-wide">{a.source}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Quote from client */}
      <section className="py-20 bg-warm-gray px-6">
        <div className="max-w-3xl mx-auto text-center">
          <svg className="w-10 h-10 text-navy/30 mx-auto mb-8" fill="currentColor" viewBox="0 0 32 32">
            <path d="M10 8C5.6 8 2 11.6 2 16s3.6 8 8 8 8-3.6 8-8V8h-8zm12 0c-4.4 0-8 3.6-8 8s3.6 8 8 8 8-3.6 8-8V8h-8z" />
          </svg>
          <p className="font-serif text-2xl md:text-3xl text-charcoal/80 leading-relaxed italic mb-8">
            &ldquo;Pierre Vee is phenomenal. He has this amazing talent to take the nature surrounding
            the person he is photographing, and turn that surroundings into a poem that envelops
            that person. It is extraordinary to me, and I don&apos;t think I have ever seen anything
            like it before.&rdquo;
          </p>
          <p className="text-navy text-sm tracking-widest uppercase font-sans">— Corneille</p>
        </div>
      </section>
    </>
  );
}
