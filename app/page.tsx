'use client';
import Image from "next/image";

import { useState } from 'react';
import SearchForm from '@/components/SearchForm';
import FlightCard from '@/components/FlightCard';
import { Flight } from '@/app/types';

export default function Home() {
  const [flight, setFlight] = useState<Flight | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSearch = async (flightNumber: string) => {
    setIsLoading(true);
    setError('');
    setFlight(null);

    try {
      const response = await fetch(`/api/flights?flightNumber=${encodeURIComponent(flightNumber)}`);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to fetch flight data');
      }

      setFlight(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-900 to-slate-950 flex flex-col items-center justify-center p-4 sm:p-8">
      <div className="w-full max-w-3xl text-center space-y-8">
        <div className="space-y-6 flex flex-col items-center">
          <div className="relative w-24 h-24 sm:w-32 sm:h-32">
            <Image
              src="/logo.png"
              alt="Aerostatus Logo"
              fill
              className="object-contain"
              priority
            />
          </div>
          <div className="space-y-2">
            <h1 className="text-4xl sm:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400 tracking-tight pb-5">
              Aerostatus Flight Tracker
            </h1>
            <p className="text-slate-400 text-lg font-medium">
              Real-time flight status and details
            </p>
          </div>
        </div>

        <SearchForm onSearch={handleSearch} isLoading={isLoading} />

        {error && (
          <div className="p-4 bg-rose-500/10 border border-rose-500/20 rounded-2xl text-rose-400 text-sm font-medium animate-in fade-in slide-in-from-top-4">
            {error}
          </div>
        )}

        {flight && (
          <div className="animate-in fade-in slide-in-from-top-8 duration-500">
            <FlightCard flight={flight} />
          </div>
        )}
      </div>
    </main>
  );
}
