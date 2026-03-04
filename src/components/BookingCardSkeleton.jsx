import React from 'react';
import Skeleton from './Skeleton';

const BookingCardSkeleton = () => {
    return (
        <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
            <div className="flex flex-col md:flex-row">
                {/* Image Skeleton */}
                <div className="md:w-64 h-48 md:h-auto bg-slate-200 animate-pulse">
                </div>

                {/* Content Skeleton */}
                <div className="flex-grow p-6 md:p-8">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                        <div>
                            <Skeleton className="w-32 h-3 mb-2" />
                            <Skeleton className="w-56 h-8" />
                        </div>
                        <div className="md:text-right">
                            <Skeleton className="w-20 h-3 mb-2 md:ml-auto" />
                            <Skeleton className="w-24 h-8 md:ml-auto" />
                        </div>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 py-6 border-y border-slate-50 mb-6">
                        {[1, 2, 3, 4].map(i => (
                            <div key={i} className="flex items-center gap-3">
                                <Skeleton className="w-9 h-9 rounded-lg" />
                                <div>
                                    <Skeleton className="w-12 h-2 mb-2" />
                                    <Skeleton className="w-20 h-4" />
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="flex items-center justify-between">
                        <Skeleton className="w-64 h-3" />
                        <Skeleton className="w-24 h-4" />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BookingCardSkeleton;
