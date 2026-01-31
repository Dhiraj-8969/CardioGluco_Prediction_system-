import { useNavigate } from "react-router-dom";
import axios from "axios";
import { useContext, useState } from "react";
import bgimage from "../assets/bgimage.jpg";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { AppContext } from "../context/AppContext";

const PredictionResult = () => {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(""); // ✅ You missed this state
  const navigate = useNavigate();
  const { patient, result, url, DiabetesFormData, HeartFormData} = useContext(AppContext);

  // 🧠 Dynamic styling
  const isRisk = result.prediction?.toLowerCase().includes("risk");
  const bgColor = isRisk ? "bg-red-100" : "bg-green-100";
  const textColor = isRisk ? "text-red-600" : "text-green-600";
  const btnColor = isRisk
    ? "bg-red-500 hover:bg-red-600"
    : "bg-green-500 hover:bg-green-600";

  // 📊 Chart data
  const chartData = [
    { name: "No Risk", Probability: (1 - result.probability) * 100 },
    { name: "High Risk", Probability: result.probability * 100 },
  ];

  // 📤 Send Report to Doctor
  const handleSendReport = async () => {
    setLoading(true);
    try {
      const res = await axios.post(`${url}/save-result`, {
        name: patient.name,
        mobile: patient.mobile,
        address: patient.address,
        disease: result.disease,
        prediction: result.prediction,
        probability: result.probability,
        formData: result.disease === "Diabetes" ? DiabetesFormData : HeartFormData,
      });

      setMessage(res.data.message || "Report sent successfully!");
    } catch (error) {
      console.error(error);
      setMessage("❌ Error sending report. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-cover bg-center px-4" style={{ backgroundImage: `url(${bgimage})` }}>
      <div className="bg-transparent shadow-2xl rounded-3xl p-10 w-full max-w-5xl grid grid-cols-1 md:grid-cols-2 gap-10 transition-all backdrop-blur-md">

        {/* 📊 Left Column — Graph */}
        <div className="bg-gradient-to-r from-blue-50 via-indigo-50 to-pink-50 p-6 rounded-2xl shadow-xl border border-gray-200 transition-transform transform hover:scale-[1.02] hover:shadow-2xl duration-300">
          <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center justify-center gap-4">
            <span className="text-blue-500">📊</span> Prediction Confidence
          </h2>
          <p className="text-gray-600 text-center mb-6">
            Model confidence levels (in %)
          </p>

          <div className="bg-white rounded-xl p-4 shadow-inner">
            <ResponsiveContainer width="100%" height={300}>
              <BarChart
                data={chartData}
                margin={{ top: 20, right: 30, left: 0, bottom: 10 }}
              >
                <defs>
                  <linearGradient id="barColor" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.9} />
                    <stop offset="95%" stopColor="#60a5fa" stopOpacity={0.6} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="name" tick={{ fill: "#4b5563", fontSize: 12 }} />
                <YAxis domain={[0, 100]} tick={{ fill: "#4b5563", fontSize: 12 }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#f9fafb",
                    borderRadius: "10px",
                    border: "1px solid #e5e7eb",
                  }}
                />
                <Legend />
                <Bar
                  dataKey="Probability"
                  fill="url(#barColor)"
                  barSize={45}
                  radius={[10, 10, 0, 0]}
                  animationDuration={1200}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* 🧠 Right Column — Prediction + Actions */}
        <div className="flex flex-col items-center justify-center text-center space-y-8">
          <h1 className="text-3xl font-bold text-gray-700">
            {result.disease} Prediction Result
          </h1>

          <div className={`${bgColor} p-6 rounded-xl shadow-md w-full`}>
            <h2 className={`text-2xl font-bold ${textColor}`}>
              {result.prediction === "No Risk"
                ? "✅ No Risk Detected"
                : "⚠️ High Risk Detected"}
            </h2>
            <p className="mt-3 text-gray-700">
              Model confidence:{" "}
              <span className="font-semibold">
                {(result.probability * 100).toFixed(2)}%
              </span>
            </p>
          </div>

          {/* 📤 Send Report */}
          <button
            onClick={handleSendReport}
            disabled={loading}
            className="bg-blue-500 hover:bg-blue-600 text-white py-2 px-6 rounded-xl transition shadow-md"
          >
            {loading ? "Sending..." : "📤 Send Report to Doctor"}
          </button>

          {/* ✅ Show Response Message */}
          {message && (
            <p className="text-sm text-gray-700 font-medium">{message}</p>
          )}

          {/* 🔘 Navigation Buttons */}
          <div className="flex flex-col sm:flex-row justify-center gap-4 w-full">
            <button
              onClick={() => navigate(-1)}
              className="bg-gray-500 hover:bg-gray-600 text-white py-2 px-6 rounded-xl transition w-full sm:w-auto"
            >
              🔙 Go Back
            </button>
            <button
              onClick={() => navigate("/")}
              className={`${btnColor} text-white py-2 px-6 rounded-xl transition w-full sm:w-auto`}
            >
              🏠 Home
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PredictionResult;
