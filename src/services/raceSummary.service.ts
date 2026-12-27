import type { RacerProfile } from "../types/racerProfile.types";
import type { RaceSummary } from "../types/raceSummary.types";
import { racerData } from "../data/racerProfile.data";

//Function to Find Total Lap of All RAcers
function totalLap(racerData: RacerProfile[]): number {
    let raceSession = 0;

    for (const allLap of racerData) {
        raceSession += allLap.lapTimes.length;
    }
    return raceSession;
};

//Function to Find Fastest Lap From All Racers
function fastestLap(racerData: RacerProfile[]): number {
    let fastestTime = Infinity;

    for (const racer of racerData) {
        for (const lap of racer.lapTimes) {
            if (lap < fastestTime) {
                fastestTime = lap;
            }
        }
    }
    return fastestTime;
};

//Function to Find Slowest Lap Times
function slowestLap(racerData: RacerProfile[]): number {
    let slowestTime = -Infinity;

    for (const racer of racerData) {
        for (const lap of racer.lapTimes) {
            if (lap > slowestTime) {
                slowestTime = lap;
            }
        }
    }
    return slowestTime;
};

//Function to Calculate Average time Lap
function averageLapTime(racerData: RacerProfile[]): number {
    let averageLap = 0;

    for (const racer of racerData) {
        for (const lap of racer.lapTimes) {
            averageLap += lap;
        }
    }
    return averageLap / totalLap(racerData);
};

//Function to Add New Racer
function addNewRacer(newRacer: RacerProfile): void {
    racerData.push(newRacer);
};


//Race Summary Function
function generateRaceSummary(racerData: RacerProfile[]): RaceSummary {
    //Calling All Functions
    const totalRaceLap = totalLap(racerData);
    const slowest = slowestLap(racerData);
    const fastest = fastestLap(racerData);
    const average = averageLapTime(racerData);

    //Returning all Value from Functions
    return {
        totalLaps: totalRaceLap,
        slowestLaps: slowest,
        fastestLaps: fastest,
        averageLaps: average
    };
};

//Added New Racer
const newRacer1: RacerProfile = {
    racerName: "Josh",
    team: "AF Corse",
    car: "Ferrari 296 GT3 Evo",
    lapTimes: [72.9, 73.0, 72.8, 72.9, 72.9]
};

addNewRacer(newRacer1);

//Generate All Racing Summary
const summary = generateRaceSummary(racerData);
console.log(summary);