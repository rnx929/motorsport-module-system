//Anything related to vehicle things

export class Vehicle {
    public readonly manufacturer: string;
    public readonly model: string;
    public year: number;
    public engineConfig: string;
    public engineCC: number;

    //vehicle constructor
    constructor(manufacturer: string, model: string, year: number, engineConfig: string, engineCC: number) {
        this.manufacturer = manufacturer;
        this.model = model;
        this.year = year;
        this.engineConfig = engineConfig;
        this.engineCC = engineCC;
    }

    //Vehicle info
    public getVehicleInfo(): string {
        return `${this.manufacturer} | ${this.model} | ${this.year} | ${this.engineConfig} | ${this.engineCC}`;
    };
};