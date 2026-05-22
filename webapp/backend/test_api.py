import os
import sys

# Ensure project root is in python path
sys.path.append(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))

import torch
from webapp.backend.model import load_trained_model, preprocess_image, CFG
from webapp.backend.cam import CAMService
from PIL import Image

def run_backend_test():
    device = torch.device('cuda' if torch.cuda.is_available() else 'cpu')
    print(f"Device: {device}")
    
    # Locate model weights
    BASE_DIR = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
    weights_path = os.path.join(BASE_DIR, "saved_output_ML", "best_model.pt")
    print(f"Model weights path: {weights_path}")
    
    # Load model
    print("Loading model...")
    try:
        model = load_trained_model(weights_path, device)
        print("[SUCCESS] Model loaded successfully!")
    except Exception as e:
        print(f"[ERROR] Failed to load model: {e}")
        return False
        
    # Setup CAM
    print("Setting up CAM...")
    try:
        cam_service = CAMService(model, device)
        print("[SUCCESS] CAM service loaded successfully!")
    except Exception as e:
        print(f"[ERROR] Failed to load CAM service: {e}")
        return False
        
    # Find a sample image
    test_dir = os.path.join(BASE_DIR, "ML model Build", "test")
    sample_img_path = None
    
    if os.path.exists(test_dir):
        # Traverse test folders to find a PNG or JPG
        for root, dirs, files in os.walk(test_dir):
            for file in files:
                if file.lower().endswith(('.png', '.jpg', '.jpeg')):
                    sample_img_path = os.path.join(root, file)
                    break
            if sample_img_path:
                break
                
    if sample_img_path:
        print(f"Testing on sample X-ray image: {sample_img_path}")
        try:
            image = Image.open(sample_img_path).convert('RGB')
            input_tensor = preprocess_image(sample_img_path)
            
            # Predict
            with torch.no_grad():
                input_tensor = input_tensor.to(device)
                outputs = model(input_tensor)
                probs = torch.softmax(outputs, dim=1)[0]
                pred_idx = outputs.argmax(1).item()
                
            prediction = CFG.class_names[pred_idx]
            confidence = probs[pred_idx].item() * 100
            print(f"[SUCCESS] Prediction: {prediction} with {confidence:.1f}% confidence")
            
            # Generate CAM
            print("Generating EigenCAM heatmap...")
            overlay_b64 = cam_service.generate_heatmap(input_tensor, image)
            print("[SUCCESS] Heatmap generated successfully! Length of base64 string:", len(overlay_b64))
            return True
        except Exception as e:
            print(f"[ERROR] Error during test inference: {e}")
            return False
    else:
        print("[WARNING] No test images found in 'ML model Build/test'. Skipping inference test.")
        return True

if __name__ == "__main__":
    success = run_backend_test()
    if success:
        print("\n[SUCCESS] Backend components verification SUCCESSFUL!")
    else:
        print("\n[ERROR] Backend components verification FAILED.")
