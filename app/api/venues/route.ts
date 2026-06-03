import { NextResponse } from 'next/server';

const VENUES = [
  { name: 'SoFi Stadium',              city: 'Los Angeles',   country: 'USA',    capacity: 70240 },
  { name: 'MetLife Stadium',           city: 'New York/NJ',   country: 'USA',    capacity: 82500 },
  { name: 'AT&T Stadium',              city: 'Dallas',        country: 'USA',    capacity: 80000 },
  { name: "Levi's Stadium",            city: 'San Francisco', country: 'USA',    capacity: 68500 },
  { name: 'Hard Rock Stadium',         city: 'Miami',         country: 'USA',    capacity: 65326 },
  { name: 'Empower Field at Mile High',city: 'Denver',        country: 'USA',    capacity: 76125 },
  { name: 'Arrowhead Stadium',         city: 'Kansas City',   country: 'USA',    capacity: 76416 },
  { name: 'NRG Stadium',               city: 'Houston',       country: 'USA',    capacity: 72220 },
  { name: 'Lincoln Financial Field',   city: 'Philadelphia',  country: 'USA',    capacity: 67594 },
  { name: 'Gillette Stadium',          city: 'Boston',        country: 'USA',    capacity: 65878 },
  { name: 'Lumen Field',               city: 'Seattle',       country: 'USA',    capacity: 69000 },
  { name: 'Estadio Azteca',            city: 'Mexico City',   country: 'Mexico', capacity: 87523 },
  { name: 'Estadio Akron',             city: 'Guadalajara',   country: 'Mexico', capacity: 45000 },
  { name: 'Estadio BBVA',              city: 'Monterrey',     country: 'Mexico', capacity: 53500 },
  { name: 'BMO Field',                 city: 'Toronto',       country: 'Canada', capacity: 45736 },
  { name: 'BC Place',                  city: 'Vancouver',     country: 'Canada', capacity: 54500 },
];

export async function GET() {
  return NextResponse.json({
    tournament: 'FIFA World Cup 2026',
    total: VENUES.length,
    host_countries: ['USA', 'Mexico', 'Canada'],
    venues: VENUES,
  });
}
