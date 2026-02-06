// AverageBedPlaces.tsx
import React, { useState } from 'react';
import { toast } from "sonner";
import { useAccomodation } from "../context/accomodation-context";
import { Bed, TrendingUp } from 'lucide-react';
import {
    Dialog,
    DialogContent,
    DialogTrigger,
} from "@/components/ui/dialog"
import { Button } from '@base-ui/react';

const AverageBedPlaces = () => {
    const [average, setAverage] = useState<number | null>(null);
    const [loading, setLoading] = useState(false);
    const accomodationData = useAccomodation();

    const handleGetAverage = async () => {
        setLoading(true);
        const promise = accomodationData.fetchAverageBedPlaces();

        toast.promise(promise, {
            loading: 'Calculating average...',
            success: (avg) => {
                setAverage(avg);
                setLoading(false);
                return `Average calculated: ${avg.toFixed(2)} bed places`;
            },
            error: (err) => {
                setLoading(false);
                return 'Error calculating average';
            },
        });
    };

    return (
        <div className='flex flex-col items-center gap-2 wrap-anywhere'>
            <p className='font-bold text-black text-xl'>Average Bed Places Statistics</p>
            <div className="flex flex-col items-center gap-6 p-6 bg-gray-50 rounded-xl border border-gray-200 shadow-sm">
                <Dialog>
                    <DialogTrigger render={
                        <Button 
                            onClick={handleGetAverage}
                            disabled={loading}
                            className="flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-lg font-medium transition-all hover:bg-indigo-700 active:scale-95 disabled:opacity-50 shadow-lg shadow-indigo-200"
                        >
                            <TrendingUp size={18} />
                            {loading ? "Calculating..." : "Get Average Bed Places"}
                        </Button>
                    }>
                    </DialogTrigger>

                    {average !== null && (
                        <DialogContent>
                            <div className="w-full animate-in fade-in slide-in-from-top-4 duration-500">
                                <div className="bg-white border-2 border-indigo-100 rounded-2xl overflow-hidden shadow-xl">
                                    <div className="bg-indigo-600 p-4 flex justify-between items-center">
                                        <span className="text-white text-xs font-bold uppercase tracking-wider">Statistics</span>
                                        <div className="flex text-yellow-300">
                                            <TrendingUp size={14} />
                                        </div>
                                    </div>

                                    <div className="p-6">
                                        <div className="flex items-start gap-4">
                                            <div className="p-3 bg-indigo-50 rounded-lg text-indigo-600 hidden lg:flex">
                                                <Bed size={24} />
                                            </div>
                                            <div>
                                                <h4 className="text-xl font-bold text-gray-900">Average Bed Places</h4>
                                                <p className="text-sm text-gray-500 mt-1">
                                                    Across all accommodations
                                                </p>
                                            </div>
                                        </div>

                                        <div className="mt-6 flex items-center justify-between p-4 bg-gray-50 rounded-xl md:flex-col">
                                            <span className="text-sm font-medium text-gray-600">Average</span>
                                            <span className="text-2xl font-black text-indigo-600">
                                                {average.toFixed(2)} beds
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </DialogContent>
                    )}
                </Dialog>
            </div>
        </div>
    );
};

export default AverageBedPlaces;