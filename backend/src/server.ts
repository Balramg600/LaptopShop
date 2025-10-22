import express from "express";
import productRoutes from "./routes/productsRoutes";
import usersRoutes from "./routes/usersRoutes"
import dotenv from "dotenv";
import cors from "cors";
dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;
app.use(express.json());
app.use(cors());
// app.use("/", (req, res) => {
//   res.status(200).send("OK");
// });

app.use("/api/", productRoutes);
app.use("/api/users", usersRoutes);

app.listen(PORT, () => {
  console.log(`Server running at Port number:${PORT}`);
});
