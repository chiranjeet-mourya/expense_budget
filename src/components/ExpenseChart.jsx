import React, { useState } from "react";
import { useExpenseContext } from "../context/ExpenseContext";
import { getChartData, getExpensesByMonth } from "../utils/expense";
import { BiBarChart, BiPieChart } from "react-icons/bi";
import ExpensePieChart from "./ExpensePieChart";
import ExpenseBarChart from "./ExpenseBarChart";

const ExpenseChart = () => {
  const { expenses = [] } = useExpenseContext();

  const [chartType, setChartType] = useState("pie");

  const chartData = getChartData(expenses);
  const monthlyData = getExpensesByMonth(expenses);

  if (expenses.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6 text-center">
        <h2 className="text-2xl font-semibold text-expense-dark mb-4">
          Expenses Analytices
        </h2>
        <div className="flex justify-center mb-6 space-x-4">
          <button
            onClick={() => setChartType("pie")}
            className={`flex items-center px-4 py-2 rounded-md transition-all cursor-pointer ${
              chartType === "pie"
                ? "bg-expense text-white"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
          >
            <BiPieChart size={20} className="mr-2" />
            <span>Pie Chart</span>
          </button>

          <button
            onClick={() => setChartType("bar")}
            className={`flex items-center px-4 py-2 rounded-md transition-all cursor-pointer ${
              chartType === "bar"
                ? "bg-expense text-white"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
          >
            <BiBarChart size={20} className="mr-2" />
            <span>Bar Chart</span>
          </button>
        </div>
        <p className="text-gray-500">Add some expenses to see your spending Analytices</p>
      </div>
    );
  }

  return (
    <>
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-semibold text-expense-dark mb-4">
          Expenses Analytices
        </h2>

        <div className="flex justify-center mb-6 space-x-4">
          <button
            onClick={() => setChartType("pie")}
            className={`flex items-center px-4 py-2 rounded-md transition-all cursor-pointer ${
              chartType === "pie"
                ? "bg-expense text-white"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
          >
            <BiPieChart size={20} className="mr-2" />
            <span>Pie Chart</span>
          </button>

          <button
            onClick={() => setChartType("bar")}
            className={`flex items-center px-4 py-2 rounded-md transition-all cursor-pointer ${
              chartType === "bar"
                ? "bg-expense text-white"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
          >
            <BiBarChart size={20} className="mr-2" />
            <span>Bar Chart</span>
          </button>
        </div>

        <div>
          {chartType === "pie" ? (
            <ExpensePieChart data={chartData} />
          ) : (
            <ExpenseBarChart data={monthlyData} />
          )}
        </div>
      </div>
    </>
  );
};

export default ExpenseChart;
