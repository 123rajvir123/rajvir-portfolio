import { useCallback, useMemo, useState } from 'react';
import {
  Award,
  BadgeCheck,
  Building2,
  CalendarDays,
  Expand,
  ExternalLink,
  FileText,
  X,
} from 'lucide-react';
import Modal from './Modal.jsx';
import { certificates as defaultCertificates } from '../data/certificates.js';
import { portfolio } from '../data/portfolio.js';
import { useToast } from '../context/ToastContext.jsx';
import { hasAssetUrl, hasUrl, isPdfUrl, notifyNotConfigured } from '../utils/links.js';

/**
 * Reusable certificate card.
 * - `image` (or an image `file`) shows a thumbnail that enlarges in a dialog.
 * - A PDF `file` opens in a new tab through "View Certificate".
 * - An image-only certificate opens the enlarged preview when viewing.
 * - Missing files show an honest pending button instead of a fake link.
 */
export function CertificateCard({ certificate, onPreview }) {
  const { addToast } = useToast();
  const [imageFailed, setImageFailed] = useState(false);

  const title = certificate.title?.trim() || 'Untitled certificate';
  const organization = certificate.organization?.trim() || '';
  const issueDate = certificate.issueDate?.trim() || '';

  const imageUrl = hasAssetUrl(certificate.image) ? certificate.image.trim() : '';
  const fileUrl = hasAssetUrl(certificate.file) ? certificate.file.trim() : '';
  const fileIsPdf = isPdfUrl(fileUrl);
  const imageFileUrl = fileUrl && !fileIsPdf ? fileUrl : '';
  const thumbnailSrc = imageUrl || imageFileUrl;
  const fullImageSrc = imageFileUrl || imageUrl;
  const credentialUrl = hasUrl(certificate.credentialUrl) ? certificate.credentialUrl.trim() : '';

  const showThumbnail = Boolean(thumbnailSrc) && !imageFailed;

  const openPreview = () => {
    if (!fullImageSrc) return;
    onPreview?.({
      src: fullImageSrc,
      title,
      organization,
      issueDate,
    });
  };

  return (
    <article className="certificate-card">
      {showThumbnail ? (
        <button
          type="button"
          className="certificate-card__preview"
          onClick={openPreview}
          aria-label={`Enlarge certificate preview for ${title}`}
        >
          <img
            src={thumbnailSrc}
            alt={`${title} certificate preview`}
            loading="lazy"
            decoding="async"
            onError={() => setImageFailed(true)}
          />
          <span className="certificate-card__preview-hint" aria-hidden="true">
            <Expand size={14} />
            Preview
          </span>
        </button>
      ) : (
        <div
          className="certificate-card__preview certificate-card__preview--placeholder"
          aria-hidden="true"
        >
          <FileText size={26} />
          <span>{fileIsPdf ? 'PDF certificate' : 'Preview not added'}</span>
        </div>
      )}

      <div className="certificate-card__body">
        <h4 className="certificate-card__title">{title}</h4>

        <div className="certificate-card__meta">
          {organization ? (
            <span>
              <Building2 size={13} aria-hidden="true" />
              {organization}
            </span>
          ) : null}
          {issueDate ? (
            <span>
              <CalendarDays size={13} aria-hidden="true" />
              {issueDate}
            </span>
          ) : null}
        </div>

        <div className="certificate-card__actions">
          {fileIsPdf ? (
            <a
              href={fileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--primary btn--sm certificate-card__view"
              aria-label={`View certificate for ${title} (PDF, opens in a new tab)`}
            >
              <FileText size={15} aria-hidden="true" />
              View Certificate
              <ExternalLink size={13} aria-hidden="true" />
            </a>
          ) : fullImageSrc ? (
            <button
              type="button"
              className="btn btn--primary btn--sm certificate-card__view"
              onClick={openPreview}
            >
              <Expand size={15} aria-hidden="true" />
              View Certificate
            </button>
          ) : (
            <button
              type="button"
              className="btn btn--secondary btn--pending btn--sm certificate-card__view"
              onClick={() =>
                notifyNotConfigured(
                  addToast,
                  `Certificate file for ${title}`,
                  'src/data/certificates.js',
                )
              }
              title="Add a certificate image or PDF in src/data/certificates.js"
            >
              <FileText size={15} aria-hidden="true" />
              View Certificate
              <span className="btn__pending-tag">File pending</span>
            </button>
          )}

          {credentialUrl ? (
            <a
              href={credentialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="certificate-card__verify"
              aria-label={`Verify credential for ${title} (opens in a new tab)`}
            >
              <BadgeCheck size={14} aria-hidden="true" />
              Verify credential
              <ExternalLink size={12} aria-hidden="true" />
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}

/**
 * Reusable Certifications category: renders verified certificate cards from
 * `src/data/certificates.js`, or an honest empty state while none exist.
 */
export default function Certifications({ items = defaultCertificates, className = '' }) {
  const [preview, setPreview] = useState(null);
  const closePreview = useCallback(() => setPreview(null), []);
  const certificates = useMemo(() => (Array.isArray(items) ? items : []), [items]);
  const copy = portfolio.achievements.certifications;

  const countLabel =
    certificates.length === 0
      ? 'Awaiting verified entries'
      : `${certificates.length} verified ${certificates.length === 1 ? 'certificate' : 'certificates'}`;

  return (
    <div className={`certifications-panel glass-panel ${className}`}>
      <span className="certifications-panel__beam" aria-hidden="true" />

      <div className="certifications-head">
        <div className="certifications-head__main">
          <span className="certifications-head__icon" aria-hidden="true">
            <Award size={21} strokeWidth={1.9} />
          </span>
          <div>
            <span className="eyebrow certifications-head__eyebrow">03 / 03 · Certifications</span>
            <h3 id="certifications-title">{copy.title}</h3>
            <p>{copy.description}</p>
          </div>
        </div>

        <span className="certifications-count">
          <BadgeCheck size={14} aria-hidden="true" />
          {countLabel}
        </span>
      </div>

      {certificates.length > 0 ? (
        <div className="certificates-grid">
          {certificates.map((certificate, index) => (
            <CertificateCard
              key={certificate.id || `${certificate.title || 'certificate'}-${index}`}
              certificate={certificate}
              onPreview={setPreview}
            />
          ))}
        </div>
      ) : (
        <div className="certificates-empty">
          <span className="certificates-empty__icon" aria-hidden="true">
            <Award size={24} strokeWidth={1.8} />
          </span>
          <div>
            <h4>No certifications added yet</h4>
            <p>
              Verified certificates with their issuing organization, date, and preview will appear
              here once they are available.
            </p>
          </div>
        </div>
      )}

      <Modal
        open={Boolean(preview)}
        onClose={closePreview}
        titleId="certificate-preview-title"
        className="certificate-modal"
      >
        {preview ? (
          <>
            <div className="certificate-modal__head">
              <div>
                <span className="eyebrow">Certificate preview</span>
                <h2 id="certificate-preview-title">{preview.title}</h2>
                <p>
                  {[preview.organization, preview.issueDate].filter(Boolean).join(' · ')}
                </p>
              </div>
              <button
                type="button"
                className="modal-close"
                onClick={closePreview}
                aria-label="Close certificate preview"
                data-autofocus
              >
                <X size={19} aria-hidden="true" />
              </button>
            </div>
            <div className="certificate-modal__frame">
              <img
                src={preview.src}
                alt={`${preview.title} certificate${preview.organization ? ` from ${preview.organization}` : ''}`}
              />
            </div>
          </>
        ) : null}
      </Modal>
    </div>
  );
}
