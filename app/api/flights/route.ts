import { NextResponse } from 'next/server';
import { Flight } from '@/app/types';

const MOCK_FLIGHTS: Flight[] = [
    {
        flightNumber: 'AA123',
        airline: 'American Airlines',
        origin: {
            code: 'JFK',
            city: 'New York',
            time: '2025-11-21T14:00:00-05:00',
            timezone: 'America/New_York',
        },
        destination: {
            code: 'LHR',
            city: 'London',
            time: '2025-11-22T02:00:00+00:00',
            timezone: 'Europe/London',
        },
        status: 'On Time',
        duration: '7h 00m',
    },
    {
        flightNumber: 'BA456',
        airline: 'British Airways',
        origin: {
            code: 'LHR',
            city: 'London',
            time: '2025-11-21T10:00:00+00:00',
            timezone: 'Europe/London',
        },
        destination: {
            code: 'JFK',
            city: 'New York',
            time: '2025-11-21T13:00:00-05:00',
            timezone: 'America/New_York',
        },
        status: 'Delayed',
        duration: '8h 00m',
    },
    {
        flightNumber: 'SQ321',
        airline: 'Singapore Airlines',
        origin: {
            code: 'SIN',
            city: 'Singapore',
            time: '2025-11-21T23:00:00+08:00',
            timezone: 'Asia/Singapore',
        },
        destination: {
            code: 'LHR',
            city: 'London',
            time: '2025-11-22T05:30:00+00:00',
            timezone: 'Europe/London',
        },
        status: 'On Time',
        duration: '13h 30m',
    },
    {
        flightNumber: 'EK201',
        airline: 'Emirates',
        origin: {
            code: 'DXB',
            city: 'Dubai',
            time: '2025-11-21T08:30:00+04:00',
            timezone: 'Asia/Dubai',
        },
        destination: {
            code: 'JFK',
            city: 'New York',
            time: '2025-11-21T14:25:00-05:00',
            timezone: 'America/New_York',
        },
        status: 'On Time',
        duration: '14h 55m',
    },
    {
        flightNumber: 'JL006',
        airline: 'Japan Airlines',
        origin: {
            code: 'HND',
            city: 'Tokyo',
            time: '2025-11-21T11:05:00+09:00',
            timezone: 'Asia/Tokyo',
        },
        destination: {
            code: 'JFK',
            city: 'New York',
            time: '2025-11-21T10:00:00-05:00',
            timezone: 'America/New_York',
        },
        status: 'Scheduled',
        duration: '12h 55m',
    },
    {
        flightNumber: 'QF1',
        airline: 'Qantas',
        origin: {
            code: 'SYD',
            city: 'Sydney',
            time: '2025-11-21T15:55:00+11:00',
            timezone: 'Australia/Sydney',
        },
        destination: {
            code: 'LHR',
            city: 'London',
            time: '2025-11-22T06:35:00+00:00',
            timezone: 'Europe/London',
        },
        status: 'Delayed',
        duration: '23h 40m',
    },
    {
        flightNumber: 'AF022',
        airline: 'Air France',
        origin: {
            code: 'CDG',
            city: 'Paris',
            time: '2025-11-21T08:30:00+01:00',
            timezone: 'Europe/Paris',
        },
        destination: {
            code: 'JFK',
            city: 'New York',
            time: '2025-11-21T10:55:00-05:00',
            timezone: 'America/New_York',
        },
        status: 'On Time',
        duration: '8h 25m',
    },
    {
        flightNumber: 'LH400',
        airline: 'Lufthansa',
        origin: {
            code: 'FRA',
            city: 'Frankfurt',
            time: '2025-11-21T11:00:00+01:00',
            timezone: 'Europe/Berlin',
        },
        destination: {
            code: 'JFK',
            city: 'New York',
            time: '2025-11-21T13:40:00-05:00',
            timezone: 'America/New_York',
        },
        status: 'Cancelled',
        duration: '8h 40m',
    }
];

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);
    const query = searchParams.get('flightNumber');

    if (!query) {
        return NextResponse.json({ error: 'Flight number is required' }, { status: 400 });
    }

    const flight = MOCK_FLIGHTS.find((f) => f.flightNumber.toLowerCase() === query.toLowerCase());

    if (!flight) {
        return NextResponse.json({ error: 'Flight not found' }, { status: 404 });
    }

    return NextResponse.json(flight);
}
