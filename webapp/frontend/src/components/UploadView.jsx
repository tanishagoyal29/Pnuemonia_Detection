import React, { useState, useRef } from 'react';

export default function UploadView({ onAnalysisComplete }) {
  const [file, setFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState('');
  const [patientId, setPatientId] = useState('');
  const [isScanning, setIsScanning] = useState(false);
  const [scanStatus, setScanStatus] = useState('Ingesting radiograph...');
  const [errorMsg, setErrorMsg] = useState('');
  const fileInputRef = useRef(null);
  const dropzoneRef = useRef(null);

  const handleDragOver = (e) => {
    e.preventDefault();
    if (dropzoneRef.current) {
      dropzoneRef.current.classList.add('border-primary');
      dropzoneRef.current.classList.remove('border-outline-variant');
    }
  };

  const handleDragLeave = () => {
    if (dropzoneRef.current) {
      dropzoneRef.current.classList.remove('border-primary');
      dropzoneRef.current.classList.add('border-outline-variant');
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    if (dropzoneRef.current) {
      dropzoneRef.current.classList.remove('border-primary');
      dropzoneRef.current.classList.add('border-outline-variant');
    }
    const droppedFiles = e.dataTransfer.files;
    if (droppedFiles.length > 0) {
      processFile(droppedFiles[0]);
    }
  };

  const handleFileChange = (e) => {
    const selectedFiles = e.target.files;
    if (selectedFiles.length > 0) {
      processFile(selectedFiles[0]);
    }
  };

  const processFile = (selectedFile) => {
    setErrorMsg('');
    // Validation
    const validTypes = ['image/jpeg', 'image/png', 'image/jpg'];
    if (!validTypes.includes(selectedFile.type)) {
      setErrorMsg('Unsupported format. Please upload a JPEG or PNG image.');
      return;
    }
    if (selectedFile.size > 50 * 1024 * 1024) { // 50MB
      setErrorMsg('File exceeds the 50MB maximum size limit.');
      return;
    }

    setFile(selectedFile);
    // Create image preview URL
    const url = URL.createObjectURL(selectedFile);
    setPreviewUrl(url);
  };

  const handleBrowseClick = (e) => {
    e.stopPropagation();
    fileInputRef.current.click();
  };

  const handleClear = () => {
    setFile(null);
    setPreviewUrl('');
    setErrorMsg('');
  };

  const handleAnalyze = async () => {
    if (!file) return;
    
    setIsScanning(true);
    setScanStatus('Ingesting radiograph...');
    
    // Simulate steps for UI polish
    setTimeout(() => setScanStatus('Running deep neural network (EfficientNet-B4)...'), 800);
    setTimeout(() => setScanStatus('Calculating local anomalies and features...'), 1800);
    setTimeout(() => setScanStatus('Computing EigenCAM activation maps...'), 2600);
    
    const formData = new FormData();
    formData.append('file', file);
    if (patientId.trim()) {
      formData.append('patient_id', patientId.trim());
    }

    try {
      const response = await fetch('/api/predict', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        let errMessage = 'Failed to complete analysis';
        try {
          const err = await response.json();
          errMessage = err.detail || err.message || errMessage;
        } catch (e) {
          errMessage = `Server error (${response.status}): ${response.statusText || 'Unable to connect to the backend server. Please ensure the backend server is running on http://127.0.0.1:8000'}`;
        }
        throw new Error(errMessage);
      }

      let result;
      try {
        result = await response.json();
      } catch (e) {
        throw new Error('Received invalid response format from the prediction server.');
      }

      setTimeout(() => {
        setIsScanning(false);
        onAnalysisComplete(result);
      }, 3400); // Allow scanning animation to show for at least 3.4 seconds for futuristic UX
      
    } catch (err) {
      console.error(err);
      setIsScanning(false);
      setErrorMsg(err.message || 'An error occurred during model inference. Please verify that the backend server is running.');
    }
  };


  return (
    <div className="flex-grow w-full max-w-max-width mx-auto px-margin-mobile md:px-margin-desktop py-[40px] md:py-[64px]">
      
      {/* Scanning Overlay Animation */}
      {isScanning && (
        <div className="fixed inset-0 bg-black/85 z-[100] flex flex-col items-center justify-center p-6 backdrop-blur-md">
          <div className="relative w-72 h-72 border border-outline-variant bg-surface-container-lowest rounded-lg overflow-hidden flex items-center justify-center shadow-[0_0_50px_rgba(133,210,231,0.15)] mb-8">
            {previewUrl && (
              <img 
                src={previewUrl} 
                alt="Scanning preview" 
                className="w-full h-full object-contain opacity-40 filter grayscale"
              />
            )}
            {/* Holographic scanner beam */}
            <div className="absolute left-0 right-0 h-1.5 bg-gradient-to-r from-transparent via-primary to-transparent opacity-90 scanning-line shadow-[0_0_15px_rgba(133,210,231,0.8)] z-10"></div>
            {/* Corner styling accents */}
            <div className="absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 border-primary"></div>
            <div className="absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 border-primary"></div>
            <div className="absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 border-primary"></div>
            <div className="absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 border-primary"></div>
          </div>
          
          <div className="flex flex-col items-center space-y-4 max-w-md text-center">
            <div className="flex items-center gap-3">
              <div className="w-5 h-5 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
              <h3 className="font-headline-sm text-headline-sm text-primary tracking-wide">Scanning Radiograph</h3>
            </div>
            <p className="font-body-md text-body-md text-on-surface-variant font-mono h-8">
              {scanStatus}
            </p>
          </div>
        </div>
      )}

      <div className="mb-[40px] text-center md:text-left">
        <h1 className="font-headline-lg text-headline-lg text-on-surface mb-[8px]">Upload Scan Data</h1>
        <p className="font-body-md text-body-md text-on-surface-variant max-w-[600px]">
          Securely upload patient scans for AI-assisted analysis. Ensure all files meet clinical quality standards before submission.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-start">
        {/* Central Card */}
        <div className="lg:col-span-8 bg-surface-container-lowest border border-outline-variant rounded-lg p-[24px] md:p-[40px] shadow-sm transition-colors duration-200">
          
          {errorMsg && (
            <div className="mb-6 p-4 bg-error-container/20 border border-error text-error rounded-DEFAULT flex items-center gap-3">
              <span className="material-symbols-outlined text-[22px]">warning</span>
              <p className="font-body-md text-body-md font-semibold">{errorMsg}</p>
            </div>
          )}

          <div 
            ref={dropzoneRef}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            onClick={handleBrowseClick}
            className="border-2 border-dashed border-outline-variant rounded-lg p-[48px] flex flex-col items-center justify-center text-center bg-surface-container-low hover:bg-surface-container hover:border-primary/50 transition-colors cursor-pointer group relative"
          >
            <span className="material-symbols-outlined text-[48px] text-on-surface-variant group-hover:text-primary mb-[16px] transition-colors duration-200">
              upload_file
            </span>
            <h3 className="font-headline-sm text-headline-sm text-on-surface mb-[8px]">Drag & Drop Scans Here</h3>
            <p className="font-body-md text-body-md text-on-surface-variant mb-[24px]">or click to browse from your device</p>
            
            <button 
              type="button"
              className="font-label-md text-label-md text-on-primary bg-secondary px-[24px] py-[12px] rounded hover:opacity-90 transition-opacity flex items-center gap-[8px] focus:outline-none"
            >
              <span className="material-symbols-outlined text-[18px]">folder_open</span>
              Browse Files
            </button>
            <input 
              ref={fileInputRef}
              accept=".jpg,.jpeg,.png" 
              className="hidden" 
              type="file"
              onChange={handleFileChange}
            />
          </div>

          {/* Upload Progress Area */}
          {file && (
            <div className="mt-[32px] space-y-4">
              <h4 className="font-label-md text-label-md text-on-surface uppercase tracking-wider">Loaded Scan</h4>
              <div className="bg-surface-container p-[16px] rounded border border-outline-variant flex items-center justify-between transition-colors duration-200">
                <div className="flex items-center gap-[12px] overflow-hidden">
                  <span className="material-symbols-outlined text-secondary shrink-0">image</span>
                  <div className="truncate">
                    <p className="font-body-sm text-body-sm text-on-surface font-semibold truncate">{file.name}</p>
                    <p className="font-label-sm text-label-sm text-on-surface-variant">
                      {(file.size / (1024 * 1024)).toFixed(2)} MB • Ready for analysis
                    </p>
                  </div>
                </div>
                <button 
                  onClick={(e) => { e.stopPropagation(); handleClear(); }}
                  className="material-symbols-outlined text-on-surface-variant hover:text-error cursor-pointer p-1 rounded-full hover:bg-surface-container-high transition-colors"
                >
                  cancel
                </button>
              </div>
            </div>
          )}

          {/* Patient Metadata Form */}
          <div className="mt-[32px] border-t border-outline-variant pt-[24px] space-y-4">
            <h4 className="font-label-md text-label-md text-on-surface uppercase tracking-wider">Patient Information</h4>
            <div className="max-w-md">
              <label htmlFor="patient-id" className="block font-label-sm text-label-sm text-on-surface-variant mb-2">
                Patient ID / Case Reference (Optional)
              </label>
              <input 
                id="patient-id"
                type="text" 
                placeholder="e.g. PX-7829-AB"
                value={patientId}
                onChange={(e) => setPatientId(e.target.value)}
                className="w-full bg-surface-container-low border border-outline-variant rounded p-[12px] text-on-surface placeholder:text-on-surface-variant/50 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-all font-mono"
              />
            </div>
          </div>

          <div className="mt-[32px] flex justify-end">
            <button 
              disabled={!file}
              onClick={handleAnalyze}
              className={`font-label-md text-label-md text-on-primary bg-primary px-[32px] py-[12px] rounded transition-all shadow-[0_0_15px_rgba(133,210,231,0.2)] focus:outline-none ${!file ? 'opacity-50 cursor-not-allowed' : 'hover:bg-opacity-90'}`}
            >
              Analyze Scan
            </button>
          </div>

        </div>

        {/* Sidebar Requirements */}
        <div className="lg:col-span-4 bg-surface-container-lowest border border-outline-variant rounded-lg p-[24px] shadow-sm transition-colors duration-200">
          <h2 className="font-headline-sm text-headline-sm text-on-surface mb-[24px] flex items-center gap-[8px]">
            <span className="material-symbols-outlined text-secondary">info</span>
            Upload Requirements
          </h2>
          <ul className="space-y-[16px]">
            <li className="flex items-start gap-[12px]">
              <span className="material-symbols-outlined text-outline mt-[2px] text-[20px]">check_circle</span>
              <div>
                <p className="font-label-md text-label-md text-on-surface">Supported Formats</p>
                <p className="font-body-sm text-body-sm text-on-surface-variant">PNG, JPG / JPEG.</p>
              </div>
            </li>
            <li className="flex items-start gap-[12px]">
              <span className="material-symbols-outlined text-outline mt-[2px] text-[20px]">check_circle</span>
              <div>
                <p className="font-label-md text-label-md text-on-surface">Maximum File Size</p>
                <p className="font-body-sm text-body-sm text-on-surface-variant">50MB per individual image.</p>
              </div>
            </li>
            <li className="flex items-start gap-[12px]">
              <span className="material-symbols-outlined text-outline mt-[2px] text-[20px]">check_circle</span>
              <div>
                <p className="font-label-md text-label-md text-on-surface">Anonymization</p>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Ensure all Protected Health Information (PHI) is stripped from filenames and image overlays before uploading.
                </p>
              </div>
            </li>
            <li className="flex items-start gap-[12px]">
              <span className="material-symbols-outlined text-outline mt-[2px] text-[20px]">check_circle</span>
              <div>
                <p className="font-label-md text-label-md text-on-surface">Image Quality</p>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Minimum resolution: 1024x1024px. Grayscale recommended.
                </p>
              </div>
            </li>
          </ul>
          
          <div className="mt-[32px] p-[16px] bg-secondary-container bg-opacity-20 rounded border border-outline-variant transition-colors duration-200">
            <p className="font-body-sm text-body-sm text-on-secondary-container flex items-start gap-[8px]">
              <span className="material-symbols-outlined text-[16px] mt-[2px]">lock</span>
              All upload transfers are encrypted end-to-end and processed on local GPU resources.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
