import crypto from "node:crypto";

export const generateRandomCode = () => {
    return crypto.randomBytes(32).toString("hex");
};

let ans=generateRandomCode();
