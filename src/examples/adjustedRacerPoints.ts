import { racer1, racer2, racer3 } from "../data/racer.data";

//Dynamic points adjusted
racer1.addPoints(12);
racer1.addPoints(8);
try {
    racer2.deductPoint(14);
} catch (error) {
    console.log("Operation failed:", error);
};


try {
    racer2.deductPoint(22);
} catch (error) {
    console.log("Operation failed:", error);
};


try {
    racer3.deductPoint(55);
} catch (error) {
    console.log("Negative Point Not Allowed", error);
};

//Display racer info
console.log(racer1.getRacerinfo());
console.log(racer2.getRacerinfo());
console.log(racer3.getRacerinfo());