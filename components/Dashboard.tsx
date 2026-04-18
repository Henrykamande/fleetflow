
import React, { useEffect, useState, useCallback } from 'react';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, PieChart, Pie, Cell, BarChart, Bar } from 'recharts';
import Card from './shared/Card';
import { getDashboardData, getTrips, getExpenses } from '../services/mockApi';
import { generateFinancialSummary } from '../services/geminiService';
import type { Trip, Expense, Vehicle } from '../types';
import { SparklesIcon } from './Icons';
import ReactMarkdown from 'react-markdown';


interface KpiCardProps {
  title: string;
  value: string;
  change?: string;
  icon: React.ReactNode;
}

const KpiCard: React.FC<KpiCardProps> = ({ title, value, change, icon }) => (
  <Card>
    <div className="flex items-center">
      <div className="p-3 bg-primary/10 rounded-full mr-4 text-primary">
        {icon}
      </div>
      <div>
        <p className="text-sm text-gray-500">{title}</p>
        <p className="text-2xl font-bold text-dark">{value}</p>
        {change && <p className="text-sm text-green-500">{change}</p>}
      </div>
    </div>
  </Card>
);

const Dashboard: React.FC = () => {
  const [dashboardData, setDashboardData] = useState<any>(null);
  const [trips, setTrips] = useState<Trip[]>([]);
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [aiSummary, setAiSummary] = useState<string>('');
  const [isLoadingSummary, setIsLoadingSummary] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      const [data, tripsData, expensesData] = await Promise.all([
        getDashboardData(),
        getTrips(),
        getExpenses()
      ]);
      setDashboardData(data);
      setTrips(tripsData);
      setExpenses(expensesData);
    };
    fetchData();
  }, []);

  const handleGenerateSummary = useCallback(async () => {
    if (!trips.length || !expenses.length) return;
    setIsLoadingSummary(true);
    const summary = await generateFinancialSummary(trips, expenses);
    setAiSummary(summary);
    setIsLoadingSummary(false);
  }, [trips, expenses]);


  if (!dashboardData) {
    return <div className="text-center p-10">Loading Dashboard...</div>;
  }

  const { totalIncome, totalExpenses, totalVehicles, totalTrips, incomeVsExpenseData, expenseBreakdownData, topVehicles } = dashboardData;
  const totalProfit = totalIncome - totalExpenses;

  const COLORS = ['#10B981', '#F59E0B', '#3B82F6', '#EF4444', '#8B5CF6'];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <KpiCard title="Total Income" value={`KSH ${totalIncome.toLocaleString()}`} icon={<div className="w-6 h-6 text-green-500 font-bold">$</div>} />
        <KpiCard title="Total Expenses" value={`KSH ${totalExpenses.toLocaleString()}`} icon={<div className="w-6 h-6 text-red-500 font-bold">$</div>} />
        <KpiCard title="Net Profit" value={`KSH ${totalProfit.toLocaleString()}`} icon={<div className="w-6 h-6 text-blue-500 font-bold">%</div>} />
        <KpiCard title="Active Vehicles" value={totalVehicles} icon={<div className="w-6 h-6 text-yellow-500 font-bold">#</div>} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <h3 className="text-lg font-semibold mb-4">Income vs. Expenses</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={incomeVsExpenseData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis tickFormatter={(value) => `KSH ${Number(value)/1000}k`} />
              <Tooltip formatter={(value: number) => `KSH ${value.toLocaleString()}`} />
              <Legend />
              <Line type="monotone" dataKey="income" stroke="#10B981" strokeWidth={2} activeDot={{ r: 8 }} />
              <Line type="monotone" dataKey="expenses" stroke="#EF4444" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </Card>
        <Card>
          <h3 className="text-lg font-semibold mb-4">Expense Breakdown</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={expenseBreakdownData}
                cx="50%"
                cy="50%"
                labelLine={false}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
                nameKey="name"
              >
                {expenseBreakdownData.map((_entry: any, index: number) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(value: number) => `KSH ${value.toLocaleString()}`} />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </Card>
      </div>

       <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        <Card className="lg:col-span-2">
          <h3 className="text-lg font-semibold mb-4">Top Performing Vehicles</h3>
            <div className="space-y-4">
            {topVehicles.map((vehicle: Vehicle & { profit: number }, index: number) => (
                <div key={vehicle.id} className="flex items-center justify-between">
                <div className="flex items-center">
                    <span className={`w-8 h-8 flex items-center justify-center rounded-full mr-3 font-bold text-white ${index === 0 ? 'bg-accent' : index === 1 ? 'bg-gray-400' : 'bg-yellow-700'}`}>{index + 1}</span>
                    <div>
                    <p className="font-semibold">{vehicle.registrationNumber}</p>
                    <p className="text-sm text-gray-500">{vehicle.type}</p>
                    </div>
                </div>
                <p className="font-bold text-green-600">KSH {vehicle.profit.toLocaleString()}</p>
                </div>
            ))}
            </div>
        </Card>

        <Card className="lg:col-span-3">
          <div className="flex justify-between items-center mb-4">
             <h3 className="text-lg font-semibold">AI Financial Summary</h3>
             <button
                onClick={handleGenerateSummary}
                disabled={isLoadingSummary}
                className="flex items-center px-4 py-2 bg-primary text-white rounded-lg hover:bg-blue-800 disabled:bg-gray-400 transition-colors"
              >
                <SparklesIcon />
                <span className="ml-2">{isLoadingSummary ? 'Generating...' : 'Generate Summary'}</span>
              </button>
          </div>
          {isLoadingSummary && <div className="text-center p-4">Generating AI summary...</div>}
          {!isLoadingSummary && aiSummary && (
             <div className="prose prose-sm max-w-none bg-gray-50 p-4 rounded-lg">
                <ReactMarkdown>{aiSummary}</ReactMarkdown>
             </div>
          )}
          {!isLoadingSummary && !aiSummary && (
            <div className="text-center text-gray-500 p-4">
              Click "Generate Summary" to get an AI-powered analysis of your fleet's performance.
            </div>
          )}
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;
