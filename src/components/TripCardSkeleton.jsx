import React from 'react';
import Skeleton from './Skeleton';

const TripCardSkeleton = () => {
    return (
        <div className="bg-white rounded-2xl overflow-hidden shadow-md border border-slate-100 flex flex-col h-full">
            {/* Image Placeholder */}
            <div className="relative h-56 overflow-hidden">
                <Skeleton className="w-full h-full rounded-none" />
                <div className="absolute top-4 left-4">
                    <Skeleton className="w-16 h-6 rounded-full" />
                </div>
            </div>

            {/* Content Placeholder */}
            <div className="p-5 flex flex-col flex-grow">
                <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center gap-1">
                        <Skeleton className="w-3 h-3 rounded-full" />
                        <Skeleton className="w-24 h-3" />
                    </div>
                    <div className="flex items-center gap-1">
                        <Skeleton className="w-4 h-4 rounded-full" />
                        <Skeleton className="w-8 h-4" />
                    </div>
                </div>

                <Skeleton className="w-3/4 h-7 mb-4" />
                <Skeleton className="w-full h-4 mb-2" />

                <div className="mt-auto flex justify-between items-center pt-4 border-t border-slate-50">
                    <div>
                        <Skeleton className="w-20 h-3 mb-2" />
                        <Skeleton className="w-16 h-6" />
                    </div>
                    <div className="flex items-center gap-1">
                        <Skeleton className="w-4 h-4 rounded-full" />
                        <Skeleton className="w-12 h-4" />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TripCardSkeleton;
