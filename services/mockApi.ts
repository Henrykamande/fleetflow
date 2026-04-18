
import { 
    User, UserRole, Vehicle, VehicleStatus, Trip, PaymentStatus, 
    Expense, ExpenseCategory, Service, Subscription, Payment 
} from '../types';

// --- MOCK DATA ---

const users: User[] = [
    { id: 'u1', name: 'John Doe', email: 'john@example.com', role: UserRole.Admin, avatarUrl: 'https://i.pravatar.cc/150?u=u1' },
    { id: 'u2', name: 'Jane Smith', email: 'jane@example.com', role: UserRole.Manager, avatarUrl: 'https://i.pravatar.cc/150?u=u2' },
    { id: 'u3', name: 'Mike Johnson', email: 'mike@example.com', role: UserRole.Driver, avatarUrl: 'https://i.pravatar.cc/150?u=u3' },
    { id: 'u4', name: 'Emily Davis', email: 'emily@example.com', role: UserRole.Accountant, avatarUrl: 'https://i.pravatar.cc/150?u=u4' },
    { id: 'u5', name: 'Chris Lee', email: 'chris@example.com', role: UserRole.Driver, avatarUrl: 'https://i.pravatar.cc/150?u=u5' },
];

const vehicles: Vehicle[] = [
    { id: 'v1', registrationNumber: 'KDA 123A', type: 'Lorry', odometer: 150250, status: VehicleStatus.Active, assignedDriverId: 'u3' },
    { id: 'v2', registrationNumber: 'KDB 456B', type: 'Van', odometer: 80730, status: VehicleStatus.HiredOut, assignedDriverId: 'u5' },
    { id: 'v3', registrationNumber: 'KDC 789C', type: 'Car', odometer: 210400, status: VehicleStatus.UnderMaintenance, assignedDriverId: 'u3' },
    { id: 'v4', registrationNumber: 'KDD 012D', type: 'Lorry', odometer: 55000, status: VehicleStatus.Active, assignedDriverId: 'u5' },
];

const trips: Trip[] = [
    { id: 't1', vehicleId: 'v1', date: '2023-10-26', description: 'Nairobi to Mombasa', mileage: 480, amount: 25000, customerName: 'ABC Corp', paymentStatus: PaymentStatus.Paid },
    { id: 't2', vehicleId: 'v2', date: '2023-10-25', description: 'Local Deliveries', mileage: 120, amount: 8000, customerName: 'XYZ Ltd', paymentStatus: PaymentStatus.Pending },
    { id: 't3', vehicleId: 'v4', date: '2023-10-24', description: 'Nakuru Trip', mileage: 320, amount: 18000, customerName: 'Farm Fresh', paymentStatus: PaymentStatus.Paid },
    { id: 't4', vehicleId: 'v1', date: '2023-10-23', description: 'Machakos Round Trip', mileage: 130, amount: 10000, customerName: 'Quick Movers', paymentStatus: PaymentStatus.Paid },
];

const expenses: Expense[] = [
    { id: 'e1', vehicleId: 'v1', userId: 'u3', date: '2023-10-25', description: 'Full Tank Refuel', category: ExpenseCategory.Fuel, cost: 8500 },
    { id: 'e2', vehicleId: 'v3', userId: 'u2', date: '2023-10-24', description: 'Brake Pad Replacement', category: ExpenseCategory.Maintenance, cost: 12000 },
    { id: 'e3', vehicleId: 'v2', userId: 'u5', date: '2023-10-23', description: 'Weekly Wash', category: ExpenseCategory.Cleaning, cost: 1500 },
    { id: 'e4', vehicleId: 'v4', userId: 'u5', date: '2023-10-22', description: 'Annual Insurance Premium', category: ExpenseCategory.Insurance, cost: 55000 },
    { id: 'e5', vehicleId: 'v1', userId: 'u3', date: '2023-10-21', description: 'Parking Fee', category: ExpenseCategory.Miscellaneous, cost: 500 },
];

const services: Service[] = [
    { id: 's1', vehicleId: 'v1', date: '2023-09-15', mileage: 145000, description: 'Engine Oil & Filter Change', cost: 7500, notes: 'Replaced air filter as well.', nextServiceDue: '155000 km' },
    { id: 's2', vehicleId: 'v2', date: '2023-08-20', mileage: 75000, description: '5,000 km Service', cost: 5000, notes: 'Checked tire pressure.', nextServiceDue: '85000 km' },
];

const subscription: Subscription = {
    plan: 'Pro Plan',
    totalVehiclesAllowed: 5,
    paidVehicles: 4,
    nextRenewalDate: '2023-11-15',
    status: 'Active',
};

const payments: Payment[] = [
    {id: 'p1', date: '2023-10-15', amount: 2000, transactionId: 'RKO123ABC', status: 'Completed' },
    {id: 'p2', date: '2023-09-15', amount: 2000, transactionId: 'RJI456DEF', status: 'Completed' },
]

// --- API FUNCTIONS ---

const mockFetch = <T,>(data: T): Promise<T> => 
  new Promise(resolve => setTimeout(() => resolve(data), 500));

export const getDashboardData = () => mockFetch({
    totalIncome: trips.reduce((sum, trip) => sum + (trip.paymentStatus === PaymentStatus.Paid ? trip.amount : 0), 0),
    totalExpenses: expenses.reduce((sum, expense) => sum + expense.cost, 0),
    totalVehicles: vehicles.length,
    totalTrips: trips.length,
    incomeVsExpenseData: [
        { name: 'Jan', income: 400000, expenses: 240000 },
        { name: 'Feb', income: 300000, expenses: 139800 },
        { name: 'Mar', income: 500000, expenses: 380000 },
        { name: 'Apr', income: 278000, expenses: 190800 },
        { name: 'May', income: 189000, expenses: 48000 },
        { name: 'Jun', income: 239000, expenses: 180000 },
        { name: 'Jul', income: 349000, expenses: 230000 },
    ],
    expenseBreakdownData: Object.values(ExpenseCategory).map(cat => ({
        name: cat,
        value: expenses.filter(e => e.category === cat).reduce((sum, e) => sum + e.cost, 0)
    })).filter(d => d.value > 0),
    topVehicles: vehicles.slice(0, 3).map(v => ({
        ...v,
        profit: trips.filter(t => t.vehicleId === v.id).reduce((sum, t) => sum + t.amount, 0) - expenses.filter(e => e.vehicleId === v.id).reduce((sum, e) => sum + e.cost, 0)
    })).sort((a, b) => b.profit - a.profit),
});

export const getUsers = () => mockFetch(users);
export const getVehicles = () => mockFetch(vehicles);
export const getTrips = () => mockFetch(trips);
export const getExpenses = () => mockFetch(expenses);
export const getServices = () => mockFetch(services);
export const getSubscription = () => mockFetch(subscription);
export const getPayments = () => mockFetch(payments);
