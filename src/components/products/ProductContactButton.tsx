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
    <div className="relative flex-1">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="w-full whitespace-nowrap rounded-[7px] border border-[#062a43] px-1 py-2 text-center text-[9px] font-bold text-[#062a43]"
        title="Contact options"
      >
        Contact ▾
      </button>
      {open && (
        <div className="absolute left-0 right-0 top-full z-20 mt-1 overflow-hidden rounded-[7px] border border-slate-200 bg-white shadow-lg">
          <a
            href={mailto}
            className="block px-3 py-2 text-[10px] font-semibold text-[#09233b] hover:bg-slate-50"
            onClick={() => setOpen(false)}
          >
            Email App
          </a>
          <a
            href={gmail}
            target="_blank"
            rel="noreferrer"
            className="block px-3 py-2 text-[10px] font-semibold text-[#09233b] hover:bg-slate-50"
            onClick={() => setOpen(false)}
          >
            Gmail (Web)
          </a>
        </div>
      )}
    </div>
  );
}
