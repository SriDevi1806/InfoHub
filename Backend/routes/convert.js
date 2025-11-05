const express = require("express");
const axios = require("axios");
const router = express.Router();

router.get("/", async (req, res) => {
  const { amount, from = "INR", to = "USD" } = req.query;

  if (!amount || isNaN(amount)) {
    return res.status(400).json({ error: "Invalid amount" });
  }

  try {
    // Primary API
    const url = `https://api.exchangerate.host/convert?from=${from}&to=${to}&amount=${amount}`;
    const response = await axios.get(url);

    let result = response.data?.result;
    let rate = response.data?.info?.rate;

    // Backup if missing result
    if (!result || typeof result !== "number") {
      console.warn("💱 Primary API failed, using fallback source");
      const fallbackUrl = `https://open.er-api.com/v6/latest/${from}`;
      const fallbackRes = await axios.get(fallbackUrl);
      rate = fallbackRes.data?.rates?.[to];
      result = Number(amount) * rate;
    }

    if (!rate) throw new Error("No valid rate found");

    res.json({ result, rate });
  } catch (err) {
    console.error("💸 Currency conversion error:", err.message);
    res.status(500).json({
      error:
        "Currency conversion failed. Please retry after a few seconds.",
    });
  }
});

module.exports = router;
