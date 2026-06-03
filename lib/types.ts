export interface TeamInfo {
  id: string;
  name: string;
  short: string;
  logo: string;
  color: string;
  score?: string | null;
  winner?: boolean | null;
  record?: string | null;
}

export interface Venue {
  name: string;
  city: string;
  country: string;
  capacity?: number;
}

export interface Match {
  id: string;
  name: string;
  shortName: string;
  round?: string | null;
  group?: string | null;
  utcDate: string;
  istDate: string;        // IST formatted: "Thu, 11 Jun 2026"
  istTime: string;        // IST time: "21:30"
  istDayKey: string;      // key for grouping: "2026-06-11"
  isLive: boolean;
  isFinished: boolean;
  clock?: string | null;
  status: string;
  statusShort: string;
  home: TeamInfo;
  away: TeamInfo;
  venue: Venue;
  broadcasts?: string[];
  winProbHome?: number | null;
  winProbAway?: number | null;
  odds?: string | null;
}

export interface MatchesByDay {
  dayKey: string;       // "2026-06-11"
  dayLabel: string;     // "Thursday, 11 June 2026"
  matches: Match[];
}

export interface StandingsRow {
  position?: number | null;
  team: string;
  teamShort: string;
  logo: string;
  teamId: string;
  played: number;
  wins: number;
  draws: number;
  losses: number;
  goalsFor: number;
  goalsAgainst: number;
  goalDifference: number;
  points: number;
  form?: string | null;
}

export interface Group {
  group: string;
  entries: StandingsRow[];
}

export interface Team {
  id: string;
  name: string;
  shortName: string;
  abbreviation: string;
  logo: string;
  color: string;
  alternateColor: string;
  location: string;
  nickname: string;
  slug: string;
}

export interface Leader {
  rank?: number | null;
  value?: number | null;
  displayValue?: string | null;
  athlete: {
    id: string;
    name: string;
    shortName: string;
    headshot: string;
    position: string;
  };
  team: {
    id: string;
    name: string;
    logo: string;
  };
}

export interface LeaderCategory {
  name: string;
  shortName: string;
  abbreviation: string;
  leaders: Leader[];
}

export interface Goal {
  time: string;
  team: string;
  teamId: string;
  player: string;
  type: string;
  homeScore?: number | null;
  awayScore?: number | null;
}

export interface Commentary {
  time: string;
  text: string;
  type: string;
  teamId: string;
}

export interface Player {
  id: string;
  name: string;
  short: string;
  number: string;
  position: string;
  starter: boolean;
  active: boolean;
  headshot: string;
}

export interface MatchDetail {
  matchId: string;
  status?: unknown;
  home: {
    team?: unknown;
    score?: string | null;
    winner?: boolean | null;
    statistics?: Array<{ name: string; label: string; displayValue: string }>;
    lineup?: Player[];
  };
  away: {
    team?: unknown;
    score?: string | null;
    winner?: boolean | null;
    statistics?: Array<{ name: string; label: string; displayValue: string }>;
    lineup?: Player[];
  };
  goals: Goal[];
  commentary: Commentary[];
  odds?: unknown;
  venue?: unknown;
  broadcasts?: unknown[];
}

export interface VenueInfo {
  name: string;
  city: string;
  country: string;
  capacity: number;
}
