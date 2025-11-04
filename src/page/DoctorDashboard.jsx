import { useContext, useEffect, useState } from "react";
import axios from "axios";
import { Search } from "lucide-react";
import { AppContext } from "../context/AppContext";

const DoctorDashboard = () => {
  const [reports, setReports] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const { url } = useContext(AppContext);

  // ✅ Fetch all reports from backend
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

  // ✅ Filter reports by patient name or disease
  const filteredReports = reports.filter((r) =>
    Object.values(r).some((value) =>
      String(value).toLowerCase().includes(search.toLowerCase())
    )
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100 p-8">
      <div className="max-w-6xl mx-auto bg-white rounded-3xl shadow-2xl p-8">
        <h1 className="text-3xl font-extrabold text-gray-800 mb-6 text-center">
          🩺 Doctor Dashboard
        </h1>

        {/* 🔍 Search Bar */}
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
                  <th className="p-3">Date</th>
                </tr>
              </thead>
              <tbody>
                {filteredReports.slice(0, 5).reverse().map((data, i) => (
                  <tr
                    key={i}
                    className={`border-b hover:bg-blue-50 transition ${i % 2 === 0 ? "bg-gray-50" : "bg-white"
                      }`}
                  >
                    <td className="p-3 font-semibold text-gray-600">{i + 1}</td>
                    <td className="p-3">{data.patient_name || "N/A"}</td>
                    <td className="p-3">{data.mobile || "N/A"}</td>
                    <td className="p-3">{data.address || "N/A"}</td>
                    <td className="p-3 font-semibold text-blue-700">{data.disease || "N/A"}</td>
                    <td className="p-3">{data.prediction || "N/A"}</td>
                    <td className="p-3">{data.probability ? `${data.probability}%` : "N/A"}</td>
                    <td className="p-3 text-sm text-gray-600">
                      {data.timestamp ? new Date(data.timestamp).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short", }) : "N/A"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
};

export default DoctorDashboard;