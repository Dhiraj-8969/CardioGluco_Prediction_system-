import { useContext, useEffect, useState } from "react";
import axios from "axios";
import { Search, X } from "lucide-react";
import { AppContext } from "../context/AppContext";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const DoctorDashboard = () => {
  const [reports, setReports] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [selectedPatient, setSelectedPatient] = useState(null);
  const { url } = useContext(AppContext);

  // ✅ Fetch reports
  const fetchReports = async () => {
    setLoading(true);
    try {
      const res = await axios.get(`${url}/patients`);
      setReports(res.data || []);
    } catch (err) {
      console.error("Error fetching reports:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReports();
  }, []);

  // ✅ Filter reports
  const filteredReports = reports.filter((r) =>
    Object.values(r).some((value) =>
      String(value).toLowerCase().includes(search.toLowerCase())
    )
  );

  // ✅ Convert formData to chart data
  const createChartData = (formData) => {
    if (!formData) return [];
    return Object.entries(formData)
      .filter(([key, val]) => val !== "" && !isNaN(val))
      .map(([key, val]) => ({
        name: key,
        value: parseFloat(val),
      }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100 p-8">
      <div className="max-w-6xl mx-auto bg-white rounded-3xl shadow-2xl p-8 relative">
        <h1 className="text-3xl font-extrabold text-gray-800 mb-6 text-center">
          🩺 Doctor Dashboard
        </h1>

        {/* 🔍 Search */}
        <div className="flex items-center bg-gray-100 rounded-full px-4 py-2 mb-6 shadow-sm">
          <Search className="text-gray-500 mr-2" size={20} />
          <input
            type="text"
            placeholder="Search by patient name, mobile, or disease..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="bg-transparent flex-1 outline-none text-gray-700"
          />
          <button
            onClick={fetchReports}
            className="ml-3 bg-blue-500 text-white px-4 py-1.5 rounded-full hover:bg-blue-600 transition duration-300"
          >
            Refresh
          </button>
        </div>

        {/* 📊 Reports Table */}
        <div className="overflow-x-auto">
          {loading ? (
            <div className="text-center py-10 text-gray-600">Loading reports...</div>
          ) : filteredReports.length === 0 ? (
            <div className="text-center py-10 text-gray-600">No reports found.</div>
          ) : (
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-blue-500 text-white text-left">
                  <th className="p-3 rounded-tl-xl">#</th>
                  <th className="p-3">Patient Name</th>
                  <th className="p-3">Mobile</th>
                  <th className="p-3">Address</th>
                  <th className="p-3">Disease</th>
                  <th className="p-3">Prediction</th>
                  <th className="p-3">Probability (%)</th>
                  <th className="p-3 rounded-tr-xl">Date</th>
                </tr>
              </thead>
              <tbody>
                {filteredReports
                  .slice()
                  .reverse()
                  .map((data, i) => (
                    <tr
                      key={i}
                      onClick={() => setSelectedPatient(data)}
                      className={`cursor-pointer border-b hover:bg-blue-50 transition ${
                        i % 2 === 0 ? "bg-gray-50" : "bg-white"
                      }`}
                    >
                      <td className="p-3 font-semibold text-gray-600">{i + 1}</td>
                      <td className="p-3">{data.patient_name || "N/A"}</td>
                      <td className="p-3">{data.mobile || "N/A"}</td>
                      <td className="p-3">{data.address || "N/A"}</td>
                      <td className="p-3 font-semibold text-blue-700">{data.disease || "N/A"}</td>
                      <td className="p-3">{data.prediction || "N/A"}</td>
                      <td className="p-3">
                        {data.probability ? `${data.probability}%` : "N/A"}
                      </td>
                      <td className="p-3 text-sm text-gray-600">
                        {data.timestamp
                          ? new Date(data.timestamp).toLocaleString("en-IN", {
                              dateStyle: "medium",
                              timeStyle: "short",
                            })
                          : "N/A"}
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {/* 🧾 Patient Detail Modal (2-column layout) */}
      {selectedPatient && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-5xl w-full p-8 relative animate-fadeIn grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* Close Button */}
            <button
              onClick={() => setSelectedPatient(null)}
              className="absolute top-4 right-4 text-gray-600 hover:text-red-500 transition"
            >
              <X size={24} />
            </button>

            {/* 📊 Left Side — Graph */}
            <div className="bg-gradient-to-r from-blue-50 via-indigo-50 to-pink-50 p-4 rounded-xl shadow-inner">
              <h3 className="text-xl font-semibold text-gray-800 mb-4 text-center">
                📊 Patient Health Indicators
              </h3>

              {selectedPatient.formData ? (
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart
                    data={createChartData(selectedPatient.formData)}
                    margin={{ top: 10, right: 20, left: 0, bottom: 5 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis dataKey="name" tick={{ fill: "#4b5563", fontSize: 12 }} />
                    <YAxis tick={{ fill: "#4b5563", fontSize: 12 }} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#f9fafb",
                        borderRadius: "10px",
                        border: "1px solid #e5e7eb",
                      }}
                    />
                    <Bar
                      dataKey="value"
                      fill="url(#barColor)"
                      barSize={40}
                      radius={[10, 10, 0, 0]}
                    />
                    <defs>
                      <linearGradient id="barColor" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.9} />
                        <stop offset="95%" stopColor="#60a5fa" stopOpacity={0.6} />
                      </linearGradient>
                    </defs>
                  </BarChart>
                </ResponsiveContainer>
              ) : (
                <p className="text-gray-500 text-center mt-10">
                  No health indicators available.
                </p>
              )}
            </div>

            {/* 🧾 Right Side — Patient Info */}
            <div className="space-y-3 text-gray-700">
              <h2 className="text-2xl font-bold text-blue-600 mb-4 text-center">
                🩺 Patient Report
              </h2>
              <p><strong>👤 Name:</strong> {selectedPatient.patient_name || "N/A"}</p>
              <p><strong>📱 Mobile:</strong> {selectedPatient.mobile || "N/A"}</p>
              <p><strong>🏠 Address:</strong> {selectedPatient.address || "N/A"}</p>
              <p><strong>🧬 Disease:</strong> {selectedPatient.disease || "N/A"}</p>
              <p><strong>🔍 Prediction:</strong> {selectedPatient.prediction || "N/A"}</p>
              <p>
                <strong>📈 Probability:</strong>{" "}
                {selectedPatient.probability ? `${selectedPatient.probability}%` : "N/A"}
              </p>
              <p>
                <strong>🕒 Date:</strong>{" "}
                {selectedPatient.timestamp
                  ? new Date(selectedPatient.timestamp).toLocaleString("en-IN", {
                      dateStyle: "medium",
                      timeStyle: "short",
                    })
                  : "N/A"}
              </p>

              <div className="mt-6 text-center">
                <button
                  onClick={() => setSelectedPatient(null)}
                  className="bg-blue-500 text-white px-6 py-2 rounded-xl hover:bg-blue-600 transition"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DoctorDashboard;
