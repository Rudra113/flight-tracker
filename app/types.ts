export interface Flight {
    flightNumber: string;
    airline: string;
    origin: {
        code: string;
        city: string;
        time: string; // ISO string
        timezone: string;
    };
    destination: {
        code: string;
        city: string;
        time: string; // ISO string
        timezone: string;
    };
    status: 'On Time' | 'Delayed' | 'Cancelled' | 'Arrived' | 'Scheduled';
    duration: string;
}
