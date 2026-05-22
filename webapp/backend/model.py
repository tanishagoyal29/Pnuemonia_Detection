import os
import torch
import torch.nn as nn
from torchvision import transforms as T
import timm
from PIL import Image

# Config mapping
class CFG:
    model_name = 'tf_efficientnet_b4_ns'
    img_size = 224
    num_classes = 2
    class_names = ['NORMAL', 'PNEUMONIA']
    
# Image preprocessing transform
eval_transform = T.Compose([
    T.Resize((CFG.img_size, CFG.img_size)),
    T.ToTensor(),
    T.Normalize(
        mean=[0.485, 0.456, 0.406],
        std=[0.229, 0.224, 0.225]
    )
])

def build_model():
    # Load backbone model
    model = timm.create_model(CFG.model_name, pretrained=False)
    
    # Replace classifier head to match the training notebook
    in_features = model.classifier.in_features
    model.classifier = nn.Sequential(
        nn.Linear(in_features, 512),
        nn.BatchNorm1d(512),
        nn.ReLU(),
        nn.Dropout(0.4),
        nn.Linear(512, 128),
        nn.ReLU(),
        nn.Dropout(0.3),
        nn.Linear(128, CFG.num_classes)
    )
    return model

def load_trained_model(weights_path: str, device: torch.device):
    model = build_model()
    # Load state dict
    if not os.path.exists(weights_path):
        raise FileNotFoundError(f"Model weights not found at: {weights_path}")
    
    state_dict = torch.load(weights_path, map_location=device)
    model.load_state_dict(state_dict)
    model.to(device)
    model.eval()
    return model

def preprocess_image(image_path_or_file) -> torch.Tensor:
    """
    Preprocess image from file path or open file object.
    Returns a tensor of shape [1, 3, 224, 224] ready for inference.
    """
    if isinstance(image_path_or_file, str):
        img = Image.open(image_path_or_file).convert('RGB')
    else:
        img = Image.open(image_path_or_file).convert('RGB')
        
    tensor = eval_transform(img)
    return tensor.unsqueeze(0) # Add batch dimension
