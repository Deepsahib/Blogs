import { randomInt } from "node:crypto";

export const generateRandomCode = () => {
    return randomInt(100000, 1000000);
};

