import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

// Generate dummy sales data for 30 days
const data = Array.from({ length: 30 }, (_, i) => ({
  day: `Day ${i + 1}`,
  sales: Math.floor(Math.random() * 500) + 100,
}));

const Chart = () => (
  <div className="w-full mx-3 md:mx-auto md:w-[800px] h-72">
    <ResponsiveContainer width="100%" height="100%">
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="day" />
        <YAxis />
        <Tooltip />
        <Line
          type="monotone"
          dataKey="sales"
          stroke="#8884d8"
          strokeWidth={3}
        />
      </LineChart>
    </ResponsiveContainer>
  </div>
);

export default Chart;
