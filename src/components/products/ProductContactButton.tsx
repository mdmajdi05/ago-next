'use client';

import { useState } from 'react';

type Props = {
  partNumber: string;
  title: string;
};

export function ProductContactButton({ partNumber, title }: Props) {
  const [open, setOpen] = useState(false);
  const subject = `Enquiry about ${partNumber} - ${title}`;
  const body = `Hello,\n\nI am interested in the following product:\n\nPart Number: ${partNumber}\nProduct: ${title}\n\nPlease share availability, lead time, and pricing.\n\nThanks.`;
  const mailto = `mailto:sales@agoaviation.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  const gmail = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent('sales@agoaviation.com')}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="w-full whitespace-nowrap rounded-[7px] border border-[#062a43] px-1 py-2 text-center text-[9px] font-bold text-[#062a43] hover:bg-[#f0f5fa] transition"
        title="Contact options"
      >
        Contact
      </button>
      {open && (
        <div
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm"
          onClick={() => setOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="contact-modal-title"
        >
          <div
            className="relative w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-2xl ring-1 ring-slate-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-gradient-to-r from-[#062a43] to-[#0b4a73] px-6 py-5 text-white">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-cyan-100/80">Product enquiry</p>
                  <h3 id="contact-modal-title" className="mt-1 text-xl font-bold leading-tight">Contact AGO Aviation</h3>
                </div>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="rounded-full border border-white/20 bg-white/10 px-2.5 py-1 text-sm leading-none text-white transition hover:bg-white/20"
                  aria-label="Close"
                >
                  ×
                </button>
              </div>
              <p className="mt-3 text-sm text-slate-100/90">
                {partNumber} — {title}
              </p>
            </div>

            <div className="px-6 py-5">
              <p className="text-sm text-slate-600">Choose how you want to send your enquiry:</p>
              <div className="mt-4 grid gap-3">
                <a
                  href={mailto}
                  className="group flex items-center justify-between rounded-xl border border-slate-200 px-4 py-3.5 transition hover:border-[#062a43] hover:bg-[#f4f8fb]"
                  onClick={() => setOpen(false)}
                >
                  <span>
                    <span className="block text-sm font-semibold text-[#09233b]">Email App</span>
                    <span className="mt-0.5 block text-xs text-slate-500">Open in Outlook, Apple Mail, or your default app</span>
                  </span>
                  <span className="text-[#062a43] transition group-hover:translate-x-0.5">→</span>
                </a>
                <a
                  href={gmail}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between rounded-xl border border-slate-200 px-4 py-3.5 transition hover:border-[#c5221f] hover:bg-[#fff8f8]"
                  onClick={() => setOpen(false)}
                >
                  <span>
                    <span className="block text-sm font-semibold text-[#09233b]">Gmail (Web)</span>
                    <span className="mt-0.5 block text-xs text-slate-500">Open compose in Gmail in a new tab</span>
                  </span>
                  <span className="text-[#c5221f] transition group-hover:translate-x-0.5">→</span>
                </a>
              </div>
              <div className="mt-5 rounded-xl bg-slate-50 px-4 py-3 text-xs leading-relaxed text-slate-600">
                Tip: your product details are pre-filled so you can send the enquiry in one click.
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
