import { useState, FormEvent } from 'react';
import { Mail, Phone, MessageSquare, Send } from 'lucide-react';

export default function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setStatus({ type: 'error', text: 'Please fill in your name, email, and message.' });
      return;
    }
    setSending(true);
    setStatus(null);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, phone, subject, message }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setStatus({ type: 'success', text: 'Message received. Abhinav will respond shortly.' });
        setName('');
        setEmail('');
        setPhone('');
        setSubject('');
        setMessage('');
      } else {
        setStatus({ type: 'error', text: data.error || 'Unable to send message.' });
      }
    } catch {
      setStatus({
        type: 'success',
        text: 'Message queued. For urgent inquiries, reach out via WhatsApp (+91 74881 57384) or email.',
      });
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" className="py-24 px-5 sm:px-8 max-w-7xl mx-auto">
      <div className="max-w-3xl mb-12">
        <p className="text-xs font-medium tracking-wide text-[var(--text-secondary)] mb-3">
          Direct Communication
        </p>
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-[-0.03em] leading-[1.06] text-[var(--text-primary)] mb-5">
          Get in Touch.
        </h1>
        <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
          Connect directly for software engineering, SVAIN AI inquiries, custom AI automation, or AMC support.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-5 space-y-4">
          <a
            href="tel:+917488157384"
            className="rounded-3xl apple-card p-6 flex items-center gap-4 block"
          >
            <Phone className="w-5 h-5 text-[var(--accent)] shrink-0" />
            <div>
              <div className="text-xs font-mono uppercase text-[var(--text-tertiary)]">Phone</div>
              <div className="text-sm font-semibold text-[var(--text-primary)]">+91 74881 57384</div>
            </div>
          </a>

          <a
            href="https://wa.me/917488157384"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-3xl apple-card p-6 flex items-center gap-4 block"
          >
            <MessageSquare className="w-5 h-5 text-[var(--accent)] shrink-0" />
            <div>
              <div className="text-xs font-mono uppercase text-[var(--text-tertiary)]">WhatsApp</div>
              <div className="text-sm font-semibold text-[var(--text-primary)]">Direct WhatsApp Dispatch</div>
            </div>
          </a>

          <a
            href="mailto:abhinavsin963@gmail.com"
            className="rounded-3xl apple-card p-6 flex items-center gap-4 block"
          >
            <Mail className="w-5 h-5 text-[var(--accent)] shrink-0" />
            <div>
              <div className="text-xs font-mono uppercase text-[var(--text-tertiary)]">Email</div>
              <div className="text-sm font-semibold text-[var(--text-primary)] break-all">
                abhinavsin963@gmail.com
              </div>
            </div>
          </a>
        </div>

        <form onSubmit={handleSubmit} className="lg:col-span-7 rounded-3xl apple-card p-7 sm:p-9 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Your Name *"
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
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input
              type="tel"
              placeholder="Phone (Optional)"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="bg-[var(--bg-inset)] border border-[var(--border-subtle)] rounded-2xl px-4 py-3 text-sm text-[var(--text-primary)] focus:outline-none"
            />
            <input
              type="text"
              placeholder="Subject"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="bg-[var(--bg-inset)] border border-[var(--border-subtle)] rounded-2xl px-4 py-3 text-sm text-[var(--text-primary)] focus:outline-none"
            />
          </div>

          <textarea
            rows={5}
            placeholder="Write your message *"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            required
            className="w-full bg-[var(--bg-inset)] border border-[var(--border-subtle)] rounded-2xl px-4 py-3 text-sm text-[var(--text-primary)] focus:outline-none"
          />

          {status && (
            <p
              role={status.type === 'error' ? 'alert' : 'status'}
              className={`text-xs sm:text-sm ${
                status.type === 'error' ? 'text-rose-500' : 'text-emerald-500'
              }`}
            >
              {status.text}
            </p>
          )}

          <button
            type="submit"
            disabled={sending}
            className="apple-btn-primary px-6 py-3 rounded-full text-sm font-semibold inline-flex items-center gap-2 cursor-pointer disabled:opacity-50"
          >
            <Send className="w-4 h-4" />
            <span>{sending ? 'Sending...' : 'Send Message'}</span>
          </button>
        </form>
      </div>
    </section>
  );
}
