import React, { useState } from 'react'
import { useExpenseContext } from '../context/ExpenseContext';
import toast from 'react-hot-toast';
import { formatCurrency, formateDate, getCategoryTextColor } from '../utils/expense';
import { TbTrash } from 'react-icons/tb';
import { BsEye } from 'react-icons/bs';

const ExpenseList = () => {

    const { expenses, deletExpense } = useExpenseContext();
    const [categoryFiltert, setcategoryFilter] = useState("all");
    const [selectedExpense, setSelectedExpense] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);



    const categoryOption = [
        { value: "food", label: "Food & Dining" },
        { value: "transport", label: "Transportation" },
        { value: "entertaiment", label: "Entertaiment" },
        { value: "shopping", label: "Shopping" },
        { value: "utilities", label: "Utilities" },
        { value: "health", label: "Health & Medical" },
        { value: "other", label: "Other" },
    ];

    const filterExpenses = expenses.filter((expense) => categoryFiltert === "all" || expense.category === categoryFiltert);

    const shortedExpenses = [...filterExpenses].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

    const handleDeleted = (id) => {
        deletExpense(id);
        toast.success("Expenses deleted successfully");
    }

    return (
        <>
            <div className='w-full'>
                <div className='flex justify-between items-center mb-4'>
                    <h2 className='text-2xl font-semibold text-expense-dark'>Expense History</h2>
                    <select value={categoryFiltert} onChange={(e) => setcategoryFilter(e.target.value)} className='px-3 py-1 border rounded-md bg-white border-gray-300 focus:outline-none focus:ring-2 focus:ring-expense-light focus:border-transparent'>
                        {categoryOption.map((option) => (
                            <option value={option.value} key={option.value}>{option.label}</option>
                        ))}
                    </select>
                </div>

                {
                    shortedExpenses.length === 0 ? (
                        <div className='bg-white rounded-lg shadow-sm p-8 text-center text-gray-500'>
                            <p>No expenses found</p>
                            {
                                categoryFiltert !== "all" && (
                                    <p>Try changing the category filter or add new expenses.</p>
                                )
                            }
                        </div>
                    ) : (
                        <div className='bg-white rounded-lg shadow-sm overflow-hidden'>
                            <div className='overflow-x-auto'>
                                <table className='min-w-full divide-y divide-gray-200'>
                                    <thead className='bg-gray-50'>
                                        <tr>
                                            <th scope='col' className='px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider'>Date</th>
                                            <th scope='col' className='px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider'>Description</th>
                                            <th scope='col' className='px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider'>Category</th>
                                            <th scope='col' className='px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider'>Amount</th>
                                            <th scope='col' className='px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider'>Action</th>
                                        </tr>
                                    </thead>
                                    <tbody className='bg-white divide-y divide-gray-200'>
                                        {
                                            shortedExpenses.map((expense) => (
                                                <tr key={expense.id} className='hover:bg-gray-50 transition-colors'>
                                                    <td className='px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900'>{formateDate(expense.date)}</td>
                                                    <td className='px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900'>{expense.description}</td>
                                                    <td className='px-6 py-4 whitespace-nowrap text-sm'>
                                                        <span className={`${getCategoryTextColor(expense.category)} font-medium`}>{expense.category.charAt(0).toUpperCase() + expense.category.slice(1)}</span>
                                                    </td>
                                                    <td className='px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900'>{formatCurrency(expense.amount)}</td>
                                                    <td className='px-4 py-4 whitespace-nowrap space-x-3'>
                                                        <button
                                                            onClick={() => {
                                                                const confirmDelete = window.confirm("Kya aap sure ho ki delete karna hai?");
                                                                if (confirmDelete) {
                                                                    handleDeleted(expense.id);
                                                                }
                                                            }}
                                                            className="text-red-500 hover:text-red-700 transition-all cursor-pointer"
                                                        >
                                                            <TbTrash size={19} />
                                                        </button>

                                                        <button
                                                            onClick={() => {
                                                                setSelectedExpense(expense);
                                                                setIsModalOpen(true);
                                                            }}
                                                            className='text-green-500 hover:text-green-700 transition-all cursor-pointer'
                                                        >
                                                            <BsEye size={19} />
                                                        </button>

                                                    </td>
                                                </tr>
                                            ))
                                        }
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )
                }

                {isModalOpen && selectedExpense && (
                    <div className="fixed inset-0 bg-black bg-opacity-10 flex items-center justify-center z-50">
                        <div className="bg-white rounded-lg shadow-lg w-full max-w-lg p-6 relative">

                            <h3 className="text-2xl font-semibold mb-4 text-expense-dark">
                                Expense Details
                            </h3>

                            <div className="space-y-2 text-sm text-gray-700">
                                <p className='text-lg'><strong>Date:</strong> {formateDate(selectedExpense.date)}</p>
                                <p className='text-lg'><strong>Description:</strong> {selectedExpense.description}</p>
                                <p className='text-lg'>
                                    <strong>Category:</strong>{" "}
                                    <span className={getCategoryTextColor(selectedExpense.category)}>
                                        {selectedExpense.category}
                                    </span>
                                </p>
                                <p className='text-lg'><strong>Amount:</strong> {formatCurrency(selectedExpense.amount)}</p>
                            </div>

                            <div className="mt-6 text-right">
                                <button
                                    onClick={() => setIsModalOpen(false)}
                                    className="px-4 py-2 bg-expense-light text-white rounded-md hover:bg-expense-dark transition"
                                >
                                    Close
                                </button>
                            </div>

                        </div>
                    </div>
                )}

            </div>
        </>
    )
}

export default ExpenseList
