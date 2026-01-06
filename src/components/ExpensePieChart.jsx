import React from "react";
import {
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

const CATEGORY_COLOR = {
  Food: "#6316F1",
  Transport: "#06B6D4",
  Entertaiment: "#A855F7",
  Utilities: "#14B8A6",
  Health: "#22C55E",
  Shopping: "#F97316",
  Other: "#64748B",
};

const ExpensePieChart = ({ data = [] }) => {
  if (data.length === 0) {
    return (
      <div className="text-center text-gray-500">
        No expenses data to display
      </div>
    );
  }

  const getColor = (name) => CATEGORY_COLOR[name] || "#8E9196";

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const { name, value } = payload[0].payload;
      const total = data.reduce((sum, item) => sum + item.value, 0);
      const percentage = ((value / total) * 100).toFixed(0);

      return (
        <div className="bg-white p-4 rounded-md shadow-md border border-gray-100">
          <p className="font-medium">{name}</p>
          <p className="text-lg">
            ₹{value.toFixed(2)}
            <span className="text-sm text-gray-500 ml-1">
              ({percentage}%)
            </span>
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <ResponsiveContainer width="100%" height={300}>
      <PieChart>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          outerRadius={90}
          dataKey="value"
          labelLine={false}
          animationDuration={700}
          animationEasing="ease-out"
        >
          {data.map((entry, index) => (
            <Cell
              key={`cell-${index}`}
              fill={getColor(entry.name)}
            />
          ))}
        </Pie>

        <Tooltip content={<CustomTooltip />} />

        <Legend
          layout="horizontal"
          verticalAlign="bottom"
          align="center"
          formatter={(value) => (
            <span className="text-sm font-medium text-gray-700">
              {value}
            </span>
          )}
        />
      </PieChart>
    </ResponsiveContainer>
  );
};

export default ExpensePieChart;
