const express = require("express");
const cors = require("cors");
require("dotenv").config();
const axios = require("axios");

const app = express();
app.use(cors());
app.use(express.json());

const EMAIL = "nidhi0501.be23@chitkara.edu.in"; 

// ---------- HEALTH ----------
app.get("/health", (req, res) => {
  res.json({
    is_success: true,
    official_email: EMAIL
  });
});

// ---------- HELPERS ----------
const fibonacci = (n) => {
  let arr = [0, 1];
  for (let i = 2; i < n; i++) {
    arr.push(arr[i - 1] + arr[i - 2]);
  }
  return arr.slice(0, n);
};

const isPrime = (num) => {
  if (num < 2) return false;
  for (let i = 2; i <= Math.sqrt(num); i++)
    if (num % i === 0) return false;
  return true;
};

const lcm = (arr) => {
  const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
  const lcm2 = (a, b) => (a * b) / gcd(a, b);
  return arr.reduce((a, b) => lcm2(a, b));
};

const hcf = (arr) => {
  const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
  return arr.reduce((a, b) => gcd(a, b));
};

// ---------- POST /bfhl ----------
app.post("/bfhl", async (req, res) => {
  try {
    const body = req.body;

    let result;

    if (body.fibonacci) {
      result = fibonacci(body.fibonacci);
    }
    else if (body.prime) {
      result = body.prime.filter(isPrime);
    }
    else if (body.lcm) {
      result = lcm(body.lcm);
    }
    else if (body.hcf) {
      result = hcf(body.hcf);
    }
    else if (body.AI) {
      const response = await axios.post(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${process.env.GEMINI_KEY}`,
        {
          contents: [{ parts: [{ text: body.AI }] }]
        }
      );

      result =
        response.data.candidates[0].content.parts[0].text.split(" ")[0];
    }
    else {
      return res.status(400).json({
        is_success: false
      });
    }

    res.json({
      is_success: true,
      official_email: EMAIL,
      data: result
    });

  } catch (err) {
    res.status(500).json({ is_success: false });
  }
});

app.listen(3000, () => console.log("Server running"));
