import { Request, Response } from 'express';
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import { user } from '../types/user.js';
import { readJsonFile, writeJsonFile } from "../utils/readJson";

dotenv.config();
const secretKey: string = process.env.JWT_SECRET || "privatecourt_default_secret_key";

export const login = async (req: Request, res: Response): Promise<void> => {
  const { email, password } = req.body;

  try {
    const users = await readJsonFile<user[]>("src/data/users.json");
    const foundUser = users.find(u => u.email === email);
    // console.log(foundUser)
    if (!foundUser) {
      res.status(401).json({
        success: false,
        data: null,
        msg: "Invalid credentials"
      });
      return;
    }

    const isMatch = await bcrypt.compare(password, foundUser.password);
    if (!isMatch) {
      res.status(401).json({
        success: false,
        data: null,
        msg: "Invalid credentials"
      });
      return;
    }

    const payload = {
      email: foundUser.email,
      name: foundUser.name,
    };

    const token = jwt.sign(payload, secretKey, { expiresIn: "7d" });
    console.log(token)
    res.cookie('token', token, {
      httpOnly: true,
      secure: true,       
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000, 
    });

    res.status(200).json({
      success: true,
      data: {
        name: foundUser.name,
        email: foundUser.email
      }
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({
      success: false,
      data: null,
      msg: "Internal server error"
    });
  }
};

export const register = async (req: Request, res: Response): Promise<void> => {
  const { name, email, password } = req.body;

  try {
    if (!name || !email || !password) {
      res.status(400).json({
        success: false,
        data: null,
        msg: "Name, email, and password are required"
      });
      return;
    }
    const users = await readJsonFile<user[]>("src/data/users.json");
    // console.log(users);
    if (users.some(u => u.email === email)) {
      res.status(409).json({
        success: false,
        data: null,
        msg: "Email already registered"
      });
      return;
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser: user = {
      name,
      email,
      password: hashedPassword
    };
    // console.log(newUser);

    users.push(newUser);
    await writeJsonFile<user[]>("src/data/users.json", users);
    res.status(201).json({
      success: true,
      data: {
        name: newUser.name,
        email: newUser.email
      },
      msg: "User registered successfully"
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({
      success: false,
      data: null,
      msg: "Internal server error"
    });
  }
};