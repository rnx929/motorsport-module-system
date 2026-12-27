// Racer class

export class Racer {
    public id: number;
    public name: string;
    public team: string;
    private championshipPoints: number;

    //Racer constructor
    constructor(id: number, name: string, team: string, championshipPoints: number) {
        if (championshipPoints < 0) {
            throw new Error("Point can't be negative");
        };
        this.id = id;
        this.name = name;
        this.team = team;
        this.championshipPoints = championshipPoints;
    }

    //Added racer points method
    addPoints(point: number): void {
        //Value validation
        if (point < 0) {
            throw new Error("Input point can't be negative");
        };

        this.championshipPoints += point;
    }

    //Deduct racer point method
    deductPoint(point: number): void {
        //value validation
        if (point < 0) {
            throw new Error("Input point can't be negative");
        };

        //total value validation
        if (point > this.championshipPoints) {
            throw new Error("Championship point will be negative, plese input appropriate deduct point");
        };

        this.championshipPoints -= point;
    }

    //Racer summary method
    getRacerinfo(): string {
        return `${this.id} | ${this.name} | ${this.team} | ${this.championshipPoints}`;
    }
};