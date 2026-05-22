import torch
import numpy as np
from PIL import Image
import io
import base64
from pytorch_grad_cam import EigenCAM
from pytorch_grad_cam.utils.image import show_cam_on_image

def get_last_conv_layer(model: torch.nn.Module) -> torch.nn.Module:
    """
    Finds the last Conv2d layer in the model.
    """
    last_conv = None
    for name, module in model.named_modules():
        if isinstance(module, torch.nn.Conv2d):
            last_conv = module
    if last_conv is None:
        raise ValueError("No Conv2d layer found in the model.")
    return last_conv

class CAMService:
    def __init__(self, model: torch.nn.Module, device: torch.device):
        self.model = model
        self.device = device
        self.target_layer = [get_last_conv_layer(model)]
        self.cam = EigenCAM(model=model, target_layers=self.target_layer)
        
    def generate_heatmap(self, input_tensor: torch.Tensor, original_image: Image.Image) -> str:
        """
        Generates the EigenCAM heatmap overlay for the input tensor.
        Returns the overlay image as a base64 encoded PNG string.
        """
        # Ensure model is in eval mode and tensor is on correct device
        self.model.eval()
        input_tensor = input_tensor.to(self.device)
        
        # Calculate EigenCAM
        # We pass targets=None to run CAM on the highest scoring class
        grayscale_cam = self.cam(input_tensor=input_tensor, targets=None)[0]
        
        # Resize original image to match the 224x224 input size
        img_display = original_image.resize((224, 224)).convert('RGB')
        img_np = np.array(img_display) / 255.0
        
        # Apply heatmap on the image
        cam_image = show_cam_on_image(img_np.astype(np.float32), grayscale_cam, use_rgb=True)
        
        # Convert the resulting numpy array to PIL and then to base64
        pil_img = Image.fromarray(cam_image)
        buffered = io.BytesIO()
        pil_img.save(buffered, format="PNG")
        img_str = base64.b64encode(buffered.getvalue()).decode('utf-8')
        
        return f"data:image/png;base64,{img_str}"

def pil_to_base64(img: Image.Image) -> str:
    """
    Helper to convert a PIL Image to a base64 PNG string.
    """
    # Resize to max 512px width/height to keep payload size reasonable
    img = img.copy()
    img.thumbnail((512, 512))
    buffered = io.BytesIO()
    img.save(buffered, format="PNG")
    img_str = base64.b64encode(buffered.getvalue()).decode('utf-8')
    return f"data:image/png;base64,{img_str}"
