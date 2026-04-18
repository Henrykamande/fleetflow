
import React, { useEffect, useState } from 'react';
import { getServices, getVehicles } from '../services/mockApi';
import type { Service, Vehicle } from '../types';
import Card from './shared/Card';

const Services: React.FC = () => {
    const [services, setServices] = useState<Service[]>([]);
    const [vehicles, setVehicles] = useState<Vehicle[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            const [servicesData, vehiclesData] = await Promise.all([getServices(), getVehicles()]);
            setServices(servicesData);
            setVehicles(vehiclesData);
            setLoading(false);
        };
        fetchData();
    }, []);

    const getVehicleReg = (vehicleId: string) => vehicles.find(v => v.id === vehicleId)?.registrationNumber || 'N/A';

    if (loading) return <div className="text-center p-10">Loading service records...</div>;

    return (
        <Card>
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold">Service History</h2>
                <button className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-blue-800 transition-colors">Log Service</button>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full text-left">
                    <thead>
                        <tr className="bg-gray-50 border-b">
                            <th className="p-4 font-semibold">Date</th>
                            <th className="p-4 font-semibold">Vehicle</th>
                            <th className="p-4 font-semibold">Mileage (km)</th>
                            <th className="p-4 font-semibold">Description</th>
                            <th className="p-4 font-semibold">Cost (KSH)</th>
                            <th className="p-4 font-semibold">Next Service</th>
                            <th className="p-4 font-semibold">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {services.map((service) => (
                            <tr key={service.id} className="border-b hover:bg-gray-50">
                                <td className="p-4">{new Date(service.date).toLocaleDateString()}</td>
                                <td className="p-4 font-medium">{getVehicleReg(service.vehicleId)}</td>
                                <td className="p-4">{service.mileage.toLocaleString()}</td>
                                <td className="p-4">{service.description}</td>
                                <td className="p-4">{service.cost.toLocaleString()}</td>
                                <td className="p-4 font-semibold text-accent">{service.nextServiceDue}</td>
                                <td className="p-4">
                                    <button className="text-primary hover:underline">View</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </Card>
    );
};

export default Services;
