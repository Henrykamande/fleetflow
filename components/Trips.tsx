
import React, { useEffect, useState } from 'react';
import { getTrips, getVehicles } from '../services/mockApi';
import type { Trip, Vehicle } from '../types';
import Card from './shared/Card';

const PaymentStatusBadge: React.FC<{ status: string }> = ({ status }) => {
    const baseClasses = 'px-2 py-1 text-xs font-medium rounded-full';
    const statusClasses = {
      'Paid': 'bg-green-100 text-green-800',
      'Pending': 'bg-yellow-100 text-yellow-800',
    };
    return <span className={`${baseClasses} ${statusClasses[status as keyof typeof statusClasses]}`}>{status}</span>;
}

const Trips: React.FC = () => {
    const [trips, setTrips] = useState<Trip[]>([]);
    const [vehicles, setVehicles] = useState<Vehicle[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            const [tripsData, vehiclesData] = await Promise.all([getTrips(), getVehicles()]);
            setTrips(tripsData);
            setVehicles(vehiclesData);
            setLoading(false);
        };
        fetchData();
    }, []);
    
    const getVehicleReg = (vehicleId: string) => {
        return vehicles.find(v => v.id === vehicleId)?.registrationNumber || 'N/A';
    }

    if (loading) return <div className="text-center p-10">Loading trips...</div>;

    return (
        <Card>
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold">Trip Logs</h2>
                <button className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-blue-800 transition-colors">Log Trip</button>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full text-left">
                    <thead>
                        <tr className="bg-gray-50 border-b">
                            <th className="p-4 font-semibold">Date</th>
                            <th className="p-4 font-semibold">Vehicle</th>
                            <th className="p-4 font-semibold">Description</th>
                            <th className="p-4 font-semibold">Mileage (km)</th>
                            <th className="p-4 font-semibold">Amount (KSH)</th>
                            <th className="p-4 font-semibold">Customer</th>
                            <th className="p-4 font-semibold">Status</th>
                            <th className="p-4 font-semibold">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {trips.map((trip) => (
                            <tr key={trip.id} className="border-b hover:bg-gray-50">
                                <td className="p-4">{new Date(trip.date).toLocaleDateString()}</td>
                                <td className="p-4 font-medium">{getVehicleReg(trip.vehicleId)}</td>
                                <td className="p-4">{trip.description}</td>
                                <td className="p-4">{trip.mileage.toLocaleString()}</td>
                                <td className="p-4">{trip.amount.toLocaleString()}</td>
                                <td className="p-4">{trip.customerName}</td>
                                <td className="p-4"><PaymentStatusBadge status={trip.paymentStatus} /></td>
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

export default Trips;
