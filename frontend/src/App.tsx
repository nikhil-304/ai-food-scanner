import { useState, useRef } from "react";
import axios from "axios";
import {
  Upload,
  Loader2,
  Apple,
  Flame,
  Beef,
  Wheat,
  Droplet,
  Heart,
  Sparkles,
  Zap,
  Shield,
  ChevronDown,
  Camera,
  BarChart3,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid } from "recharts";
import Navbar from "@/components/Navbar";
import "./App.css";

interface NutritionInfo {
  product_name: string;
  calories: number | string;
  proteins: number | string;
  carbohydrates: number | string;
  fats: number | string;
  sugars: number | string;
  fiber: number | string;
  sodium: number | string;
  serving_size: string;
  image_url?: string | null;
  note?: string;
}

interface AnalysisResult {
  detected_food: string;
  confidence_score: number;
  nutrition: NutritionInfo;
  status: string;
}

const API_BASE_URL = "http://localhost:8000";

function App() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const analyzerRef = useRef<HTMLDivElement>(null);

  const chartConfig = {
    value: {
      label: "Amount (g)",
      color: "hsl(var(--chart-1))",
    },
  };

  const handleImageSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      const reader = new FileReader();
      reader.onload = (e) => {
        setSelectedImage(e.target?.result as string);
        setResult(null);
        setError(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAnalyze = async () => {
    console.log("Analyze button clicked");
    if (!selectedFile) {
      console.log("No file selected");
      return;
    }

    setIsLoading(true);
    setError(null);

    const formData = new FormData();
    formData.append("file", selectedFile);
    console.log("File selected:", selectedFile.name);
    console.log("Sending request to", `${API_BASE_URL}/analyze`);

    try {
      const response = await axios.post<AnalysisResult>(
        `${API_BASE_URL}/analyze`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );
      console.log("Response received:", response.data);
      setResult(response.data);
    } catch (err) {
      console.log("Error in request:", err);
      setError("Failed to analyze image. Please try again.");
      console.error("Error analyzing image:", err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleReset = () => {
    setSelectedImage(null);
    setSelectedFile(null);
    setResult(null);
    setError(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const scrollToAnalyzer = () => {
    analyzerRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const formatValue = (value: number | string): string => {
    if (value === "N/A" || value === null || value === undefined) return "N/A";
    if (typeof value === "number") return value.toFixed(1);
    return value.toString();
  };

  return (
    <>
      <Navbar onScrollToAnalyzer={scrollToAnalyzer} />
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-purple-50 pt-[100px]">
        {/* Hero Section */}
        <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
          {/* Decorative background elements */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute -top-40 -right-40 w-80 h-80 bg-green-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
            <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>
          </div>

          <div className="relative z-10 max-w-6xl mx-auto text-center">
            {/* Logo/Icon */}
            <div className="flex justify-center mb-8">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-green-400 to-blue-500 rounded-full blur-2xl opacity-50"></div>
                <div className="relative bg-white rounded-full p-6 shadow-2xl">
                  <Apple className="text-green-600" size={64} />
                </div>
              </div>
            </div>

            {/* Hero Text */}
            <h1 className="text-6xl md:text-7xl font-bold text-gray-900 mb-6 leading-tight">
              Know What You
              <span className="bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
                {" "}
                Eat
              </span>
            </h1>

            <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Upload any food photo and instantly discover its complete
              nutritional breakdown — powered by AI
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
              <Button
                onClick={scrollToAnalyzer}
                className="text-lg px-8 py-4 bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 shadow-lg hover:shadow-xl transition-all"
              >
                <Sparkles className="mr-2" size={24} />
                Try It Now
              </Button>
              <Button
                onClick={scrollToAnalyzer}
                variant="outline"
                className="text-lg px-8 py-4 border-2 hover:bg-white/50"
              >
                <ChevronDown className="mr-2" size={24} />
                Learn More
              </Button>
            </div>

            {/* Features Grid */}
            <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              <Card className="border-2 hover:shadow-xl transition-all bg-white/80 backdrop-blur-sm">
                <CardContent className="p-6 text-center">
                  <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Camera className="text-green-600" size={32} />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">
                    AI-Powered Recognition
                  </h3>
                  <p className="text-gray-600">
                    Advanced Hugging Face models identify 101 different food
                    items with high accuracy
                  </p>
                </CardContent>
              </Card>

              <Card className="border-2 hover:shadow-xl transition-all bg-white/80 backdrop-blur-sm">
                <CardContent className="p-6 text-center">
                  <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Zap className="text-blue-600" size={32} />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">
                    Instant Results
                  </h3>
                  <p className="text-gray-600">
                    Get complete nutritional data in seconds — no waiting, no
                    sign-up required
                  </p>
                </CardContent>
              </Card>

              <Card className="border-2 hover:shadow-xl transition-all bg-white/80 backdrop-blur-sm">
                <CardContent className="p-6 text-center">
                  <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <BarChart3 className="text-purple-600" size={32} />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">
                    Detailed Breakdown
                  </h3>
                  <p className="text-gray-600">
                    Calories, proteins, carbs, fats, sugars, fiber — all the
                    info you need
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Scroll Indicator */}
            <div className="mt-16 animate-bounce">
              <ChevronDown className="mx-auto text-gray-400" size={32} />
            </div>
          </div>
        </div>

        {/* Analyzer Section */}
        <div ref={analyzerRef} className="py-20 px-4 bg-white">
          <div className="max-w-4xl mx-auto">
            {/* Section Header */}
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
                Analyze Your Food
              </h2>
              <p className="text-lg text-gray-600">
                Upload a photo and let AI do the rest
              </p>
            </div>

            {/* Upload Section */}
            {!selectedImage && (
              <Card className="mb-8 border-2 border-dashed border-gray-300 hover:border-green-500 transition-colors shadow-lg">
                <CardContent className="p-12">
                  <div className="text-center">
                    <input
                      type="file"
                      ref={fileInputRef}
                      onChange={handleImageSelect}
                      accept="image/*"
                      className="hidden"
                    />
                    <div className="bg-gradient-to-br from-green-100 to-blue-100 w-32 h-32 rounded-full flex items-center justify-center mx-auto mb-6">
                      <Upload className="text-green-600" size={64} />
                    </div>
                    <h3 className="text-2xl font-semibold text-gray-700 mb-3">
                      Upload Food Image
                    </h3>
                    <p className="text-gray-500 mb-8 max-w-md mx-auto">
                      Take a photo or choose from your gallery. We support
                      pizza, burgers, salads, desserts, and much more!
                    </p>
                    <Button
                      onClick={handleUploadClick}
                      className="bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700"
                    >
                      <Upload className="mr-2" size={20} />
                      Choose Image
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Image Preview and Analysis */}
            {selectedImage && (
              <Card className="mb-8 shadow-xl">
                <CardContent className="p-6">
                  <div className="flex flex-col md:flex-row gap-6 items-center">
                    <div className="w-full md:w-1/2">
                      <img
                        src={selectedImage}
                        alt="Selected food"
                        className="w-full h-64 object-cover rounded-lg shadow-md"
                      />
                    </div>
                    <div className="w-full md:w-1/2 text-center md:text-left">
                      <h3 className="text-2xl font-semibold text-gray-700 mb-4">
                        Ready to analyze!
                      </h3>
                      <p className="text-gray-600 mb-6">
                        Click the button below to identify the food and get its
                        nutritional information
                      </p>
                      <div className="flex gap-3 flex-wrap justify-center md:justify-start">
                        <Button
                          onClick={handleAnalyze}
                          disabled={isLoading}
                          className="bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700"
                        >
                          {isLoading ? (
                            <>
                              <Loader2
                                className="mr-2 animate-spin"
                                size={20}
                              />
                              Analyzing...
                            </>
                          ) : (
                            <>
                              <Sparkles className="mr-2" size={20} />
                              Analyze Food
                            </>
                          )}
                        </Button>
                        <Button
                          onClick={handleReset}
                          variant="outline"
                          disabled={isLoading}
                        >
                          Upload New Image
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Error Message */}
            {error && (
              <Card className="mb-8 border-red-300 bg-red-50 shadow-lg">
                <CardContent className="p-6">
                  <p className="text-red-600 text-center font-medium">
                    {error}
                  </p>
                </CardContent>
              </Card>
            )}

            {/* Results */}
            {result && (
              <div className="space-y-6">
                {/* Detection Result */}
                <Card className="border-green-200 bg-gradient-to-br from-green-50 to-blue-50 shadow-xl">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-2xl">
                      <Apple className="text-green-600" />
                      Detected Food
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex justify-between items-center">
                      <div>
                        <h2 className="text-4xl font-bold text-gray-800 capitalize mb-2">
                          {result.detected_food.replace(/_/g, " ")}
                        </h2>
                        <p className="text-gray-600 text-lg">
                          {result.nutrition.product_name !==
                            result.detected_food &&
                            result.nutrition.product_name}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-gray-500 mb-1">Confidence</p>
                        <div className="flex items-center gap-2">
                          <Shield className="text-green-600" size={24} />
                          <p className="text-3xl font-bold text-green-600">
                            {result.confidence_score.toFixed(1)}%
                          </p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Nutrition Information */}
                <Card className="shadow-xl">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-2xl">
                      <Heart className="text-red-500" />
                      Nutritional Information
                      <span className="text-sm font-normal text-gray-500 ml-2">
                        (per {result.nutrition.serving_size})
                      </span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                      {/* Calories */}
                      <div className="flex flex-col items-center p-6 bg-gradient-to-br from-orange-50 to-orange-100 rounded-xl shadow-md hover:shadow-lg transition-shadow">
                        <Flame className="text-orange-500 mb-3" size={40} />
                        <p className="text-sm text-gray-600 mb-1 font-medium">
                          Calories
                        </p>
                        <p className="text-3xl font-bold text-gray-800">
                          {formatValue(result.nutrition.calories)}
                        </p>
                        <p className="text-xs text-gray-500 mt-1">kcal</p>
                      </div>

                      {/* Proteins */}
                      <div className="flex flex-col items-center p-6 bg-gradient-to-br from-red-50 to-red-100 rounded-xl shadow-md hover:shadow-lg transition-shadow">
                        <Beef className="text-red-500 mb-3" size={40} />
                        <p className="text-sm text-gray-600 mb-1 font-medium">
                          Protein
                        </p>
                        <p className="text-3xl font-bold text-gray-800">
                          {formatValue(result.nutrition.proteins)}
                        </p>
                        <p className="text-xs text-gray-500 mt-1">g</p>
                      </div>

                      {/* Carbs */}
                      <div className="flex flex-col items-center p-6 bg-gradient-to-br from-yellow-50 to-yellow-100 rounded-xl shadow-md hover:shadow-lg transition-shadow">
                        <Wheat className="text-yellow-600 mb-3" size={40} />
                        <p className="text-sm text-gray-600 mb-1 font-medium">
                          Carbs
                        </p>
                        <p className="text-3xl font-bold text-gray-800">
                          {formatValue(result.nutrition.carbohydrates)}
                        </p>
                        <p className="text-xs text-gray-500 mt-1">g</p>
                      </div>

                      {/* Fats */}
                      <div className="flex flex-col items-center p-6 bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl shadow-md hover:shadow-lg transition-shadow">
                        <Droplet className="text-purple-500 mb-3" size={40} />
                        <p className="text-sm text-gray-600 mb-1 font-medium">
                          Fats
                        </p>
                        <p className="text-3xl font-bold text-gray-800">
                          {formatValue(result.nutrition.fats)}
                        </p>
                        <p className="text-xs text-gray-500 mt-1">g</p>
                      </div>

                      {/* Sugars */}
                      <div className="flex flex-col items-center p-6 bg-gradient-to-br from-pink-50 to-pink-100 rounded-xl shadow-md hover:shadow-lg transition-shadow">
                        <Apple className="text-pink-500 mb-3" size={40} />
                        <p className="text-sm text-gray-600 mb-1 font-medium">
                          Sugars
                        </p>
                        <p className="text-3xl font-bold text-gray-800">
                          {formatValue(result.nutrition.sugars)}
                        </p>
                        <p className="text-xs text-gray-500 mt-1">g</p>
                      </div>

                      {/* Fiber */}
                      <div className="flex flex-col items-center p-6 bg-gradient-to-br from-green-50 to-green-100 rounded-xl shadow-md hover:shadow-lg transition-shadow">
                        <Wheat className="text-green-600 mb-3" size={40} />
                        <p className="text-sm text-gray-600 mb-1 font-medium">
                          Fiber
                        </p>
                        <p className="text-3xl font-bold text-gray-800">
                          {formatValue(result.nutrition.fiber)}
                        </p>
                        <p className="text-xs text-gray-500 mt-1">g</p>
                      </div>
                    </div>

                    {result.nutrition.note && (
                      <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
                        <p className="text-sm text-blue-800">
                          ℹ️ {result.nutrition.note}
                        </p>
                      </div>
                    )}
                  </CardContent>
                </Card>

                {/* Nutrition Chart */}
                <Card className="shadow-xl">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-2xl">
                      <BarChart3 className="text-blue-600" />
                      Nutritional Breakdown Chart
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ChartContainer config={chartConfig} className="h-[300px]">
                      <BarChart
                        data={[
                          {
                            nutrient: "Proteins",
                            value:
                              result.nutrition.proteins !== "N/A"
                                ? parseFloat(
                                    result.nutrition.proteins as string
                                  ) || 0
                                : 0,
                          },
                          {
                            nutrient: "Carbs",
                            value:
                              result.nutrition.carbohydrates !== "N/A"
                                ? parseFloat(
                                    result.nutrition.carbohydrates as string
                                  ) || 0
                                : 0,
                          },
                          {
                            nutrient: "Fats",
                            value:
                              result.nutrition.fats !== "N/A"
                                ? parseFloat(result.nutrition.fats as string) ||
                                  0
                                : 0,
                          },
                          {
                            nutrient: "Sugars",
                            value:
                              result.nutrition.sugars !== "N/A"
                                ? parseFloat(
                                    result.nutrition.sugars as string
                                  ) || 0
                                : 0,
                          },
                          {
                            nutrient: "Fiber",
                            value:
                              result.nutrition.fiber !== "N/A"
                                ? parseFloat(
                                    result.nutrition.fiber as string
                                  ) || 0
                                : 0,
                          },
                        ]}
                      >
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="nutrient" />
                        <YAxis />
                        <ChartTooltip content={<ChartTooltipContent />} />
                        <Bar dataKey="value" fill="hsl(var(--chart-1))" />
                      </BarChart>
                    </ChartContainer>
                  </CardContent>
                </Card>

                {/* Analyze Another Button */}
                <div className="text-center pt-6">
                  <Button
                    onClick={handleReset}
                    variant="outline"
                    className="border-2"
                  >
                    <Upload className="mr-2" size={20} />
                    Analyze Another Food Item
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <footer className="bg-gradient-to-br from-green-50 via-blue-50 to-purple-50 text-gray-900 py-12 px-4 border-t border-gray-200">
          <div className="max-w-6xl mx-auto text-center">
            <div className="flex justify-center items-center gap-2 mb-4">
              <Apple className="text-green-600" size={32} />
              <h3 className="text-2xl font-bold">Food Nutrition Analyzer</h3>
            </div>
            <p className="text-gray-600 mb-6">
              AI-powered food recognition and nutrition analysis
            </p>
            <div className="flex justify-center gap-6 text-sm text-gray-700">
              <span className="flex items-center gap-1">
                <Sparkles size={16} /> Powered by Hugging Face
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <Heart size={16} /> Open Food Facts API
              </span>
            </div>
            <p className="text-gray-800 mt-6 text-sm">
              Built for learning • AI + API Integration Project
            </p>
          </div>
        </footer>
      </div>
    </>
  );
}

export default App;
