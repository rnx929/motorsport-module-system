import type { RacerGrade } from "../types/racerGrade.types";
import type { Racer } from "../types/racer.types";
import { gradeBronze, gradeSilver, gradeGold } from "../data/racerGrade.data";

//Build Function to call the object
export function racerRetrieve(grade: RacerGrade): Racer {
    if (grade === "gold") {
        return gradeGold;
    }
    if (grade === "silver") {
        return gradeSilver;
    }
    if (grade === "bronze") {
        return gradeBronze;
    }
    throw new Error("The grade isn't available");
}

console.log("Choose driver grade either gold, silver, or bronze!")

let retrievedData = racerRetrieve("gold");
//update Racer garde
retrievedData = racerRetrieve("bronze");
console.log(retrievedData);