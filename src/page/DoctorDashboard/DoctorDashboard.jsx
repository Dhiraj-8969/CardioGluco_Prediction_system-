import { useContext, useEffect, useState } from "react";
import axios from "axios";
import { Search } from "lucide-react";
import { AppContext } from "../../context/AppContext";
import PatientTable from "./PatientTable";
import PatientModal from "./PatientModal";
import bgimage from "../../assets/bgimage.jpg";

const DoctorDashboard = () => {
  const [reports, setReports] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [selectedPatient, setSelectedPatient] = useState(null);
  const { url } = useContext(AppContext);

  // ✅ Fetch reports from backend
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

  return (
    <div className="min-h-screen bg-cover bg-center p-8" style={{ backgroundImage: `url(${bgimage})` }}>
      <div className="max-w-6xl mx-auto bg-transparent rounded-3xl shadow-2xl p-8 relative backdrop-blur-sm">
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

        {/* 📋 Table */}
        <PatientTable
          loading={loading}
          reports={filteredReports}
          onSelect={setSelectedPatient}
        />
      </div>

      {/* 🧾 Modal */}
      {selectedPatient && (
        <PatientModal
          patient={selectedPatient}
          onClose={() => setSelectedPatient(null)}
        />
      )}
    </div>
  );
};

export default DoctorDashboard;
