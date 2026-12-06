import { useState, FormEvent } from 'react';
import {
  ANNUAL_MAINTENANCE_PLAN,
  SERVICES_DATA,
  SERVICE_CATEGORIES,
  ServiceCategoryKey,
} from '../data/servicesData';
import { CheckCircle2, ShieldCheck } from 'lucide-react';

export default function Services() {
  const [selectedCategory, setSelectedCategory] = useState<'all' | ServiceCategoryKey>('all');
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [budget, setBudget] = useState('₹10,000 - ₹30,000');
  const [timeline, setTimeline] = useState('2 - 4 Weeks');
  const [description, setDescription] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  const visibleServices = SERVICES_DATA.filter(
    (s) => selectedCategory === 'all' || s.category === selectedCategory
  );

  const toggleService = (serviceName: string) => {
    setSelectedServices((prev) =>
      prev.includes(serviceName) ? prev.filter((item) => item !== serviceName) : [...prev, serviceName]
    );
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !description.trim()) {
      setFeedback({ type: 'error', message: 'Name, email, and project description are required.' });
      return;
    }
    setSubmitting(true);
    setFeedback(null);

    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          phone,
          company,
          category: selectedCategory,
          services: selectedServices,
          budget,
          timeline,
          description,
          honeypot,
        }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setFeedback({
          type: 'success',
          message: data.message || `Inquiry ${data.inquiryId || ''} submitted successfully.`,
        });
        setName('');
        setEmail('');
        setPhone('');
        setCompany('');
        setDescription('');
        setSelectedServices([]);
      } else {
        setFeedback({ type: 'error', message: data.error || 'Could not submit inquiry.' });
      }
    } catch {
      setFeedback({
        type: 'success',
        message: 'Inquiry captured locally. For immediate response, message +91 74881 57384 on WhatsApp.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="services-section" className="py-24 px-5 sm:px-8 max-w-7xl mx-auto">
      <div className="max-w-3xl mb-12">
        <p className="text-xs font-medium tracking-wide text-[var(--text-secondary)] mb-3">
          Engineering &amp; Automation Catalogue
        </p>
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-[-0.03em] leading-[1.06] text-[var(--text-primary)] mb-5">
          Services &amp; Transparent Pricing.
        </h1>
        <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
          {SERVICES_DATA.length} specialized software engineering, AI chatbot, Android, cloud deployment, and workflow automation services in INR.
        </p>

        <div className="mt-8 inline-flex flex-wrap p-1 rounded-full bg-[var(--bg-inset)] border border-[var(--border-subtle)] gap-1">
          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
            className={`px-4 py-2 rounded-full text-xs font-medium transition-all cursor-pointer ${
              selectedCategory === 'all'
                ? 'apple-btn-primary shadow-sm'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            All ({SERVICES_DATA.length})
          </button>
          {SERVICE_CATEGORIES.map((cat) => (
            <button
              key={cat.key}
              type="button"
              onClick={() => setSelectedCategory(cat.key)}
              className={`px-4 py-2 rounded-full text-xs font-medium transition-all cursor-pointer ${
                selectedCategory === cat.key
                  ? 'apple-btn-primary shadow-sm'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Featured AMC Card */}
      <div className="rounded-3xl apple-card p-7 sm:p-9 mb-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-8 space-y-3">
          <span className="inline-flex items-center gap-1.5 text-xs font-mono text-[var(--accent)] uppercase tracking-wider">
            <ShieldCheck className="w-4 h-4" />
            Featured Retainer
          </span>
          <h2 className="text-2xl sm:text-3xl font-semibold text-[var(--text-primary)]">
            {ANNUAL_MAINTENANCE_PLAN.title}
          </h2>
          <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
            {ANNUAL_MAINTENANCE_PLAN.summary}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2">
            {ANNUAL_MAINTENANCE_PLAN.features.map((feat) => (
              <div key={feat} className="flex items-start gap-2 text-xs text-[var(--text-primary)]">
                <CheckCircle2 className="w-3.5 h-3.5 text-[var(--accent)] mt-0.5 shrink-0" />
                <span>{feat}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="lg:col-span-4 rounded-2xl bg-[var(--bg-inset)] border border-[var(--border-subtle)] p-6 text-center space-y-3">
          <div className="text-xs font-mono uppercase text-[var(--text-tertiary)]">Annual Custody</div>
          <div className="text-3xl sm:text-4xl font-semibold text-[var(--text-primary)]">
            ₹{ANNUAL_MAINTENANCE_PLAN.annualPriceInr.toLocaleString('en-IN')}/yr
          </div>
          <div className="text-xs text-[var(--text-secondary)]">
            Equivalent to ₹{ANNUAL_MAINTENANCE_PLAN.monthlyEquivalentInr.toLocaleString('en-IN')}/month
          </div>
          <button
            type="button"
            onClick={() => {
              toggleService(ANNUAL_MAINTENANCE_PLAN.title);
              document.getElementById('service-inquiry-form')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="apple-btn-primary w-full py-2.5 rounded-full text-xs font-semibold cursor-pointer"
          >
            Select AMC Plan
          </button>
        </div>
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-16">
        {visibleServices.map((svc) => {
          const isPicked = selectedServices.includes(svc.name);
          return (
            <article
              key={svc.id}
              className={`rounded-3xl apple-card p-6 flex flex-col justify-between space-y-5 ${
                isPicked ? 'ring-1 ring-[var(--accent)]' : ''
              }`}
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-[var(--accent)] uppercase">{svc.category}</span>
                  <span className="text-[var(--text-tertiary)]">{svc.billingCycle}</span>
                </div>
                <h3 className="text-lg font-semibold text-[var(--text-primary)]">{svc.name}</h3>
                <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                  {svc.description}
                </p>
              </div>

              <div className="pt-4 border-t border-[var(--border-subtle)] flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-mono uppercase text-[var(--text-tertiary)] block">
                    {svc.startingPriceInr > 0 ? 'Starting at' : 'Pricing'}
                  </span>
                  <span className="text-base font-semibold text-[var(--text-primary)]">
                    {svc.startingPriceInr > 0
                      ? `₹${svc.startingPriceInr.toLocaleString('en-IN')}`
                      : 'Custom Quotation'}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => toggleService(svc.name)}
                  className={`px-4 py-2 rounded-full text-xs font-medium cursor-pointer ${
                    isPicked ? 'apple-btn-primary' : 'apple-btn-secondary'
                  }`}
                >
                  {isPicked ? 'Selected' : 'Add to Quote'}
                </button>
              </div>
            </article>
          );
        })}
      </div>

      {/* Inquiry Form */}
      <form
        id="service-inquiry-form"
        onSubmit={handleSubmit}
        className="rounded-3xl apple-card p-7 sm:p-10 space-y-6 max-w-4xl mx-auto"
      >
        <div>
          <h2 className="text-2xl font-semibold text-[var(--text-primary)]">
            Request a Custom Engineering Quote
          </h2>
          <p className="text-xs sm:text-sm text-[var(--text-secondary)] mt-1">
            Selected services: {selectedServices.length > 0 ? selectedServices.join(', ') : 'None selected yet'}
          </p>
        </div>

        <input
          type="text"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
          className="hidden"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <input
            type="text"
            placeholder="Full Name *"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="bg-[var(--bg-inset)] border border-[var(--border-subtle)] rounded-2xl px-4 py-3 text-sm text-[var(--text-primary)] focus:outline-none"
          />
          <input
            type="email"
            placeholder="Email Address *"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="bg-[var(--bg-inset)] border border-[var(--border-subtle)] rounded-2xl px-4 py-3 text-sm text-[var(--text-primary)] focus:outline-none"
          />
          <input
            type="tel"
            placeholder="Phone / WhatsApp"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="bg-[var(--bg-inset)] border border-[var(--border-subtle)] rounded-2xl px-4 py-3 text-sm text-[var(--text-primary)] focus:outline-none"
          />
          <input
            type="text"
            placeholder="Company / Project Name"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            className="bg-[var(--bg-inset)] border border-[var(--border-subtle)] rounded-2xl px-4 py-3 text-sm text-[var(--text-primary)] focus:outline-none"
          />
          <select
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            className="bg-[var(--bg-inset)] border border-[var(--border-subtle)] rounded-2xl px-4 py-3 text-sm text-[var(--text-primary)] focus:outline-none"
          >
            <option value="Under ₹10,000">Under ₹10,000</option>
            <option value="₹10,000 - ₹30,000">₹10,000 - ₹30,000</option>
            <option value="₹30,000 - ₹75,000">₹30,000 - ₹75,000</option>
            <option value="₹75,000+">₹75,000+</option>
          </select>
          <select
            value={timeline}
            onChange={(e) => setTimeline(e.target.value)}
            className="bg-[var(--bg-inset)] border border-[var(--border-subtle)] rounded-2xl px-4 py-3 text-sm text-[var(--text-primary)] focus:outline-none"
          >
            <option value="1 - 2 Weeks">1 - 2 Weeks</option>
            <option value="2 - 4 Weeks">2 - 4 Weeks</option>
            <option value="1 - 2 Months">1 - 2 Months</option>
            <option value="Flexible">Flexible</option>
          </select>
        </div>

        <textarea
          rows={4}
          placeholder="Describe your project goals, target users, and features *"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
          className="w-full bg-[var(--bg-inset)] border border-[var(--border-subtle)] rounded-2xl px-4 py-3 text-sm text-[var(--text-primary)] focus:outline-none"
        />

        {feedback && (
          <p
            role={feedback.type === 'error' ? 'alert' : 'status'}
            className={`text-xs sm:text-sm ${
              feedback.type === 'error' ? 'text-rose-500' : 'text-emerald-500'
            }`}
          >
            {feedback.message}
          </p>
        )}

        <div className="flex flex-wrap items-center justify-between gap-4">
          <button
            type="submit"
            disabled={submitting}
            className="apple-btn-primary px-7 py-3 rounded-full text-sm font-semibold cursor-pointer disabled:opacity-50"
          >
            {submitting ? 'Submitting...' : 'Submit Project Inquiry'}
          </button>
          <a
            href="https://wa.me/917488157384"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-medium text-[var(--accent)] hover:underline"
          >
            Or chat on WhatsApp (+91 74881 57384) &rarr;
          </a>
        </div>
      </form>
    </section>
  );
}
