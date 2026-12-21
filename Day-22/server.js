const express = require("express");
const mongoose = require("mongoose");
const productModel = require("./models/product.model");

const app = express();

app.use(express.json());

app.get("/api/products", async (req, res) => {
  try {
    const products = await productModel.find({});

    res.status(200).json({
      message: "Products Fetched.",
      products,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

app.get("/api/products/:id", async (req, res) => {
  const { id } = req.params;
  try {
    const product = await productModel.findById({
      _id: id,
    });

    res.status(200).json({
      message: "Single Product Fetched.",
      product,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

app.post("/api/products", async (req, res) => {
  try {
    const product = await productModel.create(req.body);
    res.status(200).json({
      message: "Product Created",
      product,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

mongoose
  .connect("mongodb://localhost:27017/myDB")
  .then(() => {
    console.log("Connected to the Data Base.......");

    app.listen(3000, () => {
      console.log("Server is Running On PORT:3000........");
    });
  })
  .catch(() => {
    console.log("Connection Faild");
  });

app.get("/", (req, res) => {
  res.send("Hello World");
});
