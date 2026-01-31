import {
  BarChart,
  Bar,
  XAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";

const MiniChart = ({ label, value, getColor }) => {
  const data = [{ name: label, value }];

  return (
    <div className="p-3 bg-white rounded-xl shadow-md border border-gray-200">
      <h4 className="text-center font-semibold mb-2 text-gray-700">{label}</h4>

      <ResponsiveContainer width="100%" height={120}>
        <BarChart data={data}>
          <XAxis dataKey="name" hide />
          <Tooltip />
          <Bar dataKey="value" barSize={45} radius={[10, 10, 0, 0]}>
            <Cell fill={getColor(label, value)} />
          </Bar>
        </BarChart>
      </ResponsiveContainer>

      <p
        className="text-center font-bold mt-1"
        style={{ color: getColor(label, value) }}
      >
        {value}
      </p>
    </div>
  );
};

export default MiniChart;
