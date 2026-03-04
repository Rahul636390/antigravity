import React from 'react';
import Skeleton from '../Skeleton';

const AdminStatsSkeleton = () => {
    return (
        <div className="space-y-8">
            {/* Stats Cards Skeleton */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
                        <div className="flex items-center justify-between mb-4">
                            <Skeleton className="w-12 h-12 rounded-2xl" />
                            <Skeleton className="w-16 h-5 rounded-full" />
                        </div>
                        <Skeleton className="w-24 h-4 mb-2" />
                        <Skeleton className="w-32 h-8" />
                    </div>
                ))}
            </div>

            {/* Chart Skeleton */}
            <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
                    <div>
                        <Skeleton className="w-48 h-8 mb-2" />
                        <Skeleton className="w-64 h-4" />
                    </div>
                    <div className="flex gap-3">
                        <Skeleton className="w-32 h-10 rounded-xl" />
                        <Skeleton className="w-32 h-10 rounded-xl" />
                    </div>
                </div>
                <Skeleton className="w-full h-[400px] rounded-2xl" />
            </div>
        </div>
    );
};

export default AdminStatsSkeleton;
