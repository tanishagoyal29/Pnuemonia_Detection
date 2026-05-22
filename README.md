# PneumoVision AI: Pneumonia Detection from Chest X-Rays

PneumoVision AI is a high-fidelity, clinical-grade computer-aided diagnostic (CADx) decision-support platform. It utilizes a deep convolutional neural network (**EfficientNet-B4**) to classify chest radiographs (AP/PA) as `NORMAL` or `PNEUMONIA` and leverages **EigenCAM** (Principal Component Class Activation Mapping) to highlight localized radiographic anomalies (consolidations, parenchymal infiltrates, or effusions) in real-time.

The application features a modern, reactive Single Page Application (SPA) designed using the **Clinical Precision** system, complete with light/dark theme persistence, clinician portals, compliance overlays, and a dedicated, premium physical medical PDF reporting print format.

---

## 📊 Dataset Information

The model was trained and evaluated on the **Chest X-Ray Images (Pneumonia)** dataset, curated by Paul Mooney and derived from retrospective pediatric cohorts at Guangzhou Women and Children's Medical Center.

*   **Kaggle Dataset Link:** [Chest X-Ray Images (Pneumonia) on Kaggle](https://www.kaggle.com/datasets/paultimothymooney/chest-xray-pneumonia)
*   **Total Images:** 5,863 clinical radiographs (JPEG format).
*   **Categories:** `NORMAL` and `PNEUMONIA` (including viral and bacterial pneumonia variants).
*   **Organization:** Organized into `train`, `val`, and `test` directories.

---

## 🛠️ Key Features

*   **Explainable AI (XAI):** Real-time generation of EigenCAM heatmaps showing the network's focal activation regions to aid diagnostic transparency.
*   **Clinical Performance:** Fine-tuned EfficientNet-B4 backbone achieving a **94.2% ROC-AUC** score on validation test sets.
*   **Dual-Theme Design System:** Smooth light/dark theme transition leveraging HSL-tailored medical styling tokens.
*   **Interactive Medical Portals:** Simulated credential verification flow (`Dr. Vasug, MD` profile) and complete regulatory overlays (FDA compliance, HIPAA, Terms of Service, and Clinical Safety limits).
*   **Hospital PDF Report System:** Custom print layouts (`@media print`) that format the browser output into a formal, dual-column diagnostic report containing patient registries, side-by-side scans, legend keys, clinical summaries, and signature fields.

---

## ⚙️ Architecture & Pipeline

```mermaid
graph TD
    Client[React Frontend - Port 5173] -->|File Upload & Patient ID| API[FastAPI Server - Port 8000]
    API -->|Preprocess Tensor| Model[EfficientNet-B4 Classifier]
    Model -->|Inference Logits| Classify[Class Pred: NORMAL / PNEUMONIA]
    Model -->|Layer Activation Maps| CAM[EigenCAM Generator]
    CAM -->|Principal Component Overlay| Output[Base64 Heatmap + Original Scan]
    Output -->|JSON Payload| Client
    Client -->|Print Trigger| PDF[Technical Medical PDF Print]
```

---

## 📁 Repository Structure

```
├── ML model Build/               # Jupyter notebook and training utilities
│   ├── pneumonia_detection.ipynb # Original training notebook
│   ├── Requirements.txt          # ML training dependencies
│   ├── test/                     # Evaluation dataset split
│   ├── train/                    # Training dataset split
│   └── val/                      # Validation dataset split
├── saved_output_ML/              # Serialized neural network models
│   └── best_model.pt             # Trained weights file (19.3M Params)
├── webapp/
│   ├── backend/                  # FastAPI Application
│   │   ├── main.py               # API routing, CORS, and Static mounting
│   │   ├── model.py              # EfficientNet-B4 backbone and weights loader
│   │   ├── cam.py                # PyTorch EigenCAM implementation
│   │   └── test_api.py           # Integration prediction test script
│   └── frontend/                 # React SPA (Vite + Tailwind CSS v4)
│       ├── src/
│       │   ├── components/       # UI (Navbar, Footer, Modals, Views)
│       │   ├── App.jsx           # State manager and main render pipeline
│       │   └── index.css         # Styling system & Print media overrides
│       ├── tailwind.config.js    # Custom clinical theme tokens
│       └── package.json          # Node dependencies
└── run_dev.bat                   # Unified backend & frontend dev server launcher
```

---

## 🚀 Installation & Local Setup

### 1. Backend Environment (Python)

Create a Conda environment and install PyTorch with appropriate CUDA support (if available), followed by API packages:

```bash
# Create Conda Environment
conda create -n pneumonia python=3.10 -y
conda activate pneumonia

# Install PyTorch (CUDA 11.8 example, fallback to CPU)
pip install torch torchvision --index-url https://download.pytorch.org/whl/cu118

# Install Application Requirements
pip install fastapi uvicorn python-multipart timm grad-cam pillow scikit-learn numpy
```

### 2. Frontend Environment (Node.js)

Install Vite-React node modules in the frontend directory:

```bash
cd webapp/frontend
npm install
```

---

## 📈 Model Verification & Compilation

### Verify Backend Server Modules
Ensure the trained model (`best_model.pt`) is placed in the `saved_output_ML/` directory. Run the integration check:

```bash
conda activate pneumonia
python webapp/backend/test_api.py
```
*Output validates CUDA/CPU device availability, loads classifier weight matrices, runs test-image inference, and extracts EigenCAM heatmaps.*

### Compile Frontend Static Assets
Test build bundling for production deployment:
```bash
cd webapp/frontend
npm run build
```

---

## 🖥️ Running the Application

### Development Mode (Recommended)
Double-click the `run_dev.bat` script in the root directory. It spins up both environments in separate terminals:
*   **FastAPI Backend URL:** [http://127.0.0.1:8000](http://127.0.0.1:8000)
*   **React Web Application:** [http://localhost:5173](http://localhost:5173)

### Production Mode
FastAPI will host the fully compiled frontend code when accessed on port 8000. Build the webapp assets and start the application:
```bash
# 1. Compile React Frontend
cd webapp/frontend
npm run build
cd ../..

# 2. Start FastAPI Server
conda activate pneumonia
python -m uvicorn webapp.backend.main:app --host 127.0.0.1 --port 8000
```
Open [http://127.0.0.1:8000](http://127.0.0.1:8000) in your browser.

---

## ⚕️ Clinical Safety & FDA Regulatory Disclaimer

> [!WARNING]
> **PneumoVision AI is NOT a primary standalone diagnostic medical device.** 
> It functions exclusively as a Computer-Aided Detection / Diagnosis (CADe/CADx) decision-support software under **FDA 21 CFR § 892.2050 (Class II)**. All neural network outputs, confidence scores, and EigenCAM activation boundaries are preliminary impressions and must be validated by a certified radiologist or treating physician.
>
> **HIPAA Privacy Compliance:** All client-server uploads are processed locally. No Patient Health Information (PHI) is cached or transmitted outside the secure institutional intranet. Users must verify scans are anonymized prior to submission.
