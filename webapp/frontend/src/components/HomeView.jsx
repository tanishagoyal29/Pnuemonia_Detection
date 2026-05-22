import React from 'react';

export default function HomeView({ setView }) {
  return (
    <div className="flex-grow">
      {/* Hero Section */}
      <section className="px-margin-mobile md:px-margin-desktop max-w-max-width mx-auto py-16 md:py-32 flex flex-col md:flex-row items-center gap-12">
        <div className="w-full md:w-1/2 space-y-6">
          <h1 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-primary transition-colors duration-200">
            AI-Powered Pneumonia Detection
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-lg transition-colors duration-200">
            Advanced diagnostic support tool for clinicians. Delivering rapid, highly accurate analysis of chest radiographs to assist in the early detection and triage of pneumonia cases with clinical precision.
          </p>
          <div className="pt-4">
            <button 
              onClick={() => setView('upload')} 
              className="inline-block bg-primary text-on-primary px-6 py-3 rounded font-label-md text-label-md hover:bg-opacity-90 shadow-[0_0_15px_rgba(133,210,231,0.3)] transition-all transform hover:-translate-y-0.5 focus:outline-none"
            >
              Upload Scan
            </button>
          </div>
        </div>
        <div className="w-full md:w-1/2">
          <div className="bg-surface-container border-outline-variant rounded-xl border p-2 shadow-lg transition-all duration-300 hover:shadow-[0_0_20px_rgba(133,210,231,0.1)]">
            <img 
              alt="High-tech 3D medical illustration of a chest cavity" 
              className="w-full h-auto rounded-lg object-cover bg-surface-container" 
              src="https://lh3.googleusercontent.com/aida/ADBb0ugkIOgrnVLdcdzYzOVA4G79lGwVye-3Oi2DeCF6AxuaC60wr1HXsNglelhyJKfRTsZLCEl7V0NVaP-SPOY97jY0VbCebtB2ejAQBymMJGt5VkPSJpCAn_7Wu2JG1O2uAf4rRRMra2njdIRW8M9ra1hmXoZltJxJQ-hSJSJ1hzFrhTE6QJrQTOr6V8LM9QCPjl9nYrp0cEdaNKLVAztCZYxXdsRq4VZKpIY_cYKMQlC7NOAjXIVvi4eUFeks"
            />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="px-margin-mobile md:px-margin-desktop max-w-max-width mx-auto py-16 md:py-24 border-t border-outline-variant">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Feature 1 */}
          <div className="bg-surface-container-lowest border border-outline-variant rounded p-6 shadow-sm hover:shadow-md hover:border-primary/40 transition-all duration-200 group">
            <div className="mb-4 text-secondary group-hover:text-primary transition-colors duration-200">
              <span className="material-symbols-outlined text-4xl">upload_file</span>
            </div>
            <h3 className="font-headline-sm text-headline-sm text-primary mb-2 transition-colors duration-200">Upload Image</h3>
            <p className="font-body-md text-body-md text-on-surface-variant transition-colors duration-200">
              Securely upload high-resolution standard image formats (PNG, JPG) directly into our compliant diagnostic platform for immediate processing.
            </p>
          </div>
          {/* Feature 2 */}
          <div className="bg-surface-container-lowest border border-outline-variant rounded p-6 shadow-sm hover:shadow-md hover:border-primary/40 transition-all duration-200 group">
            <div className="mb-4 text-secondary group-hover:text-primary transition-colors duration-200">
              <span className="material-symbols-outlined text-4xl">troubleshoot</span>
            </div>
            <h3 className="font-headline-sm text-headline-sm text-primary mb-2 transition-colors duration-200">AI Analysis</h3>
            <p className="font-body-md text-body-md text-on-surface-variant transition-colors duration-200">
              Our clinically-trained neural network (EfficientNet-B4) analyzes the scan in seconds, identifying localized opacities and consolidations.
            </p>
          </div>
          {/* Feature 3 */}
          <div className="bg-surface-container-lowest border border-outline-variant rounded p-6 shadow-sm hover:shadow-md hover:border-primary/40 transition-all duration-200 group">
            <div className="mb-4 text-secondary group-hover:text-primary transition-colors duration-200">
              <span className="material-symbols-outlined text-4xl">fact_check</span>
            </div>
            <h3 className="font-headline-sm text-headline-sm text-primary mb-2 transition-colors duration-200">View Results</h3>
            <p className="font-body-md text-body-md text-on-surface-variant transition-colors duration-200">
              Review annotated results with confidence scoring. Data is presented in a clear, structured format designed specifically for clinical workflows.
            </p>
          </div>
        </div>
      </section>

      {/* How it Works (Timeline) */}
      <section className="bg-surface-container-low py-16 md:py-24 border-y border-outline-variant transition-colors duration-200">
        <div className="px-margin-mobile md:px-margin-desktop max-w-max-width mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-headline-md text-headline-md text-primary mb-4 transition-colors duration-200">Diagnostic Workflow</h2>
            <p className="font-body-md text-body-md text-on-surface-variant max-w-2xl mx-auto transition-colors duration-200">
              Seamlessly integrated into existing radiological processes for minimal friction.
            </p>
          </div>
          <div className="flex flex-col md:flex-row justify-center items-start gap-8 md:gap-4 relative">
            {/* Step 1 */}
            <div className="flex-1 text-center relative z-10 w-full">
              <div className="w-12 h-12 bg-primary text-on-primary rounded-full flex items-center justify-center font-headline-sm text-headline-sm mx-auto mb-4 border-4 border-surface-container-low transition-colors duration-200">
                1
              </div>
              <h4 className="font-label-md text-label-md text-primary mb-2 uppercase tracking-wider transition-colors duration-200">Ingestion</h4>
              <p className="font-body-sm text-body-sm text-on-surface-variant px-4 transition-colors duration-200">
                Radiograph is securely transmitted to the secure inference engine.
              </p>
            </div>
            {/* Line connecting */}
            <div className="hidden md:block absolute top-6 left-[16.6%] right-[16.6%] h-0.5 bg-outline-variant z-0 transition-colors duration-200"></div>
            {/* Step 2 */}
            <div className="flex-1 text-center relative z-10 w-full">
              <div className="w-12 h-12 bg-surface-container-lowest text-primary rounded-full flex items-center justify-center font-headline-sm text-headline-sm mx-auto mb-4 border-2 border-primary transition-colors duration-200">
                2
              </div>
              <h4 className="font-label-md text-label-md text-primary mb-2 uppercase tracking-wider transition-colors duration-200">Inference</h4>
              <p className="font-body-sm text-body-sm text-on-surface-variant px-4 transition-colors duration-200">
                Proprietary model evaluates structural abnormalities in real-time.
              </p>
            </div>
            {/* Step 3 */}
            <div className="flex-1 text-center relative z-10 w-full">
              <div className="w-12 h-12 bg-surface-container-lowest text-primary rounded-full flex items-center justify-center font-headline-sm text-headline-sm mx-auto mb-4 border-2 border-primary transition-colors duration-200">
                3
              </div>
              <h4 className="font-label-md text-label-md text-primary mb-2 uppercase tracking-wider transition-colors duration-200">Report</h4>
              <p className="font-body-sm text-body-sm text-on-surface-variant px-4 transition-colors duration-200">
                Structured findings and probability heatmaps are returned to the clinician.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
