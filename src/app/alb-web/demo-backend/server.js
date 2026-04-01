// server.js
const express = require("express");
const cors = require("cors");
const { Pool } = require("pg");

const app = express();

// -------------------------------
// MIDDLEWARE
// -------------------------------
app.use(cors());
app.use(express.json()); // Parse JSON bodies

// -------------------------------
// POSTGRESQL CONNECTION
// -------------------------------
const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "demo_requests",
  password: "leavemealone",
  port: 5432,
});

// -------------------------------
// HELPER: INSERT QUERY
// -------------------------------
const insertData = async (table, fields, values) => {
  const placeholders = values.map((_, i) => `$${i + 1}`).join(", ");
  const query = `INSERT INTO ${table} (${fields.join(", ")}) VALUES (${placeholders})`;
  return pool.query(query, values);
};

// -------------------------------
// REQUEST PRICING ENDPOINT
// -------------------------------
app.post("/request-pricing", async (req, res) => {
  try {
    const data = req.body;
    console.log("Pricing request:", data);

    await insertData(
      "request_pricing",
      [
        "first_name",
        "last_name",
        "email",
        "phone",
        "company",
        "hear_about",
        "billing_reduction",
        "attorneys",
        "billing_system",
        "client_guidelines"
      ],
      [
        data.firstName,
        data.lastName,
        data.email,
        data.phone,
        data.company,
        data.hearAbout,
        data.billingReduction,
        data.attorneys,
        data.billingSystem,
        data.clientGuidelines
      ]
    );

    res.json({ message: "Pricing request saved successfully" });
  } catch (err) {
    console.error("DATABASE ERROR (pricing):", err);
    res.status(500).json({ message: "Error saving pricing request" });
  }
});

// -------------------------------
// SCHEDULE DEMO ENDPOINT
// -------------------------------
app.post("/schedule-demo", async (req, res) => {
  try {
    const data = req.body;
    console.log("Schedule demo request:", data);

    await insertData(
  "schedule_demo",
  [
    "first_name",
    "last_name",
    "email",
    "phone",
    "company",
    "hear_about",
    "demo_date",
    "demo_time",
    "terms"
  ],
  [
    data.firstName,
    data.lastName,
    data.email,
    data.phone,
    data.company,
    data.hearAbout,
    data.demoDate,
    data.demoTime,
    data.terms
  ]
    );

    res.json({ message: "Demo scheduled successfully" });
  } catch (err) {
    console.error("DATABASE ERROR (demo):", err);
    res.status(500).json({ message: "Error saving demo request" });
  }
});

// -------------------------------
// START SERVER
// -------------------------------
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

// -------------------------------
// CONTACT FORM ENDPOINT
// -------------------------------
app.post("/contact", async (req, res) => {
  try {
    const data = req.body;
    console.log("Contact form:", data);

    await insertData(
      "contact_messages", // 👈 create this table
      ["name", "email", "phone", "message"],
      [
        data.name,
        data.email,
        data.phone,
        data.message
      ]
    );

    res.json({ message: "Message saved successfully" });
  } catch (err) {
    console.error("DATABASE ERROR (contact):", err);
    res.status(500).json({ message: "Error saving contact message" });
  }
});