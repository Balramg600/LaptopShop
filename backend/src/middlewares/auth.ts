// import { Request, Response, NextFunction } from "express";
// import jwt, { JwtPayload } from "jsonwebtoken";
// import dotenv from "dotenv";
// import { user } from '../types/user.js';
// import { readJsonFile } from "../utils/readJson";

// dotenv.config();

// const secretKey: string = process.env.JWT_SECRET || "privatecourt_default_secret_key";



// export const authenticateClient = async (
//   req: Request,
//   res: Response,
//   next: NextFunction
// ): Promise<void> => {
//   try {
//     const authHeader = req.header("authorization");
//     if (!authHeader || !authHeader.startsWith("Bearer ")) {
//       res.status(401).json({ message: "Access Denied. No token provided." });
//       return;
//     }
//     const token = authHeader.slice(7);

//     const verified = jwt.verify(token, secretKey) as JwtPayload;
//     if (!verified.id) {
//       res.status(403).json({ message: "Invalid Token" });
//       return;
//     }


//     if (false){
//       res.status(403).json({ message: "Invalid Token" });
//       return;
//     }

//     next();
//   } catch (error: any) {
//     if (error.name === "TokenExpiredError") {
//       res.status(401).json({ message: "Token expired" });
//     } else {
//       res.status(403).json({ message: "Invalid Token" });
//     }
//   }
// };
