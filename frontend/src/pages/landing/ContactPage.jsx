import { useState } from 'react';
import {
  Mail,
  Send,
  AlertCircle,
  Info,
  Sparkles,
} from 'lucide-react';

// Replace with your real contact email when ready
const CONFIGURED_CONTACT_EMAIL = 'your-email@example.com';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [submissionNotice, setSubmissionNotice] = useState('');

  const validate = () => {
    const nextErrors = {};
    if (!formData.name.trim()) {
      nextErrors.name = 'Please enter your name.';
    }
    if (!formData.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.subject.trim()) {
      nextErrors.subject = 'Please enter a subject.';
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      nextErrors.message = 'Please enter a message of at least 10 characters.';
    }
    return nextErrors;
  };

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
    if (submissionNotice) {
      setSubmissionNotice('');
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    // Integration point for future Spring Boot POST /api/contact endpoint:
    // Currently no contact REST controller is configured in the backend,
    // so we do not display a fake successful submission.
    setSubmissionNotice(
      'Your message passed validation and is ready to connect to a Spring Boot contact endpoint (not yet configured on the backend).'
    );
  };

  return (
    <div className="mx-auto max-w-4xl space-y-12 px-4 pt-12 pb-20 sm:px-6 lg:px-8">
      {/* Page Heading */}
      <div className="mx-auto max-w-2xl text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-orange-500/35 bg-orange-500/10 px-3.5 py-1 text-xs font-semibold text-orange-300">
          <Sparkles className="h-3.5 w-3.5" />
          <span>Contact FlareAI</span>
        </span>
        <h1 className="mt-4 bg-linear-to-r from-white via-orange-100 to-orange-400 bg-clip-text text-3xl font-extrabold tracking-tight text-transparent sm:text-5xl">
          Let&apos;s Connect
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-zinc-400 sm:text-base">
          Have questions, suggestions or feedback about FlareAI? Feel free to get in touch.
        </p>
      </div>

      {/* Contact Card */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left Info Panel */}
        <div className="glass-panel flex flex-col justify-between rounded-3xl p-6 sm:p-7 lg:col-span-5">
          <div>
            <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-orange-500/35 bg-orange-500/10 text-orange-400">
              <Mail className="h-5 w-5" />
            </div>
            <h2 className="mt-4 text-lg font-bold text-white">
              Project Inquiries & Feedback
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-zinc-400 sm:text-sm">
              Use the form to validate and prepare your message regarding FlareAI features, architecture, or collaboration.
            </p>

            <div className="mt-6 rounded-2xl border border-white/8 bg-black/40 p-4">
              <p className="text-[11px] font-semibold tracking-wider text-zinc-500 uppercase">
                Configured Contact Email Placeholder
              </p>
              <p className="mt-1 font-mono text-xs text-orange-300">
                {CONFIGURED_CONTACT_EMAIL}
              </p>
            </div>
          </div>

          <div className="mt-6 flex items-start gap-2.5 rounded-xl border border-blue-500/25 bg-blue-500/10 p-3.5 text-xs leading-relaxed text-blue-200/90">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" />
            <p>
              This contact form includes full input validation and is structured for integration with a Spring Boot REST endpoint when enabled.
            </p>
          </div>
        </div>

        {/* Right Validated Contact Form */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="glass-panel solar-border-glow space-y-4 rounded-3xl p-6 sm:p-8 lg:col-span-7"
        >
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-zinc-200">
              Name <span className="text-orange-400">*</span>
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => handleChange('name', e.target.value)}
              placeholder="Enter your full name"
              className="w-full rounded-xl border border-white/10 bg-black/50 px-4 py-2.5 text-sm text-white placeholder-zinc-500 focus:border-orange-500/60 focus:outline-none"
            />
            {errors.name && (
              <p className="mt-1 flex items-center gap-1 text-xs text-red-400">
                <AlertCircle className="h-3.5 w-3.5" />
                <span>{errors.name}</span>
              </p>
            )}
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold text-zinc-200">
              Email <span className="text-orange-400">*</span>
            </label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => handleChange('email', e.target.value)}
              placeholder="Enter your email address"
              className="w-full rounded-xl border border-white/10 bg-black/50 px-4 py-2.5 text-sm text-white placeholder-zinc-500 focus:border-orange-500/60 focus:outline-none"
            />
            {errors.email && (
              <p className="mt-1 flex items-center gap-1 text-xs text-red-400">
                <AlertCircle className="h-3.5 w-3.5" />
                <span>{errors.email}</span>
              </p>
            )}
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold text-zinc-200">
              Subject <span className="text-orange-400">*</span>
            </label>
            <input
              type="text"
              value={formData.subject}
              onChange={(e) => handleChange('subject', e.target.value)}
              placeholder="What is your message about?"
              className="w-full rounded-xl border border-white/10 bg-black/50 px-4 py-2.5 text-sm text-white placeholder-zinc-500 focus:border-orange-500/60 focus:outline-none"
            />
            {errors.subject && (
              <p className="mt-1 flex items-center gap-1 text-xs text-red-400">
                <AlertCircle className="h-3.5 w-3.5" />
                <span>{errors.subject}</span>
              </p>
            )}
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold text-zinc-200">
              Message <span className="text-orange-400">*</span>
            </label>
            <textarea
              rows={4}
              value={formData.message}
              onChange={(e) => handleChange('message', e.target.value)}
              placeholder="Write your question, suggestion, or feedback..."
              className="w-full resize-none rounded-xl border border-white/10 bg-black/50 p-3.5 text-sm text-white placeholder-zinc-500 focus:border-orange-500/60 focus:outline-none"
            />
            {errors.message && (
              <p className="mt-1 flex items-center gap-1 text-xs text-red-400">
                <AlertCircle className="h-3.5 w-3.5" />
                <span>{errors.message}</span>
              </p>
            )}
          </div>

          {submissionNotice && (
            <div className="flex items-start gap-2.5 rounded-xl border border-amber-500/35 bg-amber-950/35 p-3.5 text-xs leading-relaxed text-amber-200">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
              <span>{submissionNotice}</span>
            </div>
          )}

          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-linear-to-r from-amber-500 via-orange-500 to-orange-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-orange-500/25 transition-all hover:brightness-110"
          >
            <Send className="h-4 w-4" />
            <span>Send Message</span>
          </button>
        </form>
      </div>
    </div>
  );
};

export default ContactPage;