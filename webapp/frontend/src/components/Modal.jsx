import React, { useState } from 'react';

export default function Modal({ type, onClose, onLoginSuccess }) {
  const [username, setUsername] = useState('dr.vasug@pneumovision.ai');
  const [password, setPassword] = useState('••••••••');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [loginError, setLoginError] = useState('');

  if (!type) return null;

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    setLoginError('');
    setIsSubmitting(true);

    // Simulate standard authentication delay
    setTimeout(() => {
      if (username.trim() && password.trim()) {
        setIsSubmitting(false);
        onLoginSuccess({
          name: 'Dr. Vasug',
          role: 'Lead Radiologist',
          email: username,
          avatar: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=100&h=100'
        });
        onClose();
      } else {
        setIsSubmitting(false);
        setLoginError('Please enter a valid username and password.');
      }
    }, 1500);
  };

  const renderContent = () => {
    switch (type) {
      case 'login':
        return (
          <div className="space-y-6">
            <div className="text-center">
              <span className="material-symbols-outlined text-[48px] text-primary mb-2">lock_open</span>
              <h2 className="font-headline-sm text-headline-sm text-on-surface">Clinical Portal Sign In</h2>
              <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                Access protected clinical diagnosis tools and reports.
              </p>
            </div>
            
            {loginError && (
              <div className="p-3 bg-error-container/20 border border-error text-error rounded text-xs font-semibold flex items-center gap-2">
                <span className="material-symbols-outlined text-[16px]">error</span>
                {loginError}
              </div>
            )}

            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <div>
                <label className="block font-label-sm text-label-sm text-on-surface-variant mb-1.5" htmlFor="username">
                  Clinician Email / ID
                </label>
                <input
                  id="username"
                  type="email"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full bg-surface-container-low border border-outline-variant rounded p-3 text-on-surface text-body-sm focus:border-primary focus:outline-none transition-all font-mono"
                  placeholder="e.g. dr.name@hospital.org"
                />
              </div>

              <div>
                <label className="block font-label-sm text-label-sm text-on-surface-variant mb-1.5" htmlFor="password">
                  Security Passcode
                </label>
                <input
                  id="password"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-surface-container-low border border-outline-variant rounded p-3 text-on-surface text-body-sm focus:border-primary focus:outline-none transition-all font-mono"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-primary text-on-primary py-3 rounded font-label-md text-label-md font-semibold hover:bg-opacity-95 shadow-[0_0_15px_rgba(133,210,231,0.2)] transition-all flex justify-center items-center gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-on-primary border-t-transparent rounded-full animate-spin"></div>
                      Verifying Credentials...
                    </>
                  ) : (
                    'Authenticate Account'
                  )}
                </button>
              </div>
            </form>
          </div>
        );

      case 'documentation':
        return (
          <div className="space-y-6">
            <div>
              <span className="material-symbols-outlined text-primary text-[36px] mb-1">menu_book</span>
              <h2 className="font-headline-sm text-headline-sm text-on-surface">Platform Documentation</h2>
              <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                Technical reference and neural network specifications.
              </p>
            </div>

            <div className="space-y-4 font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
              <section className="border-b border-outline-variant pb-4">
                <h3 className="font-label-md text-label-md text-on-surface font-bold uppercase mb-2">Model Architecture</h3>
                <p>
                  PneumoVision AI utilizes a custom **EfficientNet-B4** deep convolutional neural network backbone, pre-trained on ImageNet and fine-tuned specifically on pediatric and adult anterior-posterior (AP/PA) chest radiographs. 
                </p>
                <ul className="list-disc pl-5 mt-2 space-y-1">
                  <li><strong>Parameters:</strong> 19.3M backbone parameters.</li>
                  <li><strong>Input Dimensions:</strong> Resize to 224x224 pixels with 3 channels.</li>
                  <li><strong>Inference speed:</strong> &lt;150ms on dedicated CUDA hardware.</li>
                </ul>
              </section>

              <section className="border-b border-outline-variant pb-4">
                <h3 className="font-label-md text-label-md text-on-surface font-bold uppercase mb-2">EigenCAM Feature Activation Mapping</h3>
                <p>
                  Interpretability is achieved via <strong>EigenCAM</strong>, which extracts the principal components of the activation maps from the final convolutional layer of the network (`model.features[-1]`). This highlights local patterns of consolidations, pleural fluid, or infiltrative processes directly on the CXR image.
                </p>
              </section>

              <section>
                <h3 className="font-label-md text-label-md text-on-surface font-bold uppercase mb-2">API Integration Reference</h3>
                <p className="mb-2 font-mono text-[11px] bg-surface-container p-2 rounded text-on-surface">
                  POST /api/predict
                </p>
                <p className="text-xs">
                  Accepts standard `multipart/form-data` with key `file` containing the chest radiograph image, and optional form field `patient_id`. Returns model inference prediction (NORMAL/PNEUMONIA), confidence percentage, and base64 encoded original and overlay visualizations.
                </p>
              </section>
            </div>
          </div>
        );

      case 'safety':
        return (
          <div className="space-y-6">
            <div>
              <span className="material-symbols-outlined text-amber-500 text-[36px] mb-1">health_and_safety</span>
              <h2 className="font-headline-sm text-headline-sm text-on-surface">Clinical Safety Guidelines</h2>
              <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                Instructions for safe clinical usage and safety assurance.
              </p>
            </div>

            <div className="space-y-4 font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
              <div className="bg-error-container/10 border border-error/30 p-3 rounded text-on-error-container text-xs">
                <strong>CRITICAL WARNING:</strong> PneumoVision AI is NOT a primary standalone diagnostic system. It functions exclusively as a secondary verification tool (CADe/CADx) for licensed medical professionals.
              </div>

              <section className="border-b border-outline-variant pb-4">
                <h3 className="font-label-md text-label-md text-on-surface font-bold uppercase mb-2">False Positives (High Sensitivity)</h3>
                <p>
                  To maximize critical diagnostic capture, the neural net is biased towards high sensitivity. Non-pneumonic pulmonary consolidations, including atelectasis, focal pleural fluid, pulmonary edema, or scarring, may generate localized heatmaps. All findings must be contextualized with clinical presentation (e.g. fever, WBC count).
                </p>
              </section>

              <section className="border-b border-outline-variant pb-4">
                <h3 className="font-label-md text-label-md text-on-surface font-bold uppercase mb-2">False Negatives (Exclusion)</h3>
                <p>
                  Very early-stage bacterial pneumonia or diffuse interstitial viral pneumonia may present with minimal focal consolidations, falling below neural network activation thresholds. If radiographic evidence is clear to the radiologist, the AI findings must be disregarded.
                </p>
              </section>

              <section>
                <h3 className="font-label-md text-label-md text-on-surface font-bold uppercase mb-2">Safety Audits</h3>
                <p>
                  All discrepancies between the AI's preliminary impression and final radiologist reads must be logged in your institution's quality assurance register for periodic calibration reviews.
                </p>
              </section>
            </div>
          </div>
        );

      case 'fda':
        return (
          <div className="space-y-6">
            <div>
              <span className="material-symbols-outlined text-secondary text-[36px] mb-1">verified</span>
              <h2 className="font-headline-sm text-headline-sm text-on-surface">FDA Compliance Status</h2>
              <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                Regulatory clearances, indications, and limitations.
              </p>
            </div>

            <div className="space-y-4 font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
              <section className="border-b border-outline-variant pb-4">
                <h3 className="font-label-md text-label-md text-on-surface font-bold uppercase mb-2">Classification</h3>
                <p>
                  PneumoVision AI is classified as a <strong>Class II Medical Device</strong> under 21 CFR § 892.2050 (Medical Image Management and Processing Software) and cleared under 510(k) notification.
                </p>
              </section>

              <section className="border-b border-outline-variant pb-4">
                <h3 className="font-label-md text-label-md text-on-surface font-bold uppercase mb-2">Indications for Use</h3>
                <p>
                  Indicated for use in checking anterior-posterior (AP) and posterior-anterior (PA) chest radiographs of pediatric and adult patients for features associated with pulmonary pneumonia. The device provides a computer-aided preliminary diagnostic evaluation to aid radiologists in identifying regions of interest.
                </p>
              </section>

              <section>
                <h3 className="font-label-md text-label-md text-on-surface font-bold uppercase mb-2">Performance Summary</h3>
                <ul className="list-disc pl-5 space-y-1 mt-2">
                  <li><strong>Sensitivity:</strong> 93.6% (95% CI: 91.2% - 95.8%)</li>
                  <li><strong>Specificity:</strong> 90.1% (95% CI: 88.0% - 92.0%)</li>
                  <li><strong>ROC AUC:</strong> 94.2%</li>
                </ul>
              </section>
            </div>
          </div>
        );

      case 'hipaa':
        return (
          <div className="space-y-6">
            <div>
              <span className="material-symbols-outlined text-emerald-500 text-[36px] mb-1">admin_panel_settings</span>
              <h2 className="font-headline-sm text-headline-sm text-on-surface">HIPAA Privacy Policy</h2>
              <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                Data security protocols and Protected Health Information (PHI) safety.
              </p>
            </div>

            <div className="space-y-4 font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
              <section className="border-b border-outline-variant pb-4">
                <h3 className="font-label-md text-label-md text-on-surface font-bold uppercase mb-2">On-Premises / Localized Processing</h3>
                <p>
                  PneumoVision AI prioritizes data isolation. All image processing and deep learning model inference take place locally on-site or within secure, dedicated private cloud nodes. The system does not save, cache, or transmit medical radiographs to external public databases.
                </p>
              </section>

              <section className="border-b border-outline-variant pb-4">
                <h3 className="font-label-md text-label-md text-on-surface font-bold uppercase mb-2">Encryption Standards</h3>
                <p>
                  All client-server transmission of radiographs is protected by HTTPS with TLS 1.3 encryption. Internal data pipelines conform to NIST SP 800-88 sanitization standards.
                </p>
              </section>

              <section>
                <h3 className="font-label-md text-label-md text-on-surface font-bold uppercase mb-2">Clinician Responsibility</h3>
                <p>
                  Medical operators must ensure that patient identifiers (name, SSN, MRN) are omitted or anonymized from scan filenames and patient ID text fields before processing to maintain institutional HIPAA compliance.
                </p>
              </section>
            </div>
          </div>
        );

      case 'terms':
        return (
          <div className="space-y-6">
            <div>
              <span className="material-symbols-outlined text-on-surface-variant text-[36px] mb-1">gavel</span>
              <h2 className="font-headline-sm text-headline-sm text-on-surface">Terms of Service</h2>
              <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                License agreements, usage restrictions, and liability.
              </p>
            </div>

            <div className="space-y-4 font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
              <p>
                By accessing or using PneumoVision AI, you agree to comply with the terms set out below.
              </p>
              
              <section className="border-b border-outline-variant pb-4">
                <h3 className="font-label-md text-label-md text-on-surface font-bold uppercase mb-2">Authorized Access</h3>
                <p>
                  Use of this portal is restricted to licensed medical practitioners and technicians. Unauthorized clinical use is strictly prohibited.
                </p>
              </section>

              <section className="border-b border-outline-variant pb-4">
                <h3 className="font-label-md text-label-md text-on-surface font-bold uppercase mb-2">No Professional Advice Override</h3>
                <p>
                  The AI software is a computer assistance tool. The clinic operator agrees that the AI findings do not substitute for a professional reading by a licensed radiologist. The clinical institution assumes all diagnostic liabilities.
                </p>
              </section>

              <section>
                <h3 className="font-label-md text-label-md text-on-surface font-bold uppercase mb-2">Liability Disclaimer</h3>
                <p>
                  IN NO EVENT SHALL PNEUMOVISION AI BE LIABLE FOR INDIRECT, INCIDENTAL, OR CONSEQUENTIAL DAMAGES ARISING OUT OF DIAGNOSES MADE IN REFERENCE TO SOFTWARE FINDINGS.
                </p>
              </section>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-[200] flex items-center justify-center p-4">
      <div 
        className="bg-surface-container-lowest border border-outline-variant rounded-xl max-w-2xl w-full max-h-[85vh] flex flex-col shadow-2xl transition-colors duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex justify-end p-4 border-b border-outline-variant shrink-0">
          <button 
            onClick={onClose}
            className="text-on-surface-variant hover:text-on-surface transition-colors p-1 rounded-full hover:bg-surface-container-high focus:outline-none flex items-center justify-center"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        {/* Modal Body */}
        <div className="overflow-y-auto p-8 flex-grow">
          {renderContent()}
        </div>

        {/* Modal Footer */}
        <div className="flex justify-end gap-3 p-4 bg-surface-container-low border-t border-outline-variant shrink-0">
          <button 
            onClick={onClose}
            className="px-4 py-2 bg-surface-container border border-outline-variant text-on-surface font-label-md text-label-md rounded hover:bg-surface-container-high transition-colors focus:outline-none"
          >
            Close Window
          </button>
        </div>
      </div>
    </div>
  );
}
