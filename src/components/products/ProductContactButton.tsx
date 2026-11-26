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
        className="w-full whitespace-nowrap rounded-[7px] border border-[#062a43] px-1 py-2 text-center text-[9px] font-bold text-[#062a43]"
        title="Contact options"
      >
        Contact
      </button>
      {open && (
        <div
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/40 p-4"
          onClick={() => setOpen(false)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="w-full max-w-sm rounded-lg bg-white p-5 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-base font-bold text-[#09233b]">Contact us about this product</h3>
            <p className="mt-1 text-xs text-slate-600">Choose how you want to open your email:</p>
            <div className="mt-4 flex flex-col gap-2">
              <a
                href={mailto}
                className="flex items-center justify-center rounded-lg bg-[#062a43] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#0b3a5b]"
                onClick={() => setOpen(false)}
              >
                Email App (default)
              </a>
              <a
                href={gmail}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center rounded-lg border border-[#062a43] px-4 py-2.5 text-sm font-semibold text-[#062a43] hover:bg-[#f0f5fa]"
                onClick={() => setOpen(false)}
              >
                Gmail (Web)
              </a>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="mt-4 w-full text-center text-xs font-medium text-slate-500 hover:text-slate-700"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </>
  );
}
