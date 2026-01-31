import { X } from "lucide-react";
import bgimage from "../../assets/bgimage.jpg";
import MiniChart from "./MiniChart";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
  Legend,
} from "recharts";

const PatientModal = ({ patient, onClose }) => {
  const chartData = [
    { name: "No Risk", Probability: (1 - patient.probability) * 100 },
    { name: "High Risk", Probability: patient.probability * 100 },
  ];

  const numericFields = [
    "Pregnancies","Glucose","BloodPressure","SkinThickness","Insulin",
    "BMI","DiabetesPedigreeFunction","Age","age","trestbps","chol",
    "thalach","oldpeak","ca",
  ];

  const createChartData = (formData) =>
    Object.entries(formData || {})
      .filter(([key, val]) => numericFields.includes(key) && val !== "")
      .map(([key, val]) => ({ name: key, value: parseFloat(val) }));

  const getColor = (key, value) => {
    let color = "#22c55e";

    if (patient.disease === "Diabetes") {
      if (key === "Glucose") return value > 160 ? "#ef4444" : value > 120 ? "#f97316" : "#22c55e";
      if (key === "BloodPressure") return value > 100 ? "#ef4444" : value > 80 ? "#f97316" : "#22c55e";
      if (key === "BMI") return value >= 30 ? "#ef4444" : value >= 25 ? "#f97316" : "#22c55e";
    }

    if (patient.disease.includes("Heart")) {
      if (key === "chol") return value > 240 ? "#ef4444" : value > 200 ? "#f97316" : "#22c55e";
      if (key === "trestbps") return value >= 140 ? "#ef4444" : value > 120 ? "#f97316" : "#22c55e";
      if (["age","Age"].includes(key)) return value > 60 ? "#ef4444" : value > 45 ? "#f97316" : "#22c55e";
    }

    return color;
  };

  return (
    <div
      className="fixed inset-0 flex justify-center items-center z-50 p-6 bg-black/40 backdrop-blur-sm bg-cover bg-center"
      style={{ backgroundImage: `url(${bgimage})` }}
    >
      <div className="bg-white/30 backdrop-blur-xl border border-white/40 shadow-2xl rounded-3xl max-w-6xl w-full p-8 relative space-y-10">

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-800 hover:text-red-500 transition"
        >
          <X size={26} />
        </button>

        {/* 🧠 + 📈 Two Column Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {/* 🧠 Prediction Confidence */}
          <div className="bg-white/60 backdrop-blur-lg shadow-md border border-gray-200 rounded-2xl p-6">
            <h2 className="text-xl font-semibold text-center text-gray-800 mb-4 flex justify-center gap-2">
              📊 Prediction Confidence
            </h2>

            <ResponsiveContainer width="100%" height={240}>
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#d1d5db" />
                <XAxis dataKey="name" tick={{ fill: "#374151", fontSize: 13 }} />
                <YAxis domain={[0, 100]} tick={{ fill: "#374151", fontSize: 13 }} />
                <Tooltip />
                <Legend />
                <Bar dataKey="Probability" radius={[8, 8, 0, 0]} barSize={50}>
                  {chartData.map((entry, index) => {
                    let color = entry.name === "High Risk"
                      ? entry.Probability > 60 ? "#dc2626" : "#f97316"
                      : "#22c55e";
                    return <Cell key={index} fill={color} />;
                  })}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* 📈 Individual Health Metrics (SCROLL ADDED) */}
          <div className="bg-white/60 backdrop-blur-lg shadow-md border border-gray-200 rounded-2xl p-6">
            <h3 className="text-xl font-semibold text-gray-800 mb-4 text-center">
              📈 Individual Health Metrics
            </h3>

            <div className="max-h-80 overflow-y-auto pr-2 custom-scroll grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {createChartData(patient.formData).map(({ name, value }, i) => (
                <MiniChart key={i} label={name} value={value} getColor={getColor} />
              ))}
            </div>
          </div>

        </div>

        {/* Patient Report */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 text-gray-900">
          <div className="space-y-2 text-lg">
            <h2 className="text-xl font-bold text-blue-700 mb-3">🩺 Patient Report</h2>
            <p><strong>Name:</strong> {patient.patient_name}</p>
            <p><strong>Mobile:</strong> {patient.mobile}</p>
            <p><strong>Address:</strong> {patient.address}</p>
            <p><strong>Disease:</strong> {patient.disease}</p>
            <p><strong>Prediction:</strong> {patient.prediction}</p>
            <p><strong>Probability:</strong> {(patient.probability * 100).toFixed(2)}%</p>
          </div>

          <div className="border-l pl-6">
            <p className="text-blue-700 font-semibold mb-3 text-right text-lg">🧾 Input Values</p>
            <div className="grid grid-cols-2 gap-2 text-sm text-right max-h-72 overflow-y-auto pr-2 custom-scroll">
              {Object.entries(patient.formData).map(([key, value]) => (
                <p key={key}><strong>{key}:</strong> {value}</p>
              ))}
            </div>
          </div>
        </div>

        {/* Close Button */}
        <div className="text-center">
          <button
            onClick={onClose}
            className="bg-blue-600 hover:bg-blue-700 transition px-6 py-2 rounded-xl text-white shadow-lg"
          >
            Close
          </button>
        </div>

      </div>
    </div>
  );
};

export default PatientModal;
