console.log("🔥 THIS index.js FILE IS RUNNING");

const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();

app.use(cors());
app.use(express.json());

/* -------------------- TEST ROUTE -------------------- */
app.get("/", (req, res) => {
  res.send("Backend server is running");
});

/* -------------------- CREATE JOB -------------------- */
app.post("/jobs", (req, res) => {
  console.log("🔥 POST /jobs HIT", req.body);

  const { taskName, priority, payload } = req.body;

  const sql = `
    INSERT INTO jobs (taskName, priority, payload, status)
    VALUES (?, ?, ?, 'pending')
  `;

  db.query(
    sql,
    [taskName, priority, JSON.stringify(payload)],
    (err, result) => {
      if (err) {
        console.error("❌ DB ERROR:", err);
        return res.status(500).json({ message: "Error creating job" });
      }

      res.status(201).json({
        message: "Job created successfully",
        jobId: result.insertId
      });
    }
  );
});

/* -------------------- GET ALL JOBS -------------------- */
app.get("/jobs", (req, res) => {
  const sql = "SELECT * FROM jobs ORDER BY createdAt DESC";

  db.query(sql, (err, results) => {
    if (err) {
      console.error("❌ FETCH ERROR:", err);
      return res.status(500).json({ message: "Error fetching jobs" });
    }

    res.json(results);
  });
});

/* -------------------- RUN JOB + WEBHOOK -------------------- */
app.post("/run-job/:id", (req, res) => {
  const jobId = req.params.id;

  // 1. Set status = running
  db.query(
    "UPDATE jobs SET status = 'running' WHERE id = ?",
    [jobId],
    (err, result) => {
      if (err) {
        console.error("❌ START ERROR:", err);
        return res.status(500).json({ message: "Error starting job" });
      }

      if (result.affectedRows === 0) {
        return res.status(404).json({ message: "Job not found" });
      }

      // 2. Simulate processing
      setTimeout(async () => {
        // 3. Set status = completed
        db.query(
          "UPDATE jobs SET status = 'completed' WHERE id = ?",
          [jobId],
          async () => {
            try {
              // 4. Send webhook (using built-in fetch)
              await fetch("https://webhook.site/55680365-e036-4e96-836f-dd53a6f94bc6", {
                method: "POST",
                headers: {
                  "Content-Type": "application/json"
                },
                body: JSON.stringify({
                  jobId: jobId,
                  status: "completed"
                })
              });

              console.log("🔔 Webhook sent successfully");
            } catch (error) {
              console.error("❌ Webhook error:", error);
            }
          }
        );
      }, 3000);

      res.json({ message: "Job started" });
    }
  );
});

/* -------------------- SERVER -------------------- */
app.listen(5000, () => {
  console.log("🚀 Server listening on port 5000");
});
