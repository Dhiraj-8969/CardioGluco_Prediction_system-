const PatientTable = ({ loading, reports, onSelect }) => {
  return (
    <div className="overflow-x-auto">
      {loading ? (
        <div className="text-center py-10 text-gray-600">Loading reports...</div>
      ) : reports.length === 0 ? (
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
            {reports
              .slice()
              .reverse()
              .map((data, i) => (
                <tr
                  key={i}
                  onClick={() => onSelect(data)}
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
                  <td className="p-3">{data.probability ? `${data.probability}%` : "N/A"}</td>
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
  );
};

export default PatientTable;
