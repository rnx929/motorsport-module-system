import type { RaceResultStatus } from "../types/raceStatus.types";

//Build Function to Validate Race Result
export function validateRaceResult(numberOfLaps: number): RaceResultStatus {
    if (numberOfLaps < 0 || numberOfLaps > 55) {
        throw new Error("Invalid Number of Laps");
    }

    if (numberOfLaps === 55) {
        return "finished";
    }

    if (numberOfLaps === 0) {
        return "dns";
    }

    return "dnf";
}

let validationResult = validateRaceResult(55);
console.log(validationResult);

validationResult = validateRaceResult(0);
console.log(validationResult);

validationResult = validateRaceResult(24);
console.log(validationResult);