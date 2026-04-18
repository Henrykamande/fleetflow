
import React, { useEffect, useState } from 'react';
import { getVehicles, getUsers } from '../services/mockApi';
import type { Vehicle, User } from '../types';
import Card from './shared/Card';

const VehicleStatusBadge: React.FC<{ status: string }> = ({ status }) => {
  const baseClasses = 'px-2 py-1 text-xs font-medium rounded-full';
  const statusClasses = {
    'Active': 'bg-green-100 text-green-800',
    'Hired Out': 'bg-yellow-100 text-yellow-800',
    'Under Maintenance': 'bg-red-100 text-red-800',
  };
  return <span className={`${baseClasses} ${statusClasses[status as keyof typeof statusClasses]}`}>{status}</span>;
}

const Vehicles: React.FC = () => {
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      const [vehiclesData, usersData] = await Promise.all([getVehicles(), getUsers()]);
      setVehicles(vehiclesData);
      setUsers(usersData);
      setLoading(false);
    };
    fetchData();
  }, []);

  const getDriverName = (driverId: string) => {
    return users.find(u => u.id === driverId)?.name || 'Unassigned';
  };

  if (loading) return <div className="text-center p-10">Loading vehicles...</div>;

  return (
    <Card>
        <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold">Vehicle Fleet</h2>
            <button className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-blue-800 transition-colors">Add Vehicle</button>
        </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-gray-50 border-b">
              <th className="p-4 font-semibold">Reg. Number</th>
              <th className="p-4 font-semibold">Type</th>
              <th className="p-4 font-semibold">Odometer (km)</th>
              <th className="p-4 font-semibold">Status</th>
              <th className="p-4 font-semibold">Assigned Driver</th>
              <th className="p-4 font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody>
            {vehicles.map((vehicle) => (
              <tr key={vehicle.id} className="border-b hover:bg-gray-50">
                <td className="p-4 font-medium">{vehicle.registrationNumber}</td>
                <td className="p-4">{vehicle.type}</td>
                <td className="p-4">{vehicle.odometer.toLocaleString()}</td>
                <td className="p-4"><VehicleStatusBadge status={vehicle.status} /></td>
                <td className="p-4">{getDriverName(vehicle.assignedDriverId)}</td>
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

export default Vehicles;
