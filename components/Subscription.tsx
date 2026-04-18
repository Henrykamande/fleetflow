
import React, { useEffect, useState } from 'react';
import { getSubscription, getPayments } from '../services/mockApi';
import type { Subscription, Payment } from '../types';
import Card from './shared/Card';

const Subscription: React.FC = () => {
    const [subscription, setSubscription] = useState<Subscription | null>(null);
    const [payments, setPayments] = useState<Payment[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            const [subData, paymentsData] = await Promise.all([getSubscription(), getPayments()]);
            setSubscription(subData);
            setPayments(paymentsData);
            setLoading(false);
        };
        fetchData();
    }, []);
    
    if (loading) return <div className="text-center p-10">Loading subscription details...</div>;
    if (!subscription) return <div className="text-center p-10">Could not load subscription.</div>;

    const vehicleUsage = (subscription.paidVehicles / subscription.totalVehiclesAllowed) * 100;

    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
                <Card>
                    <h2 className="text-2xl font-bold mb-4">Subscription Plan</h2>
                    <div className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
                            <div className="p-4 bg-gray-50 rounded-lg">
                                <p className="text-sm text-gray-500">Plan</p>
                                <p className="text-xl font-bold">{subscription.plan}</p>
                            </div>
                             <div className="p-4 bg-gray-50 rounded-lg">
                                <p className="text-sm text-gray-500">Status</p>
                                <p className={`text-xl font-bold ${subscription.status === 'Active' ? 'text-green-600' : 'text-red-600'}`}>{subscription.status}</p>
                            </div>
                             <div className="p-4 bg-gray-50 rounded-lg">
                                <p className="text-sm text-gray-500">Next Renewal</p>
                                <p className="text-xl font-bold">{new Date(subscription.nextRenewalDate).toLocaleDateString()}</p>
                            </div>
                        </div>

                        <div>
                            <h3 className="font-semibold mb-2">Vehicle Slots</h3>
                            <p className="text-gray-600 mb-2">You are using {subscription.paidVehicles} of your {subscription.totalVehiclesAllowed} available vehicle slots.</p>
                             <div className="w-full bg-gray-200 rounded-full h-4">
                                <div className="bg-primary h-4 rounded-full" style={{ width: `${vehicleUsage}%` }}></div>
                            </div>
                        </div>

                        <div className="pt-4 border-t">
                             <p className="text-gray-600 mb-4">Your next bill will be KSH 500 per vehicle. Click below to pay with M-Pesa.</p>
                             <button className="w-full md:w-auto px-6 py-3 bg-secondary text-white font-bold rounded-lg hover:bg-green-600 transition-colors">
                                Pay with M-Pesa
                             </button>
                        </div>

                    </div>
                </Card>
            </div>
            <div>
                <Card>
                    <h2 className="text-xl font-bold mb-4">Payment History</h2>
                     <div className="space-y-3">
                        {payments.map(payment => (
                            <div key={payment.id} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                                <div>
                                    <p className="font-semibold">KSH {payment.amount.toLocaleString()}</p>
                                    <p className="text-sm text-gray-500">{new Date(payment.date).toLocaleDateString()}</p>
                                </div>
                                <span className={`text-sm font-medium ${payment.status === 'Completed' ? 'text-green-600' : 'text-red-600'}`}>{payment.status}</span>
                            </div>
                        ))}
                    </div>
                </Card>
            </div>
        </div>
    );
};

export default Subscription;
