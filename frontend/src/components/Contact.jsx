import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowUpRight,
  CircleAlert,
  CircleCheck,
  Clock,
  LoaderCircle,
  LockKeyhole,
  Mail,
  MapPin,
  Send,
  Smartphone,
  Tag,
  TriangleAlert,
  UserRound,
} from 'lucide-react';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa6';
import Reveal from './Reveal.jsx';
import { portfolio } from '../data/portfolio.js';
import { useToast } from '../context/ToastContext.jsx';
import { sendContactMessage } from '../services/api.js';
import {
  displayUrl,
  hasEmail,
  hasPhone,
  hasUrl,
  notifyNotConfigured,
  telHref,
} from '../utils/links.js';
import { EASE_OUT } from '../utils/motion.js';
import { CONTACT_LIMITS, validateContactForm, validateField } from '../utils/validators.js';

const FIELD_ORDER = ['name', 'email', 'subject', 'message'];

const INITIAL_VALUES = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

function Field({
  name,
  label,
  icon: Icon,
  as = 'input',
  type = 'text',
  placeholder,
  autoComplete,
  maxLength,
  value,
  error,
  onChange,
  onBlur,
  hint,
}) {
  const id = `contact-${name}`;
  const errorId = `${id}-error`;
  const hintId = hint ? `${id}-hint` : undefined;
  const describedBy = [error ? errorId : null, hintId].filter(Boolean).join(' ') || undefined;

  return (
    <div className={`form-field ${error ? 'has-error' : ''}`}>
      <label htmlFor={id}>
        <span>
          {label}
          <span className="form-field__req" aria-hidden="true">
            {' '}
            *
          </span>
        </span>
      </label>

      <div className={`form-field__control ${as === 'textarea' ? 'form-field__control--area' : ''}`}>
        {Icon && as !== 'textarea' ? <Icon size={16} aria-hidden="true" /> : null}
        {as === 'textarea' ? (
          <textarea
            id={id}
            name={name}
            rows={6}
            placeholder={placeholder}
            maxLength={maxLength}
            value={value}
            onChange={onChange}
            onBlur={onBlur}
            aria-invalid={Boolean(error)}
            aria-describedby={describedBy}
            aria-errormessage={error ? errorId : undefined}
            required
          />
        ) : (
          <input
            id={id}
            name={name}
            type={type}
            placeholder={placeholder}
            autoComplete={autoComplete}
            maxLength={maxLength}
            value={value}
            onChange={onChange}
            onBlur={onBlur}
            aria-invalid={Boolean(error)}
            aria-describedby={describedBy}
            aria-errormessage={error ? errorId : undefined}
            required
          />
        )}
      </div>

      {error || hint ? (
        <div className="form-field__foot">
          {error ? (
            <p id={errorId} className="form-field__error" role="alert">
              <CircleAlert size={13} aria-hidden="true" />
              {error}
            </p>
          ) : (
            <span />
          )}
          {hint ? (
            <span id={hintId} className={`form-field__count ${hint.nearLimit ? 'is-near' : ''}`}>
              {hint.text}
            </span>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}

export default function Contact() {
  const { addToast } = useToast();
  const reduceMotion = useReducedMotion();
  const formRef = useRef(null);
  const abortRef = useRef(null);
  const successHeadingRef = useRef(null);

  const [values, setValues] = useState(INITIAL_VALUES);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error
  const [serverError, setServerError] = useState('');
  const [lastMessage, setLastMessage] = useState('');

  const { contactDetails } = portfolio;
  const emailConfigured = hasEmail(contactDetails.email);
  const phoneConfigured = hasPhone(contactDetails.phone);
  const githubConfigured = hasUrl(contactDetails.github);
  const linkedinConfigured = hasUrl(contactDetails.linkedin);

  useEffect(
    () => () => {
      abortRef.current?.abort();
    },
    [],
  );

  useEffect(() => {
    if (status === 'success') successHeadingRef.current?.focus();
  }, [status]);

  const focusField = (field) => {
    formRef.current?.querySelector(`[name="${field}"]`)?.focus();
  };

  const handleChange = (field) => (event) => {
    const { value } = event.target;
    setValues((previous) => ({ ...previous, [field]: value }));

    setErrors((previous) => {
      if (!touched[field] && !previous[field]) return previous;
      const message = validateField(field, value);
      const next = { ...previous };
      if (message) next[field] = message;
      else delete next[field];
      return next;
    });

    if (status === 'error') {
      setStatus('idle');
      setServerError('');
    }
  };

  const handleBlur = (field) => () => {
    setTouched((previous) => ({ ...previous, [field]: true }));
    setErrors((previous) => {
      const message = validateField(field, values[field]);
      const next = { ...previous };
      if (message) next[field] = message;
      else delete next[field];
      return next;
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (status === 'submitting') return;

    const nextErrors = validateContactForm(values);
    setTouched({ name: true, email: true, subject: true, message: true });
    setErrors(nextErrors);

    const firstInvalid = FIELD_ORDER.find((field) => nextErrors[field]);
    if (firstInvalid) {
      focusField(firstInvalid);
      addToast('Please fix the highlighted fields before sending.', {
        type: 'error',
        duration: 4200,
      });
      return;
    }

    setStatus('submitting');
    setServerError('');
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    try {
      const result = await sendContactMessage(
        {
          name: values.name.trim(),
          email: values.email.trim(),
          subject: values.subject.trim(),
          message: values.message.trim(),
        },
        { signal: controller.signal },
      );

      if (result.success !== true) {
        throw new Error('The server did not confirm that the message was saved.');
      }

      setLastMessage(result.message || 'Your message has been received.');
      setValues(INITIAL_VALUES);
      setErrors({});
      setTouched({});
      setServerError('');
      setStatus('success');
      addToast('Message sent successfully — thank you for reaching out!', {
        type: 'success',
        duration: 6000,
      });
    } catch (error) {
      if (error?.code === 'ABORTED') return;

      const fieldErrors = {};
      (error?.errors || []).forEach((entry) => {
        if (FIELD_ORDER.includes(entry.field)) fieldErrors[entry.field] = entry.message;
      });
      if (Object.keys(fieldErrors).length > 0) {
        setErrors(fieldErrors);
        const firstInvalid = FIELD_ORDER.find((field) => fieldErrors[field]);
        if (firstInvalid) {
          window.setTimeout(() => focusField(firstInvalid), 40);
        }
      }

      setServerError(
        error?.message ||
          'Your message could not be sent right now. Please try again in a moment.',
      );
      setStatus('error');
      addToast("Your message wasn't sent. Nothing was submitted — please try again.", {
        type: 'error',
        duration: 5600,
      });
    } finally {
      if (abortRef.current === controller) abortRef.current = null;
    }
  };

  const channels = [
    {
      key: 'email',
      label: 'Email',
      icon: Mail,
      configured: emailConfigured,
      value: emailConfigured ? contactDetails.email.trim() : 'Email address to be added',
      placeholder: 'Email address to be added',
      href: emailConfigured ? `mailto:${contactDetails.email.trim()}` : null,
      toastLabel: 'Email address',
    },
    {
      key: 'phone',
      label: 'Mobile',
      icon: Smartphone,
      configured: phoneConfigured,
      value: phoneConfigured ? contactDetails.phone.trim() : 'Mobile number to be added',
      placeholder: 'Mobile number to be added',
      href: phoneConfigured ? telHref(contactDetails.phone) : null,
      toastLabel: 'Mobile number',
    },
    {
      key: 'linkedin',
      label: 'LinkedIn',
      icon: FaLinkedinIn,
      configured: linkedinConfigured,
      value: linkedinConfigured
        ? displayUrl(contactDetails.linkedin)
        : 'LinkedIn profile to be added',
      placeholder: 'LinkedIn profile to be added',
      href: linkedinConfigured ? contactDetails.linkedin.trim() : null,
      external: true,
      toastLabel: 'LinkedIn profile',
    },
    {
      key: 'github',
      label: 'GitHub',
      icon: FaGithub,
      configured: githubConfigured,
      value: githubConfigured
        ? displayUrl(contactDetails.github)
        : 'GitHub profile to be added',
      placeholder: 'GitHub profile to be added',
      href: githubConfigured ? contactDetails.github.trim() : null,
      external: true,
      toastLabel: 'GitHub profile',
    },
    {
      key: 'location',
      label: 'Location',
      icon: MapPin,
      configured: true,
      value: portfolio.location,
      static: true,
    },
  ];

  const messageLength = values.message.length;
  const messageHint = {
    text: `${messageLength} / ${CONTACT_LIMITS.message.max}`,
    nearLimit: messageLength > CONTACT_LIMITS.message.max * 0.9,
  };

  return (
    <section id="contact" className="section contact-section" aria-labelledby="contact-title">
      <div className="site-container">
        <div className="contact-grid">
          <Reveal className="contact-info" y={26}>
            <span className="eyebrow">
              <span className="eyebrow__index">06</span>
              <span aria-hidden="true" className="opacity-40">
                /
              </span>
              Contact
            </span>

            <h2 id="contact-title" className="contact-info__title">
              {portfolio.contact.heading}
            </h2>
            <p className="contact-info__desc">{portfolio.contact.description}</p>

            <div className="contact-channels">
              {channels.map((channel) => {
                const Icon = channel.icon;
                const inner = (
                  <>
                    <span className="contact-channel__icon">
                      <Icon size={channel.key === 'email' ? 18 : 17} aria-hidden="true" />
                    </span>
                    <span className="contact-channel__text">
                      <span className="contact-channel__label">{channel.label}</span>
                      <span
                        className={`contact-channel__value ${channel.configured ? '' : 'is-placeholder'}`}
                      >
                        {channel.value}
                      </span>
                    </span>
                    {channel.configured && !channel.static ? (
                      <span className="contact-channel__tag" aria-hidden="true">
                        {channel.key === 'email'
                          ? 'Email'
                          : channel.key === 'phone'
                            ? 'Call'
                            : 'Open'}
                      </span>
                    ) : null}
                    {!channel.static ? (
                      <ArrowUpRight className="contact-channel__arrow" size={17} aria-hidden="true" />
                    ) : (
                      <span className="contact-channel__tag" aria-hidden="true">
                        Based in India
                      </span>
                    )}
                  </>
                );

                const className = `contact-channel contact-channel--${channel.key} ${
                  channel.configured ? '' : 'contact-channel--pending'
                }`;

                if (channel.static) {
                  return (
                    <div key={channel.key} className={className}>
                      {inner}
                    </div>
                  );
                }

                if (channel.href) {
                  return (
                    <a
                      key={channel.key}
                      href={channel.href}
                      className={className}
                      {...(channel.external
                        ? { target: '_blank', rel: 'noopener noreferrer' }
                        : {})}
                    >
                      {inner}
                      {channel.external ? (
                        <span className="sr-only"> (opens in a new tab)</span>
                      ) : null}
                    </a>
                  );
                }

                return (
                  <button
                    key={channel.key}
                    type="button"
                    className={className}
                    onClick={() => notifyNotConfigured(addToast, channel.toastLabel)}
                    title="Add this link in src/data/portfolio.js"
                  >
                    {inner}
                    <span className="sr-only">
                      {' '}— not configured yet. Activate for details.
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="contact-availability glass-panel">
              <span className="status-dot" aria-hidden="true" />
              <div>
                <span className="contact-availability__label">{portfolio.availability}</span>
                <p className="contact-availability__title">{portfolio.careerGoal}</p>
                <p className="contact-availability__note">
                  <Clock size={13} aria-hidden="true" />
                  {portfolio.contact.responseNote}
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1} y={30}>
            <div className="contact-form-card glass-panel">
              <div className="contact-form-card__glow" aria-hidden="true" />

              <AnimatePresence mode="wait" initial={false}>
                {status === 'success' ? (
                  <motion.div
                    key="success"
                    className="contact-success"
                    role="status"
                    aria-live="polite"
                    initial={{ opacity: 0, y: reduceMotion ? 0 : 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: reduceMotion ? 0 : -10 }}
                    transition={{ duration: reduceMotion ? 0.2 : 0.4, ease: EASE_OUT }}
                  >
                    <span className="contact-success__icon" aria-hidden="true">
                      <CircleCheck size={30} strokeWidth={1.9} />
                    </span>
                    <span className="eyebrow">Message received</span>
                    <h3 ref={successHeadingRef} tabIndex={-1}>
                      Thank you for reaching out.
                    </h3>
                    <p>{lastMessage}</p>
                    <p className="contact-success__note">
                      Your message was saved securely. I&apos;ll get back to you as soon as I can.
                    </p>
                    <div className="contact-success__actions">
                      <button
                        type="button"
                        className="btn btn--primary"
                        onClick={() => {
                          setStatus('idle');
                          setLastMessage('');
                        }}
                      >
                        <Send size={16} aria-hidden="true" />
                        Send another message
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="form"
                    initial={{ opacity: 0, y: reduceMotion ? 0 : 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: reduceMotion ? 0 : -10 }}
                    transition={{ duration: reduceMotion ? 0.2 : 0.35, ease: EASE_OUT }}
                  >
                    <div className="contact-form__head">
                      <div>
                        <span className="contact-form__kicker">Direct message</span>
                        <h3 className="contact-form__title">Send a message</h3>
                      </div>
                      <span className="contact-form__secure">
                        <LockKeyhole size={13} aria-hidden="true" />
                        Validated &amp; sanitized
                      </span>
                    </div>

                    {status === 'error' && serverError ? (
                      <div className="form-banner form-banner--error" role="alert">
                        <TriangleAlert size={18} aria-hidden="true" />
                        <div>
                          <strong>Message not sent</strong>
                          <p>{serverError}</p>
                        </div>
                      </div>
                    ) : null}

                    <form ref={formRef} className="contact-form" onSubmit={handleSubmit} noValidate>
                      <div className="form-row">
                        <Field
                          name="name"
                          label="Name"
                          icon={UserRound}
                          placeholder="Your full name"
                          autoComplete="name"
                          maxLength={CONTACT_LIMITS.name.max}
                          value={values.name}
                          error={errors.name}
                          onChange={handleChange('name')}
                          onBlur={handleBlur('name')}
                        />
                        <Field
                          name="email"
                          label="Email"
                          type="email"
                          icon={Mail}
                          placeholder="you@example.com"
                          autoComplete="email"
                          maxLength={CONTACT_LIMITS.emailMax}
                          value={values.email}
                          error={errors.email}
                          onChange={handleChange('email')}
                          onBlur={handleBlur('email')}
                        />
                      </div>

                      <Field
                        name="subject"
                        label="Subject"
                        icon={Tag}
                        placeholder="Internship opportunity, collaboration, or just saying hello"
                        autoComplete="off"
                        maxLength={CONTACT_LIMITS.subject.max}
                        value={values.subject}
                        error={errors.subject}
                        onChange={handleChange('subject')}
                        onBlur={handleBlur('subject')}
                      />

                      <Field
                        as="textarea"
                        name="message"
                        label="Message"
                        placeholder="Tell me a little about your idea, role, or question..."
                        maxLength={CONTACT_LIMITS.message.max}
                        value={values.message}
                        error={errors.message}
                        hint={messageHint}
                        onChange={handleChange('message')}
                        onBlur={handleBlur('message')}
                      />

                      <div className="contact-form__submit-row">
                        <p className="contact-form__privacy">
                          <LockKeyhole size={13} aria-hidden="true" />
                          Your details are only used to reply to this message.
                        </p>
                        <button
                          type="submit"
                          className="btn btn--primary contact-submit"
                          disabled={status === 'submitting'}
                          aria-busy={status === 'submitting'}
                        >
                          {status === 'submitting' ? (
                            <>
                              <LoaderCircle
                                className="contact-submit__spinner"
                                size={17}
                                aria-hidden="true"
                              />
                              Sending&hellip;
                            </>
                          ) : (
                            <>
                              Send Message
                              <Send size={16} aria-hidden="true" />
                            </>
                          )}
                        </button>
                      </div>
                    </form>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

