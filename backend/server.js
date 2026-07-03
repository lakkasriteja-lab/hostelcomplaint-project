process.env.NODE_TLS_REJECT_UNAUTHORIZED = "0";
const express = require("express");
const cors = require("cors");
const pool = require("./db");
const multer = require("multer");
const nodemailer = require("nodemailer");

const app = express();
const transporter = nodemailer.createTransport({

  host: "smtp.gmail.com",

  port: 587,

  secure: false,

  auth: {
    user: "hostelcomplaintproject@gmail.com",
    pass: "pjxfiuhvlodecaem"
  },

  tls: {
    rejectUnauthorized: false
  }

});
app.use(cors());
app.use(express.json());

app.use(
  "/uploads",
  express.static("uploads")
);

/* =========================
   MULTER CONFIGURATION
========================= */

const storage = multer.diskStorage({

  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },

  filename: (req, file, cb) => {
    cb(
      null,
      Date.now() + "-" + file.originalname
    );
  }

});

const upload = multer({ storage });

/* =========================
   1. POST COMPLAINT
========================= */

app.post(
  "/complaint",
  upload.single("image"),
  async (req, res) => {

    try {

      const {
        student_name,
        room_no,
        complaint,
        category,
        priority
      } = req.body;

      const image_url =
        req.file
          ? req.file.filename
          : null;

      await pool.query(
        `INSERT INTO complaints
        (
          student_name,
          room_no,
          complaint,
          category,
          priority,
          status,
          image_url
        )
        VALUES ($1,$2,$3,$4,$5,$6,$7)`,

        [
          student_name,
          room_no,
          complaint,
          category,
          priority,
          "Pending",
          image_url
        ]
      );
      transporter.sendMail({

  from: "hostelcomplaintproject@gmail.com",

  to: "hostelcomplaintproject@gmail.com",

  subject: "New Hostel Complaint Registered",

  text:
`New Complaint Received

Student: ${student_name}

Room: ${room_no}

Complaint:
${complaint}`

})
.then(() => {
  console.log("Email Sent");
})
.catch((err) => {
  console.log("Email Error:", err);
});

res.send("Complaint Added");

} catch (err) {

  console.log(err);

  res.status(500).send(err.message);

}

}
);

/* =========================
   2. GET ALL COMPLAINTS
========================= */

app.get("/complaints", async (req, res) => {

  try {

    const result = await pool.query(
      "SELECT * FROM complaints ORDER BY id DESC"
    );

    res.json(result.rows);

  } catch (err) {
    console.log(err.message);
  }

});

/* =========================
   3. UPDATE STATUS
========================= */

app.put("/complaint/:id", async (req, res) => {

  try {

    const id = req.params.id;

    await pool.query(
      "UPDATE complaints SET status='Resolved', resolved_at=NOW() WHERE id=$1",
      [id]
    );

    res.send("Updated");

  } catch (err) {
    console.log(err.message);
  }

});

/* =========================
   4. AUTO DELETE
========================= */

app.delete("/cleanup", async (req, res) => {

  try {

    await pool.query(
      "DELETE FROM complaints WHERE status='Resolved' AND resolved_at < NOW() - INTERVAL '7 days'"
    );

    res.send("Old resolved complaints deleted");

  } catch (err) {
    console.log(err.message);
  }

});

/* ========================= */

app.listen(5000, () => {
  console.log("Server running on 5000");
});