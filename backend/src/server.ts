import express from "express";
import productRoutes from "./routes/productsRoutes";
import dotenv from "dotenv";
dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;


// app.use("/", (req, res) => {
//   res.status(200).send("OK");
// });
app.use("/api/products", productRoutes);

app.listen(PORT, () => {
  console.log(`Server running at Port number:${PORT}`);
});
