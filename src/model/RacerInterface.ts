import type { RacerInterface } from "../types/racerInterface.types";

export class Racer implements RacerInterface {
    public id: number;
    public name: string;
    public team: string;
    public car: string;
    private championshipPoints: number;

    //Racer constructor
    constructor(id: number, name: string, team: string, car: string, championshipPoints: number) {
        if (championshipPoints < 0) {
            throw new Error("Championship Point can't be negative");
        }
        this.id = id;
        this.name = name;
        this.team = team;
        this.car = car;
        this.championshipPoints = championshipPoints;
    };

    getRacerInfo(): string {
        return `${this.id} | ${this.name} | ${this.team} | ${this.car} | ${this.championshipPoints}`;
    };
};