from fastapi import FastAPI, File, UploadFile, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from transformers import AutoImageProcessor, AutoModelForImageClassification
from PIL import Image
import torch
import io
import requests
from typing import Dict, Any
import os
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

app = FastAPI(title="Food Nutrition Analyzer API")

# Get configuration from environment
FRONTEND_URL = os.getenv("FRONTEND_URL", "http://localhost:3000")
HF_TOKEN = os.getenv("HUGGING_FACE_TOKEN", None)

# CORS middleware to allow frontend requests
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, replace with [FRONTEND_URL]
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Global variables for model
processor = None
model = None
device = None
MODEL_NAME = "nateraw/food"


def load_model():
    global processor, model, device
    if model is None:
        print("Loading AI model... This may take a few minutes on first run.")

        # Set device
        device = torch.device("cuda" if torch.cuda.is_available() else "cpu")
        print(f"Using device: {device}")

        # If you have a Hugging Face token, use it (optional for public models)
        if HF_TOKEN:
            processor = AutoImageProcessor.from_pretrained(MODEL_NAME, token=HF_TOKEN)
            model = AutoModelForImageClassification.from_pretrained(
                MODEL_NAME, token=HF_TOKEN
            )
        else:
            processor = AutoImageProcessor.from_pretrained(MODEL_NAME)
            model = AutoModelForImageClassification.from_pretrained(MODEL_NAME)

        # Move model to device
        model.to(device)
        print("Model loaded successfully!")


# Open Food Facts API base URL
OPENFOODFACTS_API = "https://world.openfoodfacts.org/cgi/search.pl"


def classify_food_image(image: Image.Image) -> Dict[str, Any]:
    """
    Classify food image using Hugging Face model.
    Returns the top prediction with confidence score.
    """
    # Load model if not loaded
    if model is None:
        load_model()

    inputs = processor(images=image, return_tensors="pt")

    # Move inputs to device
    inputs = {k: v.to(device) for k, v in inputs.items()}

    with torch.no_grad():
        outputs = model(**inputs)
        logits = outputs.logits

    # Get top prediction
    probabilities = torch.nn.functional.softmax(logits, dim=-1)
    confidence, predicted_idx = torch.max(probabilities, dim=-1)

    # Get the label name
    predicted_label = model.config.id2label[predicted_idx.item()]
    confidence_score = confidence.item()

    return {
        "food_name": predicted_label,
        "confidence": round(confidence_score * 100, 2),
    }


def get_nutrition_info(food_name: str) -> Dict[str, Any]:
    """
    Fetch nutrition information from Open Food Facts API.
    """
    params = {
        "search_terms": food_name,
        "search_simple": 1,
        "action": "process",
        "json": 1,
        "page_size": 5,
    }

    try:
        response = requests.get(OPENFOODFACTS_API, params=params, timeout=30)
        response.raise_for_status()
        data = response.json()

        if data.get("products") and len(data["products"]) > 0:
            # Get the first matching product
            product = data["products"][0]

            # Extract nutrition data
            nutriments = product.get("nutriments", {})

            nutrition_info = {
                "product_name": product.get("product_name", food_name),
                "calories": nutriments.get(
                    "energy-kcal_100g", nutriments.get("energy-kcal", "N/A")
                ),
                "proteins": nutriments.get(
                    "proteins_100g", nutriments.get("proteins", "N/A")
                ),
                "carbohydrates": nutriments.get(
                    "carbohydrates_100g", nutriments.get("carbohydrates", "N/A")
                ),
                "fats": nutriments.get("fat_100g", nutriments.get("fat", "N/A")),
                "sugars": nutriments.get(
                    "sugars_100g", nutriments.get("sugars", "N/A")
                ),
                "fiber": nutriments.get("fiber_100g", nutriments.get("fiber", "N/A")),
                "sodium": nutriments.get(
                    "sodium_100g", nutriments.get("sodium", "N/A")
                ),
                "serving_size": product.get("serving_size", "100g"),
                "image_url": product.get("image_url", None),
            }

            return nutrition_info
        else:
            # Return default nutrition structure if no product found
            return {
                "product_name": food_name,
                "calories": "N/A",
                "proteins": "N/A",
                "carbohydrates": "N/A",
                "fats": "N/A",
                "sugars": "N/A",
                "fiber": "N/A",
                "sodium": "N/A",
                "serving_size": "100g",
                "image_url": None,
                "note": "Nutrition data not found in Open Food Facts database",
            }

    except requests.exceptions.RequestException as e:
        raise HTTPException(
            status_code=500, detail=f"Error fetching nutrition data: {str(e)}"
        )


@app.get("/")
def read_root():
    """Health check endpoint"""
    return {
        "status": "healthy",
        "message": "Food Nutrition Analyzer API is running!",
        "endpoints": {"/analyze": "POST - Upload food image for analysis"},
    }


@app.post("/analyze")
async def analyze_food(file: UploadFile = File(...)):
    """
    Main endpoint to analyze food image.
    Returns food classification and nutrition information.
    """
    # Validate file type
    if not file.content_type.startswith("image/"):
        raise HTTPException(status_code=400, detail="File must be an image")

    try:
        # Read and open image
        contents = await file.read()
        image = Image.open(io.BytesIO(contents)).convert("RGB")

        # Step 1: Classify the food
        classification_result = classify_food_image(image)
        food_name = classification_result["food_name"]
        confidence = classification_result["confidence"]

        # Step 2: Get nutrition information
        nutrition_info = get_nutrition_info(food_name)

        # Combine results
        response = {
            "detected_food": food_name,
            "confidence_score": confidence,
            "nutrition": nutrition_info,
            "status": "success",
        }

        return response

    except Exception as e:
        print(f"Error processing image: {str(e)}")
        import traceback

        traceback.print_exc()
        raise HTTPException(status_code=500, detail=f"Error processing image: {str(e)}")


if __name__ == "__main__":
    import uvicorn

    uvicorn.run(app, host="0.0.0.0", port=8000)
