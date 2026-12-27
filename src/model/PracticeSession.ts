import type { RaceSession } from "../types/practiceSession.type";

export class PracticeSession implements RaceSession {
    public sessionId: number;
    public trackName: string;
    public status: string;
    public racer: string

    constructor(sessionId: number, trackName: string, status: string, racer: string) {
        this.sessionId = sessionId;
        this.trackName = trackName;
        this.status = status;
        this.racer = racer;
    }

    getPracticeInfo(): string {
        return `${this.sessionId} | ${this.trackName} | ${this.status} | ${this.racer}`;
    }
};