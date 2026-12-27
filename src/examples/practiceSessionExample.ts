import { practicer1, practicer2, practicer3 } from "../data/practicer.data";
import type { RaceSession } from "../types/practiceSession.type";
import { getPracticer } from "../services/practicerCalc.service";


//Displaying the object
console.log(practicer1.getPracticeInfo());
console.log(practicer2.getPracticeInfo());
console.log(practicer3.getPracticeInfo());

//Call function to calculate sessions
const practiceSession: RaceSession[] = [
    practicer1, practicer2, practicer3
];
//Displyaing sessons
console.log(getPracticer(practiceSession)); 