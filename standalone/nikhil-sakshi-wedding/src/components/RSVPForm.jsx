import { memo, useState } from 'react';
import { ExternalLink, Info, Send } from 'lucide-react';
import { buildWhatsappRsvpUrl } from '../services/rsvpService';
import ArchDivider from './motion/ArchDivider';
import HeritageReveal from './motion/HeritageReveal';

function RSVPForm({ language, t }) {
  const [formValues, setFormValues] = useState({
    guestName: '',
    attendance: '',
    guestCount: '1',
  });
  const [errors, setErrors] = useState({});
  const [whatsappUrl, setWhatsappUrl] = useState('');

  const validate = () => {
    const nextErrors = {};

    if (!formValues.guestName.trim()) {
      nextErrors.guestName = 'nameRequired';
    }

    if (!formValues.attendance) {
      nextErrors.attendance = 'attendanceRequired';
    }

    if (formValues.attendance === 'attending') {
      const rawCount = String(formValues.guestCount).trim();
      const parsedCount = Number(rawCount);
      if (!rawCount || !/^\d+$/.test(rawCount) || parsedCount < 1) {
        nextErrors.guestCount = 'guestsInvalid';
      }
    }

    return nextErrors;
  };

  const handleChange = (field, value) => {
    setFormValues((prev) => {
      if (field === 'attendance') {
        return {
          ...prev,
          attendance: value,
          guestCount: value === 'not_attending' ? '0' : prev.guestCount === '0' ? '1' : prev.guestCount,
        };
      }
      return { ...prev, [field]: value };
    });

    if (errors[field] || (field === 'attendance' && errors.guestCount)) {
      setErrors((prev) => {
        const updated = { ...prev };
        delete updated[field];
        if (field === 'attendance') {
          delete updated.guestCount;
        }
        return updated;
      });
    }

    if (whatsappUrl) {
      setWhatsappUrl('');
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const payload = {
      guestName: formValues.guestName.trim(),
      attendance: formValues.attendance,
      guestCount: formValues.attendance === 'attending' ? Number(formValues.guestCount) : 0,
    };

    const url = buildWhatsappRsvpUrl(payload, language);
    setWhatsappUrl(url);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section className="section rsvp" id="rsvp">
      <div className="container">
        <HeritageReveal className="section-header">
          <span className="section-eyebrow">{t.rsvp.eyebrow}</span>
          <h2 className="section-title">{t.rsvp.heading}</h2>
          <p className="section-subtitle">{t.rsvp.subheading}</p>
          <ArchDivider variant="gold" />
        </HeritageReveal>

        <HeritageReveal delay={0.1} className="rsvp__card">
          <span className="corner corner--tl" aria-hidden="true" />
          <span className="corner corner--tr" aria-hidden="true" />
          <span className="corner corner--bl" aria-hidden="true" />
          <span className="corner corner--br" aria-hidden="true" />

          <p className="rsvp__deadline">{t.rsvp.deadline}</p>

          <form className="rsvp__form" onSubmit={handleSubmit} noValidate>
            <div
              className={`rsvp__row ${
                formValues.attendance === 'attending' ? 'rsvp__row--split' : ''
              }`}
            >
              <div className="form-field">
                <label htmlFor="rsvp-name">{t.rsvp.guestNameLabel} *</label>
                <input
                  id="rsvp-name"
                  type="text"
                  className="form-input"
                  placeholder={t.rsvp.guestNamePlaceholder}
                  value={formValues.guestName}
                  onChange={(e) => handleChange('guestName', e.target.value)}
                  required
                />
                {errors.guestName && (
                  <span className="form-error">{t.rsvp.errors[errors.guestName]}</span>
                )}
              </div>

              {formValues.attendance === 'attending' && (
                <div className="form-field">
                  <label htmlFor="rsvp-count">{t.rsvp.guestsCountLabel} *</label>
                  <input
                    id="rsvp-count"
                    type="number"
                    min="1"
                    step="1"
                    inputMode="numeric"
                    className="form-input"
                    value={formValues.guestCount}
                    onChange={(e) => handleChange('guestCount', e.target.value)}
                    required
                  />
                  {errors.guestCount && (
                    <span className="form-error">{t.rsvp.errors[errors.guestCount]}</span>
                  )}
                </div>
              )}
            </div>

            <div className="form-field">
              <label>{t.rsvp.attendanceLabel} *</label>
              <div className="radio-group" role="radiogroup" aria-label={t.rsvp.attendanceLabel}>
                <label
                  className={`radio-card ${formValues.attendance === 'attending' ? 'is-selected' : ''}`}
                >
                  <input
                    type="radio"
                    name="attendance"
                    value="attending"
                    checked={formValues.attendance === 'attending'}
                    onChange={(e) => handleChange('attendance', e.target.value)}
                  />
                  <span>{t.rsvp.attending}</span>
                </label>

                <label
                  className={`radio-card ${formValues.attendance === 'not_attending' ? 'is-selected' : ''}`}
                >
                  <input
                    type="radio"
                    name="attendance"
                    value="not_attending"
                    checked={formValues.attendance === 'not_attending'}
                    onChange={(e) => handleChange('attendance', e.target.value)}
                  />
                  <span>{t.rsvp.notAttending}</span>
                </label>
              </div>
              {errors.attendance && (
                <span className="form-error">{t.rsvp.errors[errors.attendance]}</span>
              )}
            </div>

            <div className="rsvp__action-row">
              <button type="submit" className="btn btn--royal rsvp__submit">
                <Send size={15} aria-hidden="true" />
                <span>{t.rsvp.submitButton}</span>
              </button>

              <div className="rsvp__info-note" role="status">
                <Info size={14} style={{ flexShrink: 0, marginTop: '2px', color: '#8a6508' }} />
                <div>
                  <p>{t.rsvp.whatsappNotice}</p>
                  {whatsappUrl && (
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rsvp__fallback-link"
                    >
                      <span>{t.rsvp.whatsappFallbackLink}</span>
                      <ExternalLink size={12} aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </form>
        </HeritageReveal>
      </div>
    </section>
  );
}

export default memo(RSVPForm);
