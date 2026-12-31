import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, CheckCircle2, Copy, MessageCircle, Phone, Send } from 'lucide-react';
import { InvitationContent, Language, WEDDING_CONFIG } from '../data/content';
import { MASTER_ASSETS } from '../data/masterAssets';
import styles from './RsvpSection.module.css';

interface RsvpSectionProps {
  lang: Language;
  content: InvitationContent['rsvp'];
  datesLabel?: string;
}

type AttendanceChoice = 'Attending' | 'Not Attending';
type SubmissionStatus = 'idle' | 'submitting' | 'sent';

/**
 * Responsive 2-Column Desktop / Single-Column Mobile RSVP Stationery Card.
 * Validates all required fields and sends the guest's RSVP directly via
 * WhatsApp to +91 91304 26472 (with optional webhook sync if configured).
 */
export const RsvpSection: React.FC<RsvpSectionProps> = ({
  lang,
  content,
  datesLabel,
}) => {
  const [guestName, setGuestName] = useState('');
  const [guestCount, setGuestCount] = useState('1');
  const [attendance, setAttendance] = useState<AttendanceChoice>('Attending');
  const [confirmed, setConfirmed] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<{
    name?: string;
    count?: string;
    confirm?: string;
  }>({});
  const [status, setStatus] = useState<SubmissionStatus>('idle');
  const [copied, setCopied] = useState(false);

  const validateForm = () => {
    const next: { name?: string; count?: string; confirm?: string } = {};
    if (!guestName.trim()) {
      next.name = content.errors.nameRequired;
    }
    const parsed = Number(guestCount);
    if (
      attendance === 'Attending' &&
      (!Number.isInteger(parsed) || parsed < 1 || parsed > 50)
    ) {
      next.count = content.errors.countInvalid;
    }
    if (!confirmed) {
      next.confirm = content.errors.confirmRequired;
    }
    setFieldErrors(next);
    return Object.keys(next).length === 0;
  };

  const rsvpDates =
    datesLabel || (lang === 'mr' ? '२०–२१ फेब्रुवारी २०२७' : '20–21 February 2027');

  const summaryText =
    lang === 'mr'
      ? `RSVP — नितीराज & पूजा शुभविवाह (${rsvpDates})\nपाहुण्याचे नाव: ${guestName.trim()}\nउपस्थिती: ${
          attendance === 'Attending'
            ? content.attendingOption
            : content.notAttendingOption
        }\nपाहुण्यांची संख्या: ${attendance === 'Attending' ? guestCount : 0}\nपुष्टी: ${
          content.confirmCheckbox
        }`
      : `RSVP — Nitiraj & Pooja Wedding (${rsvpDates})\nGuest Name: ${guestName.trim()}\nStatus: ${attendance}\nNumber of Guests: ${
          attendance === 'Attending' ? guestCount : 0
        }\nConfirmed: ${content.confirmCheckbox}`;

  const whatsappUrl = `https://wa.me/${WEDDING_CONFIG.rsvpWhatsappNumber}?text=${encodeURIComponent(
    summaryText
  )}`;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    const payload = {
      guestName: guestName.trim(),
      guestCount: attendance === 'Attending' ? Number(guestCount) : 0,
      attendanceStatus: attendance,
      confirmed: true,
      language: lang,
      submittedAt: new Date().toISOString(),
    };

    // Open WhatsApp RSVP composer immediately on user gesture
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');

    if (WEDDING_CONFIG.rsvpEndpoint) {
      setStatus('submitting');
      try {
        await fetch(WEDDING_CONFIG.rsvpEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify(payload),
        });
      } catch {
        // WhatsApp delivery remains active even if optional webhook fails
      }
    }

    setStatus('sent');
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const whatsappBtnLabel =
    lang === 'mr'
      ? `WhatsApp वर पाठवा (${WEDDING_CONFIG.rsvpWhatsappDisplay})`
      : `Send on WhatsApp (${WEDDING_CONFIG.rsvpWhatsappDisplay})`;

  const sentTitle =
    lang === 'mr'
      ? 'आपला RSVP संदेश तयार आहे!'
      : 'Your RSVP Message Is Ready!';

  const sentSubtitle =
    lang === 'mr'
      ? `WhatsApp (${WEDDING_CONFIG.rsvpWhatsappDisplay}) उघडले नसेल, तर खालील बटणावर क्लिक करून थेट संदेश पाठवा.`
      : `If WhatsApp did not open automatically, click below to send your RSVP directly to ${WEDDING_CONFIG.rsvpWhatsappDisplay}.`;

  return (
    <section id="wedding-rsvp" className={styles.section} aria-label={content.heading}>
      <div className={`container ${styles.inner}`}>
        <motion.div
          className={styles.rsvpCard}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Left Column (Desktop) / Top Header (Mobile) */}
          <div className={styles.introCol}>
            <p className={`editorial-eyebrow ${styles.eyebrow}`}>{content.eyebrow}</p>
            <h2 className={`editorial-heading ${styles.heading}`}>{content.heading}</h2>

            <img
              src={MASTER_ASSETS.lotusDivider}
              alt=""
              aria-hidden="true"
              className={styles.lotusDivider}
            />

            <p className={styles.deadlineNote}>{content.deadlineNotice}</p>

            <a
              href={`tel:+${WEDDING_CONFIG.rsvpWhatsappNumber}`}
              className={styles.contactPill}
            >
              <Phone size={15} strokeWidth={2} aria-hidden="true" />
              <span>
                {lang === 'mr' ? 'RSVP संपर्क: ' : 'RSVP Contact: '}
                {WEDDING_CONFIG.rsvpWhatsappDisplay}
              </span>
            </a>
          </div>

          {/* Right Column (Desktop) / Bottom Form (Mobile) */}
          <div className={styles.formCol}>
            {status === 'sent' ? (
              <div className={`${styles.feedback} ${styles.savedBox}`} role="status">
                <CheckCircle2 size={30} strokeWidth={1.7} aria-hidden="true" />
                <h3>{sentTitle}</h3>
                <p>{sentSubtitle}</p>
                <div className={styles.summaryBox}>
                  <pre>{summaryText}</pre>
                </div>
                <div className={styles.feedbackActions}>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-celestial"
                  >
                    <MessageCircle size={17} strokeWidth={2} aria-hidden="true" />
                    <span>{whatsappBtnLabel}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="btn-celestial-outline"
                  >
                    {copied ? <Check size={16} /> : <Copy size={16} />}
                    <span>
                      {copied
                        ? content.feedback.copiedSummary
                        : content.feedback.copySummary}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setStatus('idle')}
                    className="btn-celestial-outline"
                  >
                    {content.feedback.editResponse}
                  </button>
                </div>
              </div>
            ) : (
              <form className={styles.form} onSubmit={handleSubmit} noValidate>
                {/* 1. Guest Name */}
                <div className={styles.fieldGroup}>
                  <label htmlFor="rsvp-guest-name" className={styles.label}>
                    {content.guestNameLabel} <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="rsvp-guest-name"
                    type="text"
                    autoComplete="name"
                    value={guestName}
                    onChange={(e) => {
                      setGuestName(e.target.value);
                      if (fieldErrors.name) {
                        setFieldErrors((prev) => ({ ...prev, name: undefined }));
                      }
                    }}
                    placeholder={content.guestNamePlaceholder}
                    className={`${styles.lineInput} ${
                      fieldErrors.name ? styles.inputInvalid : ''
                    }`}
                    required
                  />
                  {fieldErrors.name && (
                    <span className={styles.errorText}>{fieldErrors.name}</span>
                  )}
                </div>

                {/* 2. Attendance Selection */}
                <fieldset className={styles.fieldset}>
                  <legend className={styles.label}>
                    {content.attendanceLabel} <span aria-hidden="true">*</span>
                  </legend>
                  <div className={styles.choiceRow}>
                    <button
                      type="button"
                      onClick={() => {
                        setAttendance('Attending');
                        if (guestCount === '0') setGuestCount('1');
                      }}
                      className={`${styles.choicePill} ${
                        attendance === 'Attending' ? styles.choiceSelected : ''
                      }`}
                      aria-pressed={attendance === 'Attending'}
                    >
                      {content.attendingOption}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setAttendance('Not Attending');
                        setFieldErrors((prev) => ({ ...prev, count: undefined }));
                      }}
                      className={`${styles.choicePill} ${
                        attendance === 'Not Attending' ? styles.choiceSelected : ''
                      }`}
                      aria-pressed={attendance === 'Not Attending'}
                    >
                      {content.notAttendingOption}
                    </button>
                  </div>
                </fieldset>

                {/* 3. Guest Count */}
                <div className={styles.fieldGroup}>
                  <label htmlFor="rsvp-guest-count" className={styles.label}>
                    {content.guestCountLabel}
                  </label>
                  <input
                    id="rsvp-guest-count"
                    type="number"
                    inputMode="numeric"
                    min={1}
                    max={50}
                    step={1}
                    disabled={attendance === 'Not Attending'}
                    value={attendance === 'Not Attending' ? '0' : guestCount}
                    onChange={(e) => {
                      setGuestCount(e.target.value);
                      if (fieldErrors.count) {
                        setFieldErrors((prev) => ({ ...prev, count: undefined }));
                      }
                    }}
                    className={`${styles.lineInput} ${
                      fieldErrors.count ? styles.inputInvalid : ''
                    }`}
                  />
                  {fieldErrors.count && (
                    <span className={styles.errorText}>{fieldErrors.count}</span>
                  )}
                </div>

                {/* 4. Confirmation Checkbox */}
                <div className={styles.confirmGroup}>
                  <label className={styles.checkboxLabel}>
                    <input
                      type="checkbox"
                      checked={confirmed}
                      onChange={(e) => {
                        setConfirmed(e.target.checked);
                        if (fieldErrors.confirm) {
                          setFieldErrors((prev) => ({ ...prev, confirm: undefined }));
                        }
                      }}
                      className={styles.checkbox}
                      required
                    />
                    <span>{content.confirmCheckbox}</span>
                  </label>
                  {fieldErrors.confirm && (
                    <span className={styles.errorText}>{fieldErrors.confirm}</span>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className={`btn-celestial ${styles.submitBtn}`}
                >
                  <Send size={16} strokeWidth={1.9} aria-hidden="true" />
                  <span>
                    {status === 'submitting'
                      ? content.submittingButton
                      : content.submitButton}
                  </span>
                </button>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
