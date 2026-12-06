import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface FAQItem {
  question: string;
  answer: string;
  category: 'General' | 'Apps' | 'Books' | 'Projects' | 'Tech';
}

const FAQ_DATA: FAQItem[] = [
  {
    category: 'Apps',
    question: 'What is Gallery Club APK and how is it engineered?',
    answer: 'Gallery Club is an Apple Photos inspired Android media gallery engineered natively in Kotlin & Jetpack Compose by Abhinav Kumar Singh. It features fluid 60/120 FPS timeline grids, frosted glass navigation capsules, hardware-accelerated EXIF metadata inspection, and 100% offline local database execution using Android Room and Coil 2.7.0.'
  },
  {
    category: 'Apps',
    question: 'What is GameHub 2.0 APK and how do I download it for Android?',
    answer: 'GameHub 2.0 is an instant, frictionless HTML5 gaming launcher platform engineered by Abhinav Kumar Singh. You can download the official native Android package (Game Hub 2.0.apk, 19.3 MB) directly from the Apps page with zero fees and full support for Dark and Light mode interfaces.'
  },
  {
    category: 'General',
    question: 'Who is Abhinav Kumar Singh?',
    answer: 'Abhinav Kumar Singh is a software architect, AI developer, and author. He builds Zoya AI, Era Browser, Gallery Club, Balance Planner, and Vive Link, and has authored two open-access digital books: FROM FAITH TO FACTS and NOT MARKS, I WROTE CODE.'
  },
  {
    category: 'General',
    question: 'What Google Cloud certifications has Abhinav Kumar Singh earned?',
    answer: 'Abhinav has earned hands-on Google Cloud credentials verified on Google Skills Boost: Analyze Images with the Cloud Vision API (Badge ID: 29020114) and Using the Google Cloud Speech API (Badge ID: 29054992).'
  },
  {
    category: 'Books',
    question: 'What is "FROM FAITH TO FACTS" by Abhinav Kumar Singh about?',
    answer: '"FROM FAITH TO FACTS: My Journey from Religion to Atheism" (Kotobee Book ID: 169244) is an intellectual memoir and philosophical critique tracing Abhinav’s transition from traditional upbringing to rational skepticism, examining scriptures, evolutionary morality, and secular humanism.'
  },
  {
    category: 'Books',
    question: 'Where can I read "FROM FAITH TO FACTS" and "NOT MARKS, I WROTE CODE" for free?',
    answer: 'Both books are 100% free with open access. You can read them directly on this website using the built-in Reader at https://im-abhinav.site/books, or on the Kotobee Digital Library (Book IDs 169244 and 166710).'
  },
  {
    category: 'Books',
    question: 'What is "NOT MARKS, I WROTE CODE" about?',
    answer: '"NOT MARKS, I WROTE CODE: The True Story of a 14-Year-Old Self-Taught Architect" (Kotobee Book ID: 166710) is an autobiography chronicling Abhinav’s journey learning systems engineering from age 14 and prioritizing real product engineering over rote memorization.'
  },
  {
    category: 'Books',
    question: 'Can I read both books directly in-page without downloading?',
    answer: 'Yes. The Books page includes an integrated reader supporting both the interactive Kotobee embed and a distraction-free text reader with chapter search and print/PDF export.'
  },
  {
    category: 'Projects',
    question: 'What are Abhinav’s flagship software systems?',
    answer: 'Core systems include Gallery Club (120Hz native Android gallery), Zoya AI (speech & reasoning assistant), Era Browser (tab memory isolation), Balance Planner (offline Android planner in Kotlin), and Vive Link (real-time WebRTC media collaboration).'
  },
  {
    category: 'Projects',
    question: 'How does Vive Link establish low-latency real-time connections?',
    answer: 'Vive Link establishes direct P2P WebRTC audio/video rooms using STUN/TURN ICE traversal and synchronizes room state via Supabase real-time channels.'
  },
  {
    category: 'Tech',
    question: 'What programming languages and frameworks does Abhinav use?',
    answer: 'TypeScript, React, Vite, Tailwind CSS, Kotlin, Jetpack Compose, Python, C++, Node.js, WebRTC, PostgreSQL/Supabase, Room SQLite, and Google Cloud APIs.'
  },
  {
    category: 'General',
    question: 'How can I contact Abhinav for project inquiries or engineering work?',
    answer: 'You can reach Abhinav directly on WhatsApp or call +91 74881 57384, email abhinavsin963@gmail.com, or initiate dealing straight from the Services or Contact page.'
  }
];

