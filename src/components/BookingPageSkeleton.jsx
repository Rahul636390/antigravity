import React from 'react';
import Skeleton from './Skeleton';

const BookingPageSkeleton = () => {
    return (
        <div className="pt-24 pb-20 min-h-screen bg-slate-50">
            <div className="max-w-6xl mx-auto px-4">
                <Skeleton className="w-32 h-6 mb-8" />

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {/* Summary Skeleton */}
                    <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
                        <Skeleton className="w-48 h-8 mb-6" />
                        <Skeleton className="w-full h-64 rounded-2xl mb-6" />
                        <div className="space-y-4">
                            <Skeleton className="w-full h-10" />
                            <Skeleton className="w-full h-10" />
                            <Skeleton className="w-full h-12 mt-4" />
                        </div>
                    </div>

                    {/* Form Skeleton */}
                    <div className="bg-white p-8 rounded-3xl shadow-xl border border-slate-200">
                        <Skeleton className="w-64 h-8 mb-8" />
                        <div className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <Skeleton className="h-20 rounded-xl" />
                                <Skeleton className="h-20 rounded-xl" />
                            </div>
                            <Skeleton className="h-20 rounded-xl" />
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <Skeleton className="h-20 rounded-xl" />
                                <Skeleton className="h-20 rounded-xl" />
                            </div>
                            <Skeleton className="w-full h-16 rounded-2xl" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BookingPageSkeleton;
