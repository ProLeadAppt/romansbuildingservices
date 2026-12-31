import { SEO } from '@/components/SEO';
import { Phone, Mail, Clock, MapPin, Instagram, Facebook } from 'lucide-react';
import { ContactPageSchema, FAQSchema } from '@/components/LocalSEO/StructuredData';
import { QuoteSurvey } from '@/components/quote';

const contactFaqs = [
  {
    question: 'How quickly can Minas come out for a quote?',
    answer:
      'Call Minas on 0414 922 276 with your suburb, photographs and repair details. Assessment timing depends on the scope, access and availability; discuss the next step before arranging a visit.'
  },
  {
    question: 'Is the quote really free?',
    answer:
      'Before arranging an assessment, ask what it includes and whether there is a fee. A repair quote and a diagnostic investigation can involve different work; clarify scope, exclusions and any specialist advice at the start.'
  },
  {
    question: 'Do you do small jobs or only full restorations?',
    answer:
      'Contact us about smaller masonry repairs as well as larger restoration work. Include photographs taken from a safe place and a description of the issue so we can discuss suitability, access and availability before arranging an assessment.'
  },
  {
    question: 'Are you licenced and insured?',
    answer:
      'Ask for the current licence and insurance details relevant to your proposed work, and confirm the contracting business named on the quote. Check that the licence scope and any required specialist appointments match the repair before authorising it.'
  },
  {
    question: 'Which local areas do you service?',
    answer:
      'We work across Sydney, including the Sydney CBD, the Inner West, Balmain and the Hawkesbury. Include your suburb and a description of the repair so we can discuss the scope and practical next steps.'
  },
  {
    question: 'How do I pay?',
    answer:
      'Payment methods, any deposit and progress payments should be agreed in the written quote or contract before work is booked. Ask for the amounts, payment stages and any applicable fees so you can review the full terms.'
  }
];

export default function ContactPage() {
  return (
    <>
      <SEO
        title="Contact Romans | Sydney CBD, Inner West & Greater Sydney"
        description="Call Minas on 0414 922 276 to discuss masonry repairs from 51 Beaumaris St, Enfield NSW 2136, serving the Sydney CBD, Inner West and across Sydney."
        canonical="/contact"
      />
      <ContactPageSchema />
      <FAQSchema faqs={contactFaqs} />

      <div className="min-h-screen font-body">
        {/* Hero Banner */}
        <section className="bg-navy texture-grain py-24">
          <div className="container mx-auto px-4 text-center">
            <h1
              className="font-heading text-4xl md:text-5xl text-white mb-4">
              Get in Touch
            </h1>
            <p
              className="text-white/80 text-lg max-w-2xl mx-auto">
              Romans Building Services does masonry, heritage restoration and structural repairs. Call Minas on 0414 922 276, or fill in the form with your suburb and repair details.
            </p>
          </div>
        </section>

        {/* Content */}
        <section className="bg-white py-16 px-4">
          <div className="container mx-auto">
            <div className="grid lg:grid-cols-3 gap-12 max-w-6xl mx-auto">
              {/* Left: Survey */}
              <div
                className="lg:col-span-2">
                <div className="bg-bg-light rounded-lg p-6 md:p-8">
                  <QuoteSurvey variant="inline" headingLevel="h2" />
                </div>
              </div>

              {/* Right: Info Cards */}
              <div
                className="space-y-4">
                <div className="bg-bg-light rounded-lg p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <Phone className="w-5 h-5 text-navy" />
                    <span className="text-text-muted font-semibold text-sm uppercase tracking-wide">
                      Phone
                    </span>
                  </div>
                  <a
                    href="tel:0414922276"
                    className="font-heading text-2xl md:text-3xl text-navy hover:text-navy-light transition-colors">
                    0414 922 276
                  </a>
                </div>

                <div className="bg-bg-light rounded-lg p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <Mail className="w-5 h-5 text-navy" />
                    <span className="text-text-muted font-semibold text-sm uppercase tracking-wide">
                      Email
                    </span>
                  </div>
                  <a
                    href="mailto:romanspropertyservices@gmail.com"
                    className="text-navy hover:text-navy-light transition-colors font-semibold break-all">
                    romanspropertyservices@gmail.com
                  </a>
                </div>

                <div className="bg-bg-light rounded-lg p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <Clock className="w-5 h-5 text-navy" />
                    <span className="text-text-muted font-semibold text-sm uppercase tracking-wide">
                      Hours
                    </span>
                  </div>
                  <p className="text-text-primary font-semibold">
                    Monday to Saturday, 9am to 5pm
                  </p>
                </div>

                <div className="bg-bg-light rounded-lg p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <MapPin className="w-5 h-5 text-navy" />
                    <span className="text-text-muted font-semibold text-sm uppercase tracking-wide">
                      Address
                    </span>
                  </div>
                  <p className="text-text-primary font-semibold">51 Beaumaris St, Enfield NSW 2136</p>
                  <p className="text-text-muted text-sm mt-2">Based in the Inner West. Serving the Sydney CBD, the Inner West and across Sydney.</p>
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=51+Beaumaris+St+Enfield+NSW+2136"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center mt-3 text-navy hover:text-navy-light transition-colors font-semibold underline">
                    View Enfield address on a map
                  </a>
                </div>

                <div className="bg-bg-light rounded-lg p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <Instagram className="w-5 h-5 text-navy" />
                    <span className="text-text-muted font-semibold text-sm uppercase tracking-wide">
                      Instagram
                    </span>
                  </div>
                  <a
                    href="https://www.instagram.com/romansstone/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-navy hover:text-navy-light transition-colors font-semibold">
                    @romansstone
                  </a>
                </div>

                <div className="bg-bg-light rounded-lg p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <Facebook className="w-5 h-5 text-navy" />
                    <span className="text-text-muted font-semibold text-sm uppercase tracking-wide">
                      Facebook
                    </span>
                  </div>
                  <a
                    href="https://www.facebook.com/profile.php?id=100064420306150"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-navy hover:text-navy-light transition-colors font-semibold">
                    Romans Building Services
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ block: readable on-page AND emitted as FAQPage schema */}
        <section className="bg-bg-light py-16 px-4">
          <div className="container mx-auto max-w-4xl">
            <h2 className="font-heading text-3xl md:text-4xl text-navy mb-2 text-center">
              Common Questions Before You Call
            </h2>
            <p className="text-text-muted text-center mb-10 max-w-2xl mx-auto">
              Quick answers about quotes, jobs, licensing and service areas.
              Need something specific?{' '}
              <a href="tel:0414922276" className="text-navy underline underline-offset-4 font-semibold">
                Call Minas on 0414 922 276
              </a>
              .
            </p>
            <div className="space-y-3">
              {contactFaqs.map((faq, i) => (
                <details
                  key={i}
                  className="group bg-white rounded-lg border border-navy/10 overflow-hidden"
                >
                  <summary className="cursor-pointer px-5 py-4 font-heading text-navy text-lg flex items-center justify-between gap-4 select-none">
                    <span>{faq.question}</span>
                    <span
                      aria-hidden
                      className="text-navy/50 group-open:rotate-45 transition-transform text-2xl leading-none"
                    >
                      +
                    </span>
                  </summary>
                  <div className="px-5 pb-5 text-text-primary leading-relaxed">
                    {faq.answer}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
