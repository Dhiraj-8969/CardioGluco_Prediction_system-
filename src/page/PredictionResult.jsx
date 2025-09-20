import { useLocation, useNavigate } from "react-router-dom";

const PredictionResult = () => {
  const location = useLocation();
  const navigate = useNavigate();

  // Example: location.state = { disease: "Diabetes", prediction: "High Risk", probability: 0.85 }
  const { disease, prediction, probability } = location.state || {
    disease: "Unknown",
    prediction: "No Data",
    probability: 0,
  };

  // Dynamic styling based on prediction
  const isRisk = prediction.toLowerCase().includes("risk");
  const bgColor = isRisk ? "bg-red-100" : "bg-green-100";
  const textColor = isRisk ? "text-red-600" : "text-green-600";
  const btnColor = isRisk
    ? "bg-red-500 hover:bg-red-600"
    : "bg-green-500 hover:bg-green-600";

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-gray-100 to-gray-200">
      <div className="bg-white shadow-2xl rounded-2xl p-8 w-full max-w-xl text-center">
        <h1 className="text-3xl font-bold text-gray-700 mb-6">
          {disease} Prediction Result
        </h1>

        <div className={`${bgColor} p-6 rounded-xl shadow-md`}>
          <h2 className={`text-2xl font-bold ${textColor}`}>
            {prediction === "No Risk" ? "✅ No Risk Detected" : "⚠️ High Risk Detected"}
          </h2>
          <p className="mt-3 text-gray-700">
            Model confidence: <span className="font-semibold">{(probability * 100).toFixed(2)}%</span>
          </p>
        </div>

        {/* Suggestions */}
        <div className="mt-6 text-left">
          <h3 className="text-lg font-semibold text-gray-700 mb-2">
            Health Suggestions:
          </h3>
          {isRisk ? (
            <ul className="list-disc list-inside text-gray-600 space-y-1">
              <li>Consult a doctor for further diagnosis.</li>
              <li>Maintain a healthy diet (low sugar, low fat).</li>
              <li>Exercise regularly (30 min daily walk).</li>
              <li>Monitor blood pressure and glucose levels.</li>
            </ul>
          ) : (
            <ul className="list-disc list-inside text-gray-600 space-y-1">
              <li>Continue your healthy lifestyle.</li>
              <li>Stay active and exercise regularly.</li>
              <li>Go for routine health check-ups.</li>
            </ul>
          )}
        </div>

        {/* Buttons */}
        <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
          <button
            onClick={() => navigate(-1)}
            className="bg-gray-500 hover:bg-gray-600 text-white py-2 px-6 rounded-xl transition"
          >
            🔙 Go Back
          </button>
          <button
            onClick={() => navigate("/")}
            className={`${btnColor} text-white py-2 px-6 rounded-xl transition`}
          >
            🏠 Home
          </button>
        </div>
      </div>
    </div>
  );
};

export default PredictionResult;
