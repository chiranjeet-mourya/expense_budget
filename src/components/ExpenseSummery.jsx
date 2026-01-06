import React from "react";
import { useExpenseContext } from "../context/ExpenseContext";
import {
  formatCurrency,
  getExpensesByCategory,
  getTotalExpenses,
} from "../utils/expense";
import { BiTrendingDown, BiTrendingUp, BiWallet } from "react-icons/bi";

const ExpenseSummery = () => {
  const { expenses = [] } = useExpenseContext();

  const totalExpenses = getTotalExpenses(expenses);
  const categoriesDate = getExpensesByCategory(expenses);

  let highestCategory = {
    name: "none",
    amount: 0,
  };

  Object.entries(categoriesDate).forEach(([category, amount]) => {
    if (amount > highestCategory.amount) {
      highestCategory = {
        name: category,
        amount: amount,
      };
    }
  });

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg">
          <div className="flex items-center space-x-4">
            <div className="bg-expense-light p-3 rounded-full">
              <BiWallet size={24} className="text-expense" />
            </div>
            <div>
              <h3 className="text-sm font-medium text-gray-500">
                Total Expenses
              </h3>
              <p className="text-2xl font-bold text-expense-dark">
                {formatCurrency(totalExpenses)}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg">
          <div className="flex items-center space-x-4">
            <div className="bg-red-100 p-3 rounded-full">
              <BiTrendingUp size={24} className="text-red-500" />
            </div>
            <div>
              <h3 className="text-sm font-medium text-gray-500">
                Highest Category
              </h3>
              <p className="text-2xl font-bold text-expense-dark">
                {highestCategory.name !== "none" ? (
                  <>
                  <span className="capitalize">{highestCategory.name}</span>
                  <span className="text-sm font-normal text-gray-500 ml-2">({formatCurrency(highestCategory.amount)})</span>
                  </>
                ):
                (
                  "None"
                )
                }
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg">
          <div className="flex items-center space-x-4">
            <div className="bg-green-100 p-3 rounded-full">
              <BiTrendingDown size={24} className="text-green-500" />
            </div>
            <div>
              <h3 className="text-sm font-medium text-gray-500">
                Total Entries
              </h3>
              <p className="text-2xl font-bold text-expense-dark">
                {expenses.length}
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ExpenseSummery;
