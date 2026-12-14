"use client";

import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { WhatsappIcon } from "@/components/ui/icons";

export function WhatsappButton({ className = "" }: { className?: string }) {
  const [isOpen, setIsOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const phone = "+63 960 580 5215";
  const rawPhone = "639605805215";

  const handleCopy = () => {
    navigator.clipboard.writeText(phone);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const modalContent = isOpen && mounted ? (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-space-indigo-100/80 backdrop-blur-md p-4">
      <div className="relative w-full max-w-md rounded-2xl border border-space-indigo-300 bg-space-indigo-200 p-6 shadow-2xl flex flex-col gap-4 text-parchment">
        <div className="flex items-center justify-between border-b border-space-indigo-300 pb-3">
          <div className="flex items-center gap-2.5">
            <div className="rounded-lg bg-space-indigo-300 p-2 text-almond-silk">
              <WhatsappIcon className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-semibold">WhatsApp Contact</h3>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="cursor-pointer rounded-lg p-1.5 text-lilac-ash-800 transition-all duration-200 ease-out hover:scale-110 hover:bg-space-indigo-300 hover:text-parchment active:scale-95"
            aria-label="Close modal"
          >
            ✕
          </button>
        </div>

        <p className="text-sm text-lilac-ash-900 leading-relaxed">
          Connect with me on WhatsApp using the number below or open a direct chat:
        </p>

        <div className="flex items-center justify-between rounded-xl border border-space-indigo-300 bg-space-indigo-100 p-4 font-mono text-lg text-almond-silk">
          <span>{phone}</span>
          <button
            onClick={handleCopy}
            className="cursor-pointer rounded-lg bg-space-indigo-300 px-3 py-1.5 text-xs font-sans font-semibold text-parchment transition-all duration-200 ease-out hover:-translate-y-0.5 hover:bg-dusty-grape hover:shadow-md hover:shadow-black/30 active:translate-y-0 active:scale-95"
          >
            {copied ? "Copied!" : "Copy"}
          </button>
        </div>

        <div className="flex gap-3 pt-2">
          <a
            href={`https://wa.me/${rawPhone}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 rounded-xl bg-almond-silk px-4 py-2.5 text-center text-sm font-semibold text-space-indigo-100 shadow-sm transition-all duration-200 ease-out hover:-translate-y-0.5 hover:bg-parchment hover:shadow-lg hover:shadow-black/30 active:translate-y-0 active:scale-[0.98]"
          >
            Open WhatsApp
          </a>
          <button
            onClick={() => setIsOpen(false)}
            className="cursor-pointer rounded-xl border border-space-indigo-400 bg-space-indigo-300 px-4 py-2.5 text-sm font-semibold text-parchment transition-all duration-200 ease-out hover:-translate-y-0.5 hover:bg-space-indigo-400 hover:shadow-lg hover:shadow-black/30 active:translate-y-0 active:scale-[0.98]"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  ) : null;

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className={`cursor-pointer ${className}`}
        type="button"
      >
        <WhatsappIcon className="w-4 h-4" />
        <span>WhatsApp</span>
      </button>

      {mounted && modalContent ? createPortal(modalContent, document.body) : null}
    </>
  );
}
