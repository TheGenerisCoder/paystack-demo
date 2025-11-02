const express = require("express");

const axios = require("axios"); // node

const env = require("dotenv"); // node
env.config();

const path = require("path");

const server = express();

const cors = require("cors");
server.use(cors());

server.use(express.json());
console.log("Static files served from:", path.join(__dirname, "../public"));

server.use(express.static(path.join(__dirname, "../public")));

server.post("/checkout", async (req, res) => {
  const { email, amount } = req.body;

  const url = "https://api.paystack.co/transaction/initialize";

  try {
    const response = await axios.post(
      url,
      {
        email,
        amount: amount * 100,
        currency: "ZAR",
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.PAYSTACK_SECRETE_KEY}`,
          "Content-Type": "application/json",
        },
      }
    );
    res.status(200).json(response.data);
  } catch (error) {
    console.log(error);
  }
});
//webhook
server.post("/webhook", express.json(), (req, res) => {
  const event = req.body;

  if (event.event === "charge.success") {
    console.log(event.data);
    const payment = event.data;
  }

  res.status(200).json({ success: true });
});
server.listen(4000, () => {
  console.log("The server is running live on 4000...");
});
