import { Flight } from '@/app/types';

interface FlightCardProps {
    flight: Flight;
}

export default function FlightCard({ flight }: FlightCardProps) {
    const formatTime = (isoString: string, timezone: string) => {
        return new Date(isoString).toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit',
            timeZone: timezone,
        });
    };

    const formatDate = (isoString: string, timezone: string) => {
        return new Date(isoString).toLocaleDateString('en-US', {
            weekday: 'short',
            month: 'short',
            day: 'numeric',
            timeZone: timezone,
        });
    };

    const getStatusColor = (status: string) => {
        switch (status.toLowerCase()) {
            case 'on time':
                return 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20';
            case 'delayed':
                return 'text-amber-400 bg-amber-400/10 border-amber-400/20';
            case 'cancelled':
                return 'text-rose-400 bg-rose-400/10 border-rose-400/20';
            default:
                return 'text-slate-400 bg-slate-400/10 border-slate-400/20';
        }
    };

    const generateCalendarUrl = () => {
        const startTime = new Date(flight.origin.time).toISOString().replace(/-|:|\.\d\d\d/g, '');
        const endTime = new Date(flight.destination.time).toISOString().replace(/-|:|\.\d\d\d/g, '');

        const details = `Flight: ${flight.airline} ${flight.flightNumber}\nFrom: ${flight.origin.city} (${flight.origin.code})\nTo: ${flight.destination.city} (${flight.destination.code})\nStatus: ${flight.status}`;
        const location = `${flight.origin.city} Airport`;

        const params = new URLSearchParams({
            action: 'TEMPLATE',
            text: `Flight ${flight.flightNumber} to ${flight.destination.city}`,
            dates: `${startTime}/${endTime}`,
            details: details,
            location: location,
        });

        return `https://calendar.google.com/calendar/render?${params.toString()}`;
    };

    return (
        <a
            href={generateCalendarUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="block w-full max-w-2xl mx-auto mt-8 transition-transform hover:scale-[1.02] active:scale-[0.98]"
        >
            <div className="p-6 bg-slate-800/40 backdrop-blur-md border border-slate-700/50 rounded-3xl shadow-xl hover:bg-slate-800/60 hover:border-slate-600/50 transition-colors group">
                <div className="flex justify-between items-center mb-8">
                    <div>
                        <h2 className="text-2xl font-bold text-white group-hover:text-blue-200 transition-colors">{flight.airline}</h2>
                        <p className="text-slate-400 text-sm font-medium tracking-wider">{flight.flightNumber}</p>
                    </div>
                    <span className={`px-4 py-1.5 rounded-full text-sm font-semibold border ${getStatusColor(flight.status)}`}>
                        {flight.status}
                    </span>
                </div>

                <div className="flex justify-between items-center relative">
                    {/* Origin */}
                    <div className="text-left">
                        <div className="text-4xl font-bold text-white mb-1">{flight.origin.code}</div>
                        <div className="text-slate-400 text-sm mb-4">{flight.origin.city}</div>
                        <div className="text-xl font-semibold text-blue-200">
                            {formatTime(flight.origin.time, flight.origin.timezone)}
                        </div>
                        <div className="text-slate-500 text-xs">
                            {formatDate(flight.origin.time, flight.origin.timezone)}
                        </div>
                    </div>

                    {/* Flight Path Graphic */}
                    <div className="flex-1 px-8 flex flex-col items-center">
                        <div className="text-slate-500 text-xs mb-2">{flight.duration}</div>
                        <div className="w-full h-px bg-slate-600 relative flex items-center">
                            <div className="w-2 h-2 rounded-full bg-blue-500 absolute left-0"></div>
                            <div className="w-2 h-2 rounded-full bg-blue-500 absolute right-0"></div>
                            <div className="absolute inset-0 flex items-center justify-center">
                                <svg className="w-6 h-6 text-blue-400 transform rotate-90" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z" />
                                </svg>
                            </div>
                        </div>
                    </div>

                    {/* Destination */}
                    <div className="text-right">
                        <div className="text-4xl font-bold text-white mb-1">{flight.destination.code}</div>
                        <div className="text-slate-400 text-sm mb-4">{flight.destination.city}</div>
                        <div className="text-xl font-semibold text-blue-200">
                            {formatTime(flight.destination.time, flight.destination.timezone)}
                        </div>
                        <div className="text-slate-500 text-xs">
                            {formatDate(flight.destination.time, flight.destination.timezone)}
                        </div>
                    </div>
                </div>

                <div className="mt-8 pt-6 border-t border-slate-700/50 flex justify-between text-xs text-slate-500">
                    <div>Timezone: {flight.origin.timezone}</div>
                    <div className="flex items-center gap-1 text-blue-400 opacity-0 group-hover:opacity-100 transition-opacity">
                        <span>Add to Calendar</span>
                        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                        </svg>
                    </div>
                    <div>Timezone: {flight.destination.timezone}</div>
                </div>
            </div>
        </a>
    );
}
