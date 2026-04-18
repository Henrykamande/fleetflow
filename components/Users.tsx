
import React, { useEffect, useState } from 'react';
import { getUsers } from '../services/mockApi';
import type { User, UserRole } from '../types';
import Card from './shared/Card';

const RoleBadge: React.FC<{ role: UserRole }> = ({ role }) => {
    const roleColors: Record<UserRole, string> = {
        Admin: 'bg-red-100 text-red-800',
        Manager: 'bg-blue-100 text-blue-800',
        Driver: 'bg-yellow-100 text-yellow-800',
        Accountant: 'bg-green-100 text-green-800',
    };
    return <span className={`px-2 py-1 text-xs font-medium rounded-full ${roleColors[role]}`}>{role}</span>;
}

const Users: React.FC = () => {
    const [users, setUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            const usersData = await getUsers();
            setUsers(usersData);
            setLoading(false);
        };
        fetchData();
    }, []);

    if (loading) return <div className="text-center p-10">Loading users...</div>;

    return (
        <Card>
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold">User Management</h2>
                <button className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-blue-800 transition-colors">Invite User</button>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full text-left">
                    <thead>
                        <tr className="bg-gray-50 border-b">
                            <th className="p-4 font-semibold">Name</th>
                            <th className="p-4 font-semibold">Email</th>
                            <th className="p-4 font-semibold">Role</th>
                            <th className="p-4 font-semibold">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.map((user) => (
                            <tr key={user.id} className="border-b hover:bg-gray-50">
                                <td className="p-4">
                                    <div className="flex items-center">
                                        <img src={user.avatarUrl} alt={user.name} className="w-10 h-10 rounded-full mr-3" />
                                        <span className="font-medium">{user.name}</span>
                                    </div>
                                </td>
                                <td className="p-4">{user.email}</td>
                                <td className="p-4"><RoleBadge role={user.role} /></td>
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

export default Users;
