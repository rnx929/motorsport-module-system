import { lapTimes } from "../data/lapTime.data";

//Function to Find Fastest Lap Time
export function getFastestLap(lapTimes: number[]): number {
    if (lapTimes.length === 0) {
        throw new Error("There's No Data In Array");
    }

    let fastestTime = Infinity;

    for (const allTime of lapTimes) {
        if (allTime < fastestTime) {
            fastestTime = allTime;
        }
    }
    return fastestTime;
}

const fastestResult = getFastestLap(lapTimes);
console.log(fastestResult);

//Function to Find Slowest Lap Time
export function getSlowestLap(lapTimes: number[]): number {
    let slowestTime = -Infinity;

    for (const allTime of lapTimes) {
        if (allTime > slowestTime) {
            slowestTime = allTime;
        }
    }
    return slowestTime;
}

const slowestResult = getSlowestLap(lapTimes);
console.log(slowestResult);

//Function to Find Average Lap Time
export function getAverageLap(lapTimes: number[]): number {
    let averageLapTime = 0;

    for (const allTime of lapTimes) {
        averageLapTime += allTime;
    }
    return averageLapTime / lapTimes.length;
}

const averageLapResult = getAverageLap(lapTimes);
console.log(averageLapResult);