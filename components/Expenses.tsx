
import React, { useEffect, useState } from 'react';
import { getExpenses, getVehicles, getUsers } from '../services/mockApi';
import type { Expense, Vehicle, User, ExpenseCategory } from '../types';
import Card from './shared/Card';

const CategoryBadge: React.FC<{ category: ExpenseCategory }> = ({ category }) => {
    const categoryColors: Record<ExpenseCategory, string> = {
        Fuel: 'bg-red-100 text-red-800',
        Maintenance: 'bg-blue-100 text-blue-800',
        Cleaning: 'bg-green-100 text-green-800',
        Insurance: 'bg-purple-100 text-purple-800',
        Miscellaneous: 'bg-gray-100 text-gray-800',
    };
    return <span className={`px-2 py-1 text-xs font-medium rounded-full ${categoryColors[category]}`}>{category}</span>
}

const Expenses: React.FC = () => {
    const [expenses, setExpenses] = useState<Expense[]>([]);
    const [vehicles, setVehicles] = useState<Vehicle[]>([]);
    const [users, setUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            const [expensesData, vehiclesData, usersData] = await Promise.all([getExpenses(), getVehicles(), getUsers()]);
            setExpenses(expensesData);
            setVehicles(vehiclesData);
            setUsers(usersData);
            setLoading(false);
        };
        fetchData();
    }, []);

    const getVehicleReg = (vehicleId: string) => vehicles.find(v => v.id === vehicleId)?.registrationNumber || 'N/A';
    const getUserName = (userId: string) => users.find(u => u.id === userId)?.name || 'N/A';

    if (loading) return <div className="text-center p-10">Loading expenses...</div>;

    return (
        <Card>
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold">Expense Records</h2>
                <button className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-blue-800 transition-colors">Log Expense</button>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full text-left">
                    <thead>
                        <tr className="bg-gray-50 border-b">
                            <th className="p-4 font-semibold">Date</th>
                            <th className="p-4 font-semibold">Vehicle</th>
                            <th className="p-4 font-semibold">Category</th>
                            <th className="p-4 font-semibold">Description</th>
                            <th className="p-4 font-semibold">Recorded By</th>
                            <th className="p-4 font-semibold">Cost (KSH)</th>
                            <th className="p-4 font-semibold">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {expenses.map((expense) => (
                            <tr key={expense.id} className="border-b hover:bg-gray-50">
                                <td className="p-4">{new Date(expense.date).toLocaleDateString()}</td>
                                <td className="p-4 font-medium">{getVehicleReg(expense.vehicleId)}</td>
                                <td className="p-4"><CategoryBadge category={expense.category} /></td>
                                <td className="p-4">{expense.description}</td>
                                <td className="p-4">{getUserName(expense.userId)}</td>
                                <td className="p-4">{expense.cost.toLocaleString()}</td>
                                <td className="p-4">
                                    <button className="text-primary hover:underline">Edit</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </Card>
    );
};

export default Expenses;