export default function FAQ() {
  const [activeTab, setActiveTab] = useState<'All' | 'General' | 'Apps' | 'Books' | 'Projects' | 'Tech'>('All');
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const filteredFAQ = FAQ_DATA.filter(
    (faq) => activeTab === 'All' || faq.category === activeTab
  );

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section
      id="faq-section"
      className="py-24 px-5 sm:px-8 border-t border-[var(--border-subtle)] bg-[var(--bg-elevated)]"
    >
      <div className="max-w-4xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-xs font-medium tracking-wide text-[var(--text-secondary)] mb-3">
            Support &amp; Reference
          </p>
          <h2 className="text-3xl sm:text-5xl font-semibold tracking-[-0.03em] text-[var(--text-primary)] mb-4">
            Questions &amp; Answers.
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
            Direct factual answers covering Android releases, publications, architecture, and inquiries.
          </p>
        </div>

        {/* Minimal Segmented Tabs */}
        <div className="flex justify-center mb-10 overflow-x-auto no-scrollbar">
          <div className="inline-flex p-1 rounded-full bg-[var(--bg-primary)] border border-[var(--border-subtle)] gap-1">
            {(['All', 'General', 'Apps', 'Books', 'Projects', 'Tech'] as const).map((tab) => (
              <button
                key={tab}
                id={`faq-tab-${tab.toLowerCase()}`}
                onClick={() => {
                  setActiveTab(tab);
                  setOpenIndex(null);
                }}
                className={`px-4 py-1.5 rounded-full text-xs font-medium cursor-pointer transition-all whitespace-nowrap ${
                  activeTab === tab
                    ? 'apple-btn-primary shadow-sm'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Hairline Accordion Container */}
        <div className="rounded-3xl apple-card divide-y divide-[var(--border-subtle)] overflow-hidden">
          {filteredFAQ.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={faq.question} id={`faq-item-${idx}`}>
                <button
                  type="button"
                  onClick={() => toggleFAQ(idx)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between px-6 sm:px-8 py-5 text-left text-sm sm:text-base font-medium text-[var(--text-primary)] cursor-pointer transition-colors hover:bg-[var(--bg-card-hover)]"
                >
                  <span className="pr-6 tracking-tight">{faq.question}</span>
                  <span
                    className={`w-6 h-6 rounded-full border border-[var(--border-subtle)] flex items-center justify-center text-[var(--text-secondary)] shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-45 text-[var(--text-primary)]' : ''
                    }`}
                    aria-hidden="true"
                  >
                    +
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 sm:px-8 pb-6 text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed space-y-3">
                        <p>{faq.answer}</p>
                        {faq.question.includes('contact Abhinav') && (
                          <div className="flex flex-wrap items-center gap-3 pt-1">
                            <a
                              href="tel:+917488157384"
                              className="apple-btn-secondary px-3.5 py-1.5 rounded-full text-xs font-medium"
                            >
                              Call +91 74881 57384
                            </a>
                            <a
                              href="mailto:abhinavsin963@gmail.com"
                              className="apple-btn-secondary px-3.5 py-1.5 rounded-full text-xs font-medium"
                            >
                              Email abhinavsin963@gmail.com
                            </a>
                          </div>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
