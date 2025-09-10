//  till yet from these challenges i have noticed also that DB Schema design is very much important thing , if you did it in right way rest of the things will be super cool and simple
import "dotenv/config";
// connect with db first
import connectDb from "./config/db.js";
connectDb();

import challenge15 from "./challenges/update/challenge15.js";
challenge15();
