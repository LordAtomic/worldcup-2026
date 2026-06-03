export interface VenueGeo {
  lat: number;
  lon: number;
  tz: string;
  city: string;
  country: string;
}

// Keyed by lowercase venue name (partial match)
export const VENUE_GEO: Record<string, VenueGeo> = {
  'sofi':              { lat: 33.9534,  lon: -118.3392, tz: 'America/Los_Angeles', city: 'Los Angeles',   country: 'USA' },
  'metlife':           { lat: 40.8135,  lon: -74.0744,  tz: 'America/New_York',    city: 'New York/NJ',   country: 'USA' },
  'att stadium':       { lat: 32.7480,  lon: -97.0930,  tz: 'America/Chicago',     city: 'Dallas',        country: 'USA' },
  "levi":              { lat: 37.4032,  lon: -121.9698, tz: 'America/Los_Angeles', city: 'San Francisco', country: 'USA' },
  'hard rock':         { lat: 25.9580,  lon: -80.2388,  tz: 'America/New_York',    city: 'Miami',         country: 'USA' },
  'empower':           { lat: 39.7440,  lon: -105.0200, tz: 'America/Denver',      city: 'Denver',        country: 'USA' },
  'arrowhead':         { lat: 39.0489,  lon: -94.4839,  tz: 'America/Chicago',     city: 'Kansas City',   country: 'USA' },
  'nrg':               { lat: 29.6847,  lon: -95.4107,  tz: 'America/Chicago',     city: 'Houston',       country: 'USA' },
  'lincoln financial': { lat: 39.9008,  lon: -75.1675,  tz: 'America/New_York',    city: 'Philadelphia',  country: 'USA' },
  'gillette':          { lat: 42.0910,  lon: -71.2643,  tz: 'America/New_York',    city: 'Boston',        country: 'USA' },
  'lumen':             { lat: 47.5952,  lon: -122.3316, tz: 'America/Los_Angeles', city: 'Seattle',       country: 'USA' },
  'azteca':            { lat: 19.3029,  lon: -99.1505,  tz: 'America/Mexico_City', city: 'Mexico City',   country: 'Mexico' },
  'akron':             { lat: 20.6694,  lon: -103.4621, tz: 'America/Mexico_City', city: 'Guadalajara',   country: 'Mexico' },
  'bbva':              { lat: 25.6691,  lon: -100.3180, tz: 'America/Monterrey',   city: 'Monterrey',     country: 'Mexico' },
  'banorte':           { lat: 25.6900,  lon: -100.3100, tz: 'America/Monterrey',   city: 'Culiacán',      country: 'Mexico' },
  'bmo':               { lat: 43.6335,  lon: -79.4183,  tz: 'America/Toronto',     city: 'Toronto',       country: 'Canada' },
  'bc place':          { lat: 49.2768,  lon: -123.1117, tz: 'America/Vancouver',   city: 'Vancouver',     country: 'Canada' },
};

export function findVenueGeo(venueName: string): VenueGeo | null {
  const lower = venueName.toLowerCase();
  for (const [key, geo] of Object.entries(VENUE_GEO)) {
    if (lower.includes(key)) return geo;
  }
  return null;
}

// WMO weather codes → label + emoji
export const WMO: Record<number, { label: string; emoji: string }> = {
  0:  { label: 'Clear',         emoji: '☀️'  },
  1:  { label: 'Mostly Clear',  emoji: '🌤️' },
  2:  { label: 'Partly Cloudy', emoji: '⛅'  },
  3:  { label: 'Overcast',      emoji: '☁️'  },
  45: { label: 'Foggy',         emoji: '🌫️' },
  48: { label: 'Icy Fog',       emoji: '🌫️' },
  51: { label: 'Light Drizzle', emoji: '🌦️' },
  53: { label: 'Drizzle',       emoji: '🌦️' },
  55: { label: 'Heavy Drizzle', emoji: '🌧️' },
  61: { label: 'Light Rain',    emoji: '🌧️' },
  63: { label: 'Rain',          emoji: '🌧️' },
  65: { label: 'Heavy Rain',    emoji: '⛈️' },
  71: { label: 'Light Snow',    emoji: '🌨️' },
  73: { label: 'Snow',          emoji: '❄️'  },
  75: { label: 'Heavy Snow',    emoji: '🌨️' },
  80: { label: 'Showers',       emoji: '🌦️' },
  95: { label: 'Thunderstorm',  emoji: '⛈️' },
};

// Map ESPN team abbreviation → ISO-2 country code for flag CDN
export const TEAM_ISO: Record<string, string> = {
  MEX: 'mx', USA: 'us', CAN: 'ca', ARG: 'ar', BRA: 'br', GER: 'de',
  FRA: 'fr', ENG: 'gb-eng', ESP: 'es', POR: 'pt', NED: 'nl', BEL: 'be',
  ITA: 'it', URU: 'uy', COL: 'co', CHI: 'cl', ECU: 'ec', PER: 'pe',
  BOL: 'bo', PAR: 'py', VEN: 've', AUS: 'au', JPN: 'jp', KOR: 'kr',
  IRN: 'ir', SAU: 'sa', QAT: 'qa', MAR: 'ma', SEN: 'sn', GHA: 'gh',
  CMR: 'cm', NGA: 'ng', EGY: 'eg', TUN: 'tn', RSA: 'za', ALG: 'dz',
  CRO: 'hr', SRB: 'rs', SUI: 'ch', POL: 'pl', DEN: 'dk', SWE: 'se',
  NOR: 'no', UKR: 'ua', CZE: 'cz', SVK: 'sk', AUT: 'at', HUN: 'hu',
  ROU: 'ro', BIH: 'ba', SLV: 'sv', CRC: 'cr', PAN: 'pa', HON: 'hn',
  JAM: 'jm',
};
