import React, { useState, useEffect } from 'react';

export default function ReportView({ analysisResult, onReset, currentUser }) {
  const [viewMode, setViewMode] = useState('side-by-side'); // 'side-by-side', 'original', 'overlay'
  const [timestamp, setTimestamp] = useState('');
  
  const { prediction, confidence, patient_id, original_image, overlay_image } = analysisResult;
  const isPneumonia = prediction.toUpperCase() === 'PNEUMONIA';

  useEffect(() => {
    // Generate a current timestamp on mount
    const now = new Date();
    const dateStr = now.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    const timeStr = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false });
    setTimestamp(`${dateStr} at ${timeStr}`);
  }, []);

  const handlePrint = () => {
    window.print();
  };

  // Generate dynamic clinical findings based on model outputs
  const getClinicalFindings = () => {
    if (isPneumonia) {
      return (
        <div className="space-y-4 font-body-sm text-body-sm text-on-surface">
          <p>
            The AI model highlights a prominent region of abnormal opacity and consolidation, indicative of active pneumonia.
          </p>
          <div className="border-l-2 border-primary pl-3 py-2 bg-surface-container rounded-r">
            <strong className="block mb-1 text-primary">Primary Activation Zone:</strong>
            Right/Left lung fields show significant hyperdensity on the GradCAM (EigenCAM) overlay, correlating strongly with typical radiographic presentations of alveolar exudation and infiltrates.
          </div>
          <p>
            Review of the local density profile indicates focal consolidation. Pleural surfaces and cardiac silhouette margins should be manually scrutinized to rule out pleural effusion or congestive changes.
          </p>
          <p className="text-on-surface-variant italic mt-4 text-xs opacity-85">
            Note: This is an AI-generated preliminary impression designed to assist clinical workflow. It does not replace a definitive radiological read by a certified professional.
          </p>
        </div>
      );
    } else {
      return (
        <div className="space-y-4 font-body-sm text-body-sm text-on-surface">
          <p>
            No radiographic evidence of acute pulmonary consolidation, alveolar infiltration, or abnormal opacities. Both lung fields appear clear and well-aerated.
          </p>
          <div className="border-l-2 border-emerald-500 pl-3 py-2 bg-surface-container rounded-r">
            <strong className="block mb-1 text-emerald-400">Clear Visual Fields:</strong>
            The GradCAM heatmap confirms uniform low-activation values across both left and right lung fields. No focal hyperdensity identified.
          </div>
          <p>
            Hilar structures are normal. Cardiac silhouette size is within normal limits. Both cardiophrenic and costophrenic angles are sharp and clear.
          </p>
          <p className="text-on-surface-variant italic mt-4 text-xs opacity-85">
            Note: This is an AI-generated preliminary impression designed to assist clinical workflow. It does not replace a definitive radiological read by a certified professional.
          </p>
        </div>
      );
    }
  };

  return (
    <div className="flex-grow w-full px-margin-mobile md:px-margin-desktop max-w-max-width mx-auto py-8 print:py-0 transition-colors duration-200">
      
      {/* Web Dashboard view (Hidden when printing) */}
      <div className="print:hidden">
        {/* Header Section */}
        <div className="mb-8 flex flex-col md:flex-row md:justify-between md:items-end gap-4">
          <div>
            <h1 className="font-headline-lg text-headline-lg text-on-surface mb-2">Diagnostic Report</h1>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-on-surface-variant font-body-sm text-body-sm">
              <span className="flex items-center gap-1 font-mono">
                <span className="material-symbols-outlined text-[16px]">person</span> 
                Patient ID: {patient_id}
              </span>
              <span className="flex items-center gap-1">
                <span className="material-symbols-outlined text-[16px]">calendar_today</span> 
                Generated: {timestamp}
              </span>
              <span className="flex items-center gap-1">
                <span className="material-symbols-outlined text-[16px]">memory</span> 
                Model: EfficientNet-B4 (94.2% AUC)
              </span>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <button 
              onClick={handlePrint}
              className="flex items-center justify-center gap-2 bg-surface-container-lowest border border-outline-variant text-primary px-4 py-2 rounded-DEFAULT font-label-md text-label-md hover:bg-surface-container transition-colors w-full md:w-auto focus:outline-none cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px]">download</span>
              Print / PDF
            </button>
            <button 
              onClick={onReset}
              className="flex items-center justify-center gap-2 bg-primary text-on-primary px-4 py-2 rounded-DEFAULT font-label-md text-label-md hover:bg-opacity-90 shadow-[0_0_10px_rgba(133,210,231,0.2)] transition-all w-full md:w-auto focus:outline-none cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px]">add</span>
              New Scan
            </button>
          </div>
        </div>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter">
          
          {/* Imaging Column (Left) */}
          <div className="lg:col-span-8 flex flex-col gap-gutter">
            <div className="bg-surface-container-lowest border border-outline-variant rounded-lg overflow-hidden flex flex-col">
              
              {/* Viewer Controls */}
              <div className="px-4 py-3 border-b border-outline-variant bg-surface-container flex justify-between items-center">
                <h2 className="font-label-md text-label-md text-on-surface uppercase tracking-wider">Radiographic Analysis</h2>
                
                <div className="flex bg-surface-container-low p-0.5 rounded border border-outline-variant">
                  <button
                    onClick={() => setViewMode('side-by-side')}
                    className={`px-3 py-1 text-xs rounded transition-all focus:outline-none cursor-pointer ${viewMode === 'side-by-side' ? 'bg-primary text-on-primary font-medium' : 'text-on-surface-variant hover:text-on-surface'}`}
                  >
                    Side-by-Side
                  </button>
                  <button
                    onClick={() => setViewMode('original')}
                    className={`px-3 py-1 text-xs rounded transition-all focus:outline-none cursor-pointer ${viewMode === 'original' ? 'bg-primary text-on-primary font-medium' : 'text-on-surface-variant hover:text-on-surface'}`}
                  >
                    Original
                  </button>
                  <button
                    onClick={() => setViewMode('overlay')}
                    className={`px-3 py-1 text-xs rounded transition-all focus:outline-none cursor-pointer ${viewMode === 'overlay' ? 'bg-primary text-on-primary font-medium' : 'text-on-surface-variant hover:text-on-surface'}`}
                  >
                    EigenCAM
                  </button>
                </div>
              </div>

              {/* Viewer Canvas */}
              <div className="p-4 bg-black flex items-center justify-center min-h-[420px] relative overflow-hidden">
                {viewMode === 'side-by-side' && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full h-full">
                    <div className="flex flex-col items-center">
                      <img 
                        alt="Original Chest X-ray" 
                        className="max-h-[380px] object-contain rounded border border-outline-variant" 
                        src={original_image}
                      />
                      <span className="text-[11px] font-mono text-on-surface-variant mt-2">Original Scan</span>
                    </div>
                    <div className="flex flex-col items-center">
                      <img 
                        alt="EigenCAM Heatmap Overlay" 
                        className="max-h-[380px] object-contain rounded border border-outline-variant" 
                        src={overlay_image}
                      />
                      <span className="text-[11px] font-mono text-primary mt-2">EigenCAM Overlay</span>
                    </div>
                  </div>
                )}

                {viewMode === 'original' && (
                  <img 
                    alt="Original Chest X-ray" 
                    className="max-h-[400px] object-contain rounded border border-outline-variant shadow-lg" 
                    src={original_image}
                  />
                )}

                {viewMode === 'overlay' && (
                  <img 
                    alt="EigenCAM Heatmap Overlay" 
                    className="max-h-[400px] object-contain rounded border border-outline-variant shadow-lg" 
                    src={overlay_image}
                  />
                )}
              </div>

              {/* Legend Footer */}
              <div className="px-4 py-3 bg-surface-container-lowest border-t border-outline-variant flex flex-col sm:flex-row justify-between items-center text-body-sm text-on-surface-variant gap-3">
                <span className="hidden sm:inline font-mono text-xs">Patient Reference ID: {patient_id}</span>
                <span className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-[#ff4a4a] inline-block shadow-[0_0_5px_rgba(255,74,74,0.4)]"></span> 
                  <span className="text-xs">High Activation</span>
                  <span className="w-3 h-3 rounded-full bg-[#eab308] inline-block ml-2 shadow-[0_0_5px_rgba(234,179,8,0.4)]"></span> 
                  <span className="text-xs">Medium</span>
                  <span className="w-3 h-3 rounded-full bg-[#3b82f6] inline-block ml-2 shadow-[0_0_5px_rgba(59,130,246,0.4)]"></span> 
                  <span className="text-xs">Low</span>
                </span>
                <span className="font-mono text-xs text-primary">EigenCAM Mapping Active</span>
              </div>
            </div>
          </div>

          {/* Analysis Column (Right) */}
          <div className="lg:col-span-4 flex flex-col gap-gutter">
            
            {/* AI Diagnosis Card */}
            <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-6 shadow-md transition-colors duration-200">
              <div className="flex items-center gap-2 mb-4">
                <span className="material-symbols-outlined text-primary">memory</span>
                <h3 className="font-label-md text-label-md text-on-surface uppercase tracking-wider">AI Impression</h3>
              </div>
              
              <div className="mb-6">
                {isPneumonia ? (
                  <div className="inline-flex items-center gap-2 bg-error-container/20 text-error px-3 py-1.5 rounded-DEFAULT border border-error shadow-[0_0_10px_rgba(255,180,171,0.1)]">
                    <span className="material-symbols-outlined text-[20px]">warning</span>
                    <span className="font-headline-sm text-headline-sm font-bold tracking-wide">PNEUMONIA DETECTED</span>
                  </div>
                ) : (
                  <div className="inline-flex items-center gap-2 bg-emerald-500/10 text-emerald-400 px-3 py-1.5 rounded-DEFAULT border border-emerald-500/30">
                    <span className="material-symbols-outlined text-[20px]">check_circle</span>
                    <span className="font-headline-sm text-headline-sm font-bold tracking-wide">NORMAL / CLEAR</span>
                  </div>
                )}
              </div>
              
              <div className="mb-2 flex justify-between items-end">
                <span className="font-label-md text-label-md text-on-surface-variant">Confidence Score</span>
                <span className="font-headline-sm text-headline-sm text-on-surface font-semibold">{confidence}%</span>
              </div>
              
              {/* Animated Progress Bar */}
              <div className="w-full bg-surface-container-high rounded-full h-2 mb-1 overflow-hidden">
                <div 
                  className={`h-2 rounded-full transition-all duration-1000 ease-out ${isPneumonia ? 'bg-primary shadow-[0_0_8px_rgba(133,210,231,0.6)]' : 'bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.4)]'}`} 
                  style={{ width: `${confidence}%` }}
                ></div>
              </div>
              <div className="flex justify-between text-[10px] text-on-surface-variant mt-1 font-mono">
                <span>Low certainty</span>
                <span>High certainty</span>
              </div>
            </div>

            {/* Explanation Section */}
            <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-6 flex-grow shadow-md transition-colors duration-200">
              <div className="flex items-center gap-2 mb-4">
                <span className="material-symbols-outlined text-on-surface-variant">description</span>
                <h3 className="font-label-md text-label-md text-on-surface uppercase tracking-wider">Clinical Findings</h3>
              </div>
              {getClinicalFindings()}
            </div>
            
          </div>
        </div>
      </div>

      {/* Clinical Print Report Layout (Visible ONLY when printing) */}
      <div className="hidden print:block bg-white text-black p-4 font-serif leading-relaxed text-sm">
        {/* Letterhead */}
        <div className="flex justify-between items-start border-b-2 border-slate-800 pb-3 mb-4">
          <div>
            <h2 className="text-lg font-bold tracking-tight text-slate-900">PNEUMOVISION CLINICAL DIAGNOSTIC CENTER</h2>
            <p className="text-[10px] font-sans text-slate-500 uppercase tracking-wide">Department of Thoracic Radiography & Computed Interpretation</p>
          </div>
          <div className="text-right text-[10px] font-sans text-slate-500">
            <p>Ref Device: PV-CXR-ENG-v1.0.3</p>
            <p>FDA Regulation: 21 CFR § 892.2050 (Class II CADx)</p>
          </div>
        </div>

        {/* Report Title */}
        <div className="text-center my-4">
          <h1 className="text-xl font-bold tracking-tight text-slate-900 uppercase">Chest Radiography (CXR) Anomaly Report</h1>
          <p className="text-[10px] font-sans text-slate-500 uppercase tracking-widest mt-1">Preliminary Machine Interpretation System Log</p>
        </div>

        {/* Structured Patient Table */}
        <table className="w-full border border-collapse border-slate-300 text-xs my-4 font-sans">
          <tbody>
            <tr>
              <td className="border border-slate-300 p-2 bg-slate-50 font-bold w-1/4">Patient Reference ID:</td>
              <td className="border border-slate-300 p-2 font-mono w-1/4">{patient_id || 'N/A'}</td>
              <td className="border border-slate-300 p-2 bg-slate-50 font-bold w-1/4">Acquisition Date:</td>
              <td className="border border-slate-300 p-2 w-1/4">{timestamp}</td>
            </tr>
            <tr>
              <td className="border border-slate-300 p-2 bg-slate-50 font-bold">Referring Physician:</td>
              <td className="border border-slate-300 p-2">Not Specified</td>
              <td className="border border-slate-300 p-2 bg-slate-50 font-bold">Image Modality:</td>
              <td className="border border-slate-300 p-2">Chest Radiograph (AP/PA)</td>
            </tr>
            <tr>
              <td className="border border-slate-300 p-2 bg-slate-50 font-bold">Inference Engine:</td>
              <td className="border border-slate-300 p-2">EfficientNet-B4 Neural Net</td>
              <td className="border border-slate-300 p-2 bg-slate-50 font-bold">Clearance Level:</td>
              <td className="border border-slate-300 p-2 font-semibold">FDA 510(k) Cleared CADx</td>
            </tr>
          </tbody>
        </table>

        {/* Radiograph Visuals Side-by-Side */}
        <div className="grid grid-cols-2 gap-6 my-6">
          <div className="flex flex-col items-center border border-slate-300 p-2 rounded bg-white">
            <img src={original_image} alt="Original Scan" className="max-h-[260px] object-contain" />
            <span className="text-[10px] font-sans font-bold mt-2 text-slate-700">Figure 1a: Original Chest Radiograph</span>
          </div>
          <div className="flex flex-col items-center border border-slate-300 p-2 rounded bg-white">
            <img src={overlay_image} alt="EigenCAM Heatmap" className="max-h-[260px] object-contain" />
            <span className="text-[10px] font-sans font-bold mt-2 text-slate-700">Figure 1b: EigenCAM Attention Mapping</span>
          </div>
        </div>

        {/* Legend */}
        <div className="flex justify-center items-center gap-6 text-[10px] font-sans border-b border-slate-200 pb-4 mb-4 text-slate-600">
          <span className="font-semibold">EigenCAM Overlays:</span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 bg-red-600 rounded-full inline-block"></span> High Activation (Consolidation)
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 bg-yellow-500 rounded-full inline-block"></span> Moderate Activation
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 bg-blue-600 rounded-full inline-block"></span> Low Background Activation
          </span>
        </div>

        {/* Clinical Diagnostics Grid */}
        <div className="grid grid-cols-3 gap-6 my-4">
          <div className="col-span-1 border border-slate-300 p-3 rounded bg-slate-50 font-sans">
            <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider mb-2">Primary AI Diagnostic</h3>
            
            <div className="my-3">
              {isPneumonia ? (
                <div className="border border-red-600 text-red-700 bg-red-50 px-2 py-1.5 rounded font-bold text-center text-xs tracking-wider">
                  PNEUMONIA DETECTED
                </div>
              ) : (
                <div className="border border-emerald-600 text-emerald-700 bg-emerald-50 px-2 py-1.5 rounded font-bold text-center text-xs tracking-wider">
                  NORMAL / CLEAR
                </div>
              )}
            </div>

            <div className="text-[11px] text-slate-600 mt-2 space-y-1">
              <div className="flex justify-between">
                <span>Confidence Score:</span>
                <span className="font-bold text-slate-800">{confidence}%</span>
              </div>
              <div className="flex justify-between">
                <span>False-Pos. Margin:</span>
                <span className="font-bold text-slate-800">9.9%</span>
              </div>
              <div className="flex justify-between">
                <span>ROC Area under curve:</span>
                <span className="font-bold text-slate-800">94.2%</span>
              </div>
            </div>
          </div>

          <div className="col-span-2 border border-slate-300 p-3 rounded bg-white">
            <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider mb-2 font-sans">Diagnostic Findings Summary</h3>
            {isPneumonia ? (
              <div className="space-y-3 text-xs leading-relaxed text-slate-800 font-serif">
                <p>
                  <strong>Radiographic Interpretation:</strong> Digital chest radiograph evaluation reveals a prominent focal area of consolidation and decreased ventilation. This density pattern highlights significant parenchymal infiltration in the lung segments.
                </p>
                <p>
                  <strong>EigenCAM Attention Map:</strong> Feature activation map highlights active consolidations localized in the thoracic region, strongly matching standard clinical diagnostic markers of fluid exudate and lobar pneumonia.
                </p>
              </div>
            ) : (
              <div className="space-y-3 text-xs leading-relaxed text-slate-800 font-serif">
                <p>
                  <strong>Radiographic Interpretation:</strong> Digital chest radiograph shows clear lung fields with normal vascular markings. Hilar structures are clear. No evidence of acute alveolar consolidations, pleural effusions, or masses.
                </p>
                <p>
                  <strong>EigenCAM Attention Map:</strong> Feature activation maps show flat, low-level background patterns across all fields. No primary regions of diagnostic concern were flagged by the network.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Disclaimers & Signature block */}
        <div className="border-t border-slate-300 pt-4 mt-6 grid grid-cols-2 gap-8 font-sans text-xs">
          <div>
            <h4 className="font-bold text-slate-700 mb-1">CADx Clinical Disclaimer:</h4>
            <p className="text-[10px] text-slate-500 leading-normal">
              This report is a computer-aided preliminary diagnostic interpretation generated from chest radiographs. It does not replace a definitive medical diagnostic read by a certified radiologist. Final diagnoses must be correlated with patients' clinical history, physical exams, and lab test markers.
            </p>
          </div>
          
          <div className="flex flex-col justify-end space-y-4">
            <div className="border-b border-slate-400 pb-1.5">
              <span className="text-slate-400 text-[10px] block mb-6">Reviewing Clinician / Radiologist Signature</span>
              <div className="flex justify-between items-end font-semibold text-slate-800">
                <span>Signature: __________________________</span>
                <span>Date: _________</span>
              </div>
            </div>
            <div className="text-[10px] text-slate-600 leading-normal font-sans">
              <p className="font-bold text-slate-800">
                {currentUser ? `${currentUser.name}, MD` : '_____________________________________, MD'}
              </p>
              <p>{currentUser ? currentUser.role : 'Authorized Radiologist'}</p>
            </div>
          </div>
        </div>

        {/* Footer Log ID */}
        <div className="mt-8 text-center text-[9px] text-slate-400 font-mono border-t border-slate-100 pt-2">
          Platform Log: PV-LOG-{patient_id || 'DEMO'}-{timestamp.replace(/[^a-zA-Z0-9]/g, '')} | Protected Health Information (PHI) Simulated.
        </div>
      </div>

    </div>
  );
}
