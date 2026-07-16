import { motion } from 'framer-motion';
import { useState } from 'react';

const contactInfo = [
  {
    icon: (
      <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    label: 'Email',
    value: 'virtunera.dev@gmail.com',
    link: 'mailto:virtunera.dev@gmail.com',
  },
  {
    icon: (
      <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
        <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    label: 'Location',
    value: 'Brunei Darussalam, ASEAN',
    link: null,
  },
  {
    icon: (
      <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    label: 'Response Time',
    value: 'Within 1–2 business days',
    link: null,
  },
];

const topics = ['General Inquiry', 'Partnership Request', 'Onboarding Help', 'Technical Support', 'Media & Press', 'Other'];

const ContactPage = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState('');
  const [statusType, setStatusType] = useState<'success' | 'error'>('success');
  const [submitting, setSubmitting] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('');
    if (!name.trim()) { setStatus('Please enter your name.'); setStatusType('error'); return; }
    if (!email.trim() || !email.includes('@')) { setStatus('Please enter a valid email.'); setStatusType('error'); return; }
    if (!message.trim() || message.trim().length < 10) { setStatus('Message must be at least 10 characters.'); setStatusType('error'); return; }
    setSubmitting(true);
    try {
      await new Promise((r) => setTimeout(r, 800));
      setStatus("Thanks for reaching out! We'll follow up within 1–2 business days.");
      setStatusType('success');
      setName(''); setEmail(''); setTopic(''); setMessage('');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="contact-page-v2">
      {/* Header */}
      <div className="page-header">
        <div className="page-header__kicker">Get in Touch</div>
        <h1 className="page-header__title">Contact NusaLink</h1>
        <p className="page-header__sub">
          Have a question about the platform, need onboarding help, or want to discuss a partnership?
          Reach out and we'll get back to you quickly.
        </p>
      </div>

      <div className="contact-layout">
        {/* Left: info */}
        <div className="contact-info">
          <h2 className="contact-info__title">How can we help?</h2>
          <p className="contact-info__body">
            Whether you're a business looking to get onboarded, a partner interested in the platform,
            or a journalist covering the ASEAN ecosystem — we'd love to hear from you.
          </p>

          <div className="contact-info__cards">
            {contactInfo.map((c) => (
              <div key={c.label} className="contact-info-card">
                <div className="contact-info-card__icon">{c.icon}</div>
                <div>
                  <div className="contact-info-card__label">{c.label}</div>
                  {c.link ? (
                    <a href={c.link} className="contact-info-card__value contact-info-card__value--link">{c.value}</a>
                  ) : (
                    <div className="contact-info-card__value">{c.value}</div>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="contact-faq">
            <h3 className="contact-faq__title">Common Questions</h3>
            {[
              { q: 'How long does organization approval take?', a: 'Typically 1–2 business days after submission.' },
              { q: 'Is NusaLink free to use?', a: 'Registration and basic platform access is free for the pilot phase.' },
              { q: 'Which countries are supported?', a: 'We primarily serve the ASEAN region with a focus on Brunei Darussalam.' },
            ].map((faq) => (
              <div key={faq.q} className="contact-faq-item">
                <div className="contact-faq-item__q">{faq.q}</div>
                <div className="contact-faq-item__a">{faq.a}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: form */}
        <div className="contact-form-card">
          <h2 className="contact-form-card__title">Send us a message</h2>

          {status && statusType === 'success' ? (
            <motion.div
              className="contact-success"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
            >
              <svg width="40" height="40" fill="none" viewBox="0 0 24 24" stroke="#10b981" strokeWidth="1.8">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <h3>Message sent!</h3>
              <p>{status}</p>
              <button className="btn-gold" onClick={() => setStatus('')}>Send Another</button>
            </motion.div>
          ) : (
            <form className="contact-form" onSubmit={onSubmit}>
              <div className="contact-form__row">
                <div className="profile-form-field">
                  <label className="profile-form-label">Your Name <span>*</span></label>
                  <input className="profile-form-input" type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Full name" />
                </div>
                <div className="profile-form-field">
                  <label className="profile-form-label">Email Address <span>*</span></label>
                  <input className="profile-form-input" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" />
                </div>
              </div>

              <div className="profile-form-field profile-form-field--full">
                <label className="profile-form-label">Topic</label>
                <select className="profile-form-input" value={topic} onChange={(e) => setTopic(e.target.value)}>
                  <option value="">Select a topic...</option>
                  {topics.map(t => <option key={t}>{t}</option>)}
                </select>
              </div>

              <div className="profile-form-field profile-form-field--full">
                <label className="profile-form-label">Message <span>*</span></label>
                <textarea className="profile-form-input profile-form-textarea" value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Tell us how we can help..." rows={5} />
              </div>

              {status && statusType === 'error' && (
                <div className="profile-form-message profile-form-message--error">{status}</div>
              )}

              <motion.button
                type="submit"
                className="profile-form-submit"
                disabled={submitting}
                whileHover={{ scale: submitting ? 1 : 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {submitting ? 'Sending...' : 'Send Message'}
              </motion.button>
            </form>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default ContactPage;
