import os
import sys
import io

# Ensure project root is in python path
sys.path.append(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))

import torch
import torch.nn.functional as F
from fastapi import FastAPI, File, UploadFile, Form, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from PIL import Image
from webapp.backend.model import load_trained_model, preprocess_image, CFG
from webapp.backend.cam import CAMService, pil_to_base64

app = FastAPI(title="PneumoVision AI Diagnostic Platform API")

# Configure CORS for React local development
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # In production, restrict to frontend domain
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Global variables to hold model and CAM service
device = torch.device('cuda' if torch.cuda.is_available() else 'cpu')
model = None
cam_service = None

# Locate model weights
BASE_DIR = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
WEIGHTS_PATH = os.path.join(BASE_DIR, "saved_output_ML", "best_model.pt")

@app.on_event("startup")
def startup_event():
    global model, cam_service
    print(f"Loading PneumoVision AI model on device: {device}...")
    try:
        model = load_trained_model(WEIGHTS_PATH, device)
        cam_service = CAMService(model, device)
        print("[SUCCESS] Model and CAM service loaded successfully!")
    except Exception as e:
        print(f"[ERROR] Failed to load model weights from {WEIGHTS_PATH}.")
        print(f"Error details: {e}")
        # We don't raise here, so server can start and we can debug.
        # But prediction calls will fail.

@app.post("/api/predict")
async def predict(file: UploadFile = File(...), patient_id: str = Form(None)):
    global model, cam_service
    if model is None or cam_service is None:
        raise HTTPException(status_code=503, detail="Model is not loaded on the server. Please check server logs.")
        
    try:
        # Read uploaded image bytes
        contents = await file.read()
        image = Image.open(io.BytesIO(contents)).convert('RGB')
        
        # Preprocess for model
        input_tensor = preprocess_image(io.BytesIO(contents))
        
        # Run inference
        with torch.no_grad():
            input_tensor = input_tensor.to(device)
            outputs = model(input_tensor)
            probabilities = F.softmax(outputs, dim=1)[0]
            pred_class_idx = outputs.argmax(1).item()
            
        # Get label and confidence
        prediction_label = CFG.class_names[pred_class_idx]
        confidence = float(probabilities[pred_class_idx].item()) * 100
        
        # Generate GradCAM heatmap (EigenCAM)
        overlay_base64 = cam_service.generate_heatmap(input_tensor, image)
        
        # Convert original image to base64 for display in report
        original_base64 = pil_to_base64(image)
        
        # Return report payload
        import uuid
        res_pid = patient_id if (patient_id and patient_id.strip()) else f"PX-{uuid.uuid4().hex[:6].upper()}-DEMO"
        
        return {
            "success": True,
            "prediction": prediction_label,
            "confidence": round(confidence, 1),
            "patient_id": res_pid,
            "original_image": original_base64,
            "overlay_image": overlay_base64
        }
        
    except Exception as e:
        print(f"Prediction error: {e}")
        raise HTTPException(status_code=500, detail=f"Inference failed: {str(e)}")

# Mount frontend static build files (for production mode)
# In development, the React dev server runs on port 5173
frontend_dist_path = os.path.join(BASE_DIR, "webapp", "frontend", "dist")
if os.path.exists(frontend_dist_path):
    app.mount("/", StaticFiles(directory=frontend_dist_path, html=True), name="static")
else:
    @app.get("/")
    def read_root():
        return {
            "message": "PneumoVision AI API is running.",
            "development_notice": "Frontend build directory not found. Please run React on http://localhost:5173 during development, or build using 'npm run build' inside webapp/frontend."
        }
