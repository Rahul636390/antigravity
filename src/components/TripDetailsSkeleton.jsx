import React from 'react';
import Skeleton from './Skeleton';

const TripDetailsSkeleton = () => {
    return (
        <div className="pt-16 pb-32">
            {/* Hero Banner Skeleton */}
            <div className="relative h-[50vh] min-h-[400px] w-full bg-slate-200 animate-pulse">
                <div className="absolute bottom-12 left-0 right-0 max-w-7xl mx-auto px-4 md:px-8">
                    <Skeleton className="w-32 h-6 mb-4" />
                    <Skeleton className="w-3/4 h-12 md:h-16 mb-4" />
                    <div className="flex gap-6">
                        <Skeleton className="w-24 h-5" />
                        <Skeleton className="w-32 h-5" />
                        <Skeleton className="w-28 h-5" />
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 grid grid-cols-1 lg:grid-cols-3 gap-12">
                {/* Main Content Skeleton */}
                <div className="lg:col-span-2 space-y-12">
                    <section>
                        <Skeleton className="w-48 h-8 mb-4" />
                        <Skeleton className="w-full h-4 mb-2" />
                        <Skeleton className="w-full h-4 mb-2" />
                        <Skeleton className="w-3/4 h-4" />
                    </section>

                    <section>
                        <Skeleton className="w-48 h-8 mb-6" />
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {[1, 2, 3, 4].map(i => (
                                <Skeleton key={i} className="h-16 rounded-2xl" />
                            ))}
                        </div>
                    </section>

                    <section>
                        <Skeleton className="w-48 h-8 mb-6" />
                        <div className="space-y-6">
                            {[1, 2, 3].map(i => (
                                <div key={i} className="flex gap-6">
                                    <Skeleton className="w-10 h-10 rounded-full shrink-0" />
                                    <div className="w-full">
                                        <Skeleton className="w-1/2 h-6 mb-2" />
                                        <Skeleton className="w-full h-4 mb-1" />
                                        <Skeleton className="w-3/4 h-4" />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                </div>

                {/* Sidebar Skeleton */}
                <div className="lg:col-span-1">
                    <div className="sticky top-24 bg-white p-6 rounded-3xl shadow-xl border border-slate-100 space-y-6">
                        <div className="flex justify-between items-center mb-6">
                            <Skeleton className="w-24 h-4" />
                            <Skeleton className="w-32 h-10" />
                        </div>
                        <div className="space-y-4">
                            <Skeleton className="w-full h-6" />
                            <Skeleton className="w-full h-6" />
                        </div>
                        <Skeleton className="w-full h-14 rounded-2xl" />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TripDetailsSkeleton;
