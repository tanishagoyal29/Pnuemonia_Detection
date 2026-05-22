import React from 'react';

export default function Footer({ openModal }) {
  return (
    <footer className="bg-surface-container-low border-t border-outline-variant mt-auto print:hidden">
      <div className="w-full py-12 px-margin-mobile md:px-margin-desktop max-w-max-width mx-auto flex flex-col md:flex-row justify-between items-start gap-gutter">
        <div className="mb-6 md:mb-0">
          <span className="font-headline-sm text-headline-sm font-bold text-primary block mb-2">PneumoVision AI</span>
          <p className="font-body-sm text-body-sm text-on-surface-variant">© 2026 PneumoVision AI. All rights reserved. FDA Cleared.</p>
        </div>
        <div className="flex flex-col gap-2">
          <h4 className="font-label-sm text-label-sm text-on-surface font-semibold mb-2 uppercase">Compliance</h4>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <button 
              onClick={() => openModal('fda')}
              className="font-label-sm text-label-sm text-on-surface-variant hover:text-primary transition-colors duration-200 cursor-pointer focus:outline-none"
            >
              FDA Compliance
            </button>
            <button 
              onClick={() => openModal('hipaa')}
              className="font-label-sm text-label-sm text-on-surface-variant hover:text-primary transition-colors duration-200 cursor-pointer focus:outline-none"
            >
              HIPAA Privacy Policy
            </button>
            <button 
              onClick={() => openModal('safety')}
              className="font-label-sm text-label-sm text-on-surface-variant hover:text-primary transition-colors duration-200 cursor-pointer focus:outline-none"
            >
              Clinical Safety
            </button>
            <button 
              onClick={() => openModal('terms')}
              className="font-label-sm text-label-sm text-on-surface-variant hover:text-primary transition-colors duration-200 cursor-pointer focus:outline-none"
            >
              Terms of Service
            </button>
          </div>
        </div>
      </div>
      <div className="w-full px-margin-mobile md:px-margin-desktop max-w-max-width mx-auto pb-6">
        <p className="font-label-sm text-label-sm text-on-surface-variant border-t border-outline-variant pt-4 mt-2 opacity-80 leading-relaxed">
          <strong>FDA Disclaimer:</strong> PneumoVision AI is intended for use by qualified healthcare professionals as a decision-support tool. It is not intended to be used as a primary diagnostic device. All findings must be verified by a certified radiologist or treating physician. Protected Health Information (PHI) displayed is simulated for demonstration purposes.
        </p>
      </div>
    </footer>
  );
}
