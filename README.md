# 🍕 Food Nutrition Analyzer

A full-stack web application that uses AI to identify food items from images and provides detailed nutritional information instantly.

![Food Nutrition Analyzer](https://img.shields.io/badge/React-18.2.0-blue) ![FastAPI](https://img.shields.io/badge/FastAPI-0.104.1-green) ![TypeScript](https://img.shields.io/badge/TypeScript-5.2.2-blue)

## 🌟 Features

- **AI-Powered Food Recognition** - Upload any food image and get instant identification using Hugging Face's food classification model
- **Detailed Nutrition Data** - Automatic fetching of calories, proteins, carbs, fats, sugars, fiber, and sodium from Open Food Facts API
- **Confidence Scoring** - See how confident the AI is about its food identification
- **Beautiful UI** - Modern, responsive design with soft colors and smooth animations
- **No Sign-up Required** - Instant analysis without any user registration or database storage
- **Mobile Friendly** - Works seamlessly on desktop and mobile devices

## 🧠 Tech Stack

### Frontend
- **React 18** with TypeScript
- **Vite** for fast development and building
- **TailwindCSS** for styling
- **shadcn/ui** components for modern UI
- **Lucide React** for beautiful icons
- **Axios** for API requests

### Backend
- **FastAPI** (Python web framework)
- **Hugging Face Transformers** - nateraw/food model for food classification
- **PyTorch** for running ML models
- **Pillow** for image processing
- **Open Food Facts API** for nutrition data

## 📁 Project Structure

```
ICEM-Mini_Project/
├── backend/
│   ├── main.py                 # FastAPI application
│   └── requirements.txt        # Python dependencies
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   └── ui/            # Reusable UI components
    │   ├── lib/
    │   │   └── utils.ts       # Utility functions
    │   ├── App.tsx            # Main React component
    │   ├── main.tsx           # Entry point
    │   └── index.css          # Global styles
    ├── package.json
    ├── vite.config.ts
    ├── tailwind.config.js
    └── tsconfig.json
```

## 🚀 Getting Started

### Prerequisites

- **Node.js** (v18 or higher)
- **Python** (v3.8 or higher)
- **npm** or **yarn**
- **pip** (Python package manager)

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Create a virtual environment (recommended):
```bash
python -m venv venv

# On Windows
venv\Scripts\activate

# On macOS/Linux
source venv/bin/activate
```

3. Install Python dependencies:
```bash
pip install -r requirements.txt
```

4. Start the FastAPI server:
```bash
python main.py
```

The backend API will be running at `http://localhost:8000`

**Note:** The first run will download the Hugging Face model (~500MB), which may take a few minutes.

### Frontend Setup

1. Open a new terminal and navigate to the frontend directory:
```bash
cd frontend
```

2. Install npm dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The frontend will be running at `http://localhost:3000`

## 🎯 Usage

1. **Open your browser** and go to `http://localhost:3000`

2. **Upload a food image** by clicking the "Choose Image" button

3. **Click "Analyze Food"** to process the image

4. **View the results:**
   - Detected food name with confidence score
   - Detailed nutritional breakdown including:
     - Calories
     - Proteins
     - Carbohydrates
     - Fats
     - Sugars
     - Fiber
     - Sodium

5. **Analyze another image** by clicking "Analyze Another Food Item"

## 🔌 API Endpoints

### GET `/`
Health check endpoint
```json
{
  "status": "healthy",
  "message": "Food Nutrition Analyzer API is running!"
}
```

### POST `/analyze`
Upload and analyze food image

**Request:**
- Method: `POST`
- Content-Type: `multipart/form-data`
- Body: `file` (image file)

**Response:**
```json
{
  "detected_food": "pizza",
  "confidence_score": 98.5,
  "nutrition": {
    "product_name": "Pizza",
    "calories": 266,
    "proteins": 11.4,
    "carbohydrates": 33.0,
    "fats": 9.8,
    "sugars": 3.6,
    "fiber": 2.3,
    "sodium": 0.6,
    "serving_size": "100g"
  },
  "status": "success"
}
```

## 🎨 UI Features

- **Gradient Background** - Beautiful multi-color gradient background
- **Drag & Drop Upload** - Easy image upload interface
- **Loading States** - Animated loading indicators during processing
- **Responsive Cards** - Information displayed in clean, shadowed cards
- **Color-Coded Nutrition** - Each nutrient has its own color theme
- **Mobile Optimized** - Fully responsive design for all screen sizes

## 🔧 Configuration

### Backend Configuration

Edit `backend/main.py` to change:
- Model name: `MODEL_NAME = "nateraw/food"`
- Server port: `uvicorn.run(app, host="0.0.0.0", port=8000)`
- CORS origins: Update `allow_origins` in CORS middleware

### Frontend Configuration

Edit `frontend/src/App.tsx` to change:
- API URL: `const API_BASE_URL = 'http://localhost:8000'`

## 📦 Building for Production

### Frontend Build

```bash
cd frontend
npm run build
```

The production-ready files will be in the `frontend/dist` directory.

### Backend Deployment

For production deployment:

1. Use a production ASGI server like **Gunicorn** with **Uvicorn workers**:
```bash
pip install gunicorn
gunicorn main:app -w 4 -k uvicorn.workers.UvicornWorker
```

2. Update CORS settings to allow only your frontend domain
3. Consider using environment variables for configuration

## 🧪 Testing

### Test the Backend

Visit `http://localhost:8000/docs` to access the interactive API documentation (Swagger UI)

### Test the Frontend

The app includes visual feedback for:
- Image upload success
- Loading states during analysis
- Error handling for failed requests
- Successful results display

## 🐛 Troubleshooting

**Issue:** Model download fails
- **Solution:** Ensure you have a stable internet connection. The first run downloads ~500MB of model data.

**Issue:** CORS errors in browser
- **Solution:** Make sure the backend is running on port 8000 and the CORS middleware is properly configured.

**Issue:** "Nutrition data not found" message
- **Solution:** This means the food item wasn't found in the Open Food Facts database. The AI detection still works, but nutrition info may not be available for all foods.

**Issue:** Image upload fails
- **Solution:** Ensure the image is a valid format (JPEG, PNG, etc.) and not too large (< 10MB recommended).

## 🤝 Contributing

This is a college project, but suggestions and improvements are welcome!

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📝 License

This project is created for educational purposes as part of a college AI + API integration project.

## 🙏 Acknowledgments

- **Hugging Face** - For providing the food classification model
- **Open Food Facts** - For the comprehensive nutrition database
- **shadcn/ui** - For the beautiful UI components
- **Vercel** - For TailwindCSS and modern web tools

## 📧 Contact

For questions or feedback about this project, please open an issue in the repository.

---

**Built with ❤️ for learning AI integration and full-stack development**
