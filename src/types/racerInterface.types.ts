export interface RacerInterface {
    id: number;
    name: string;
    team: string;
    car: string;

    getRacerInfo(): string;
};