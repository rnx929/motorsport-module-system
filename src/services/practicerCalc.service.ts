import type { RaceSession } from "../types/practiceSession.type";

//Function to calculate practicer
export function getPracticer(sessions: RaceSession[]): number {
    return sessions.length;
};