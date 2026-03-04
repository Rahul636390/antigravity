import React from 'react';
import Skeleton from '../Skeleton';

const AdminBookingsSkeleton = () => {
    return (
        <div className="animate-pulse">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
                <Skeleton className="w-full max-w-md h-12 rounded-2xl" />
            </div>

            <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="bg-slate-50/50 border-b border-slate-100">
                                {[1, 2, 3, 4, 5, 6].map(i => (
                                    <th key={i} className="px-6 py-4">
                                        <Skeleton className="w-20 h-3" />
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50">
                            {[1, 2, 3, 4, 5].map(i => (
                                <tr key={i}>
                                    <td className="px-6 py-4">
                                        <Skeleton className="w-32 h-4 mb-2" />
                                        <Skeleton className="w-24 h-2" />
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <Skeleton className="w-8 h-8 rounded-full" />
                                            <div>
                                                <Skeleton className="w-24 h-3 mb-1" />
                                                <Skeleton className="w-32 h-2" />
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <Skeleton className="w-24 h-3 mb-2" />
                                        <Skeleton className="w-24 h-3" />
                                    </td>
                                    <td className="px-6 py-4"><Skeleton className="w-16 h-4" /></td>
                                    <td className="px-6 py-4"><Skeleton className="w-20 h-5 rounded-full" /></td>
                                    <td className="px-6 py-4"><div className="flex justify-end gap-2"><Skeleton className="w-8 h-8 rounded-xl" /><Skeleton className="w-8 h-8 rounded-xl" /><Skeleton className="w-8 h-8 rounded-xl" /></div></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default AdminBookingsSkeleton;
