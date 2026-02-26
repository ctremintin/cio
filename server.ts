import express from "express";
import { createServer as createViteServer } from "vite";
import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Route for Certification Registration
  app.post("/api/register-certification", async (req, res) => {
    const { name, email, company, score, answers, type } = req.body;
    const isFullExam = type === 'FULL_EXAM';

    try {
      // Configure your SMTP transporter here
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: parseInt(process.env.SMTP_PORT || "587"),
        secure: process.env.SMTP_SECURE === "true",
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        },
      });

      const examTitle = isFullExam ? "EXAMEN COMPLET" : "TEST D'EXEMPLE";
      const mailOptions = {
        from: `"CIO Certification" <${process.env.SMTP_USER}>`,
        to: "cedric.tremintin@gmail.com",
        subject: `[${examTitle}] Inscription Certification : ${name}`,
        text: `
          Nouvelle inscription à la certification IA Advanced (${examTitle}) :
          
          Nom : ${name}
          Email : ${email}
          Entreprise : ${company}
          Score obtenu : ${score}%
          
          Détails des réponses : ${JSON.stringify(answers, null, 2)}
        `,
        html: `
          <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #eee; padding: 20px; border-radius: 10px;">
            <h2 style="color: #1F5EFF;">Nouvelle inscription Certification</h2>
            <p style="background: #f4f4f4; padding: 10px; border-radius: 5px; font-weight: bold; color: #333;">Type : ${examTitle}</p>
            <p><strong>Nom :</strong> ${name}</p>
            <p><strong>Email :</strong> ${email}</p>
            <p><strong>Entreprise :</strong> ${company}</p>
            <p><strong>Score obtenu :</strong> ${score}%</p>
            <hr style="border: 0; border-top: 1px solid #eee; margin: 20px 0;">
            <p style="font-size: 12px; color: #666;">Ceci est un message automatique du site CIO Consulting.</p>
          </div>
        `,
      };

      await transporter.sendMail(mailOptions);
      res.status(200).json({ message: "Success" });
    } catch (error) {
      console.error("Email error:", error);
      // Even if email fails, we might want to log it and return success to user 
      // or return error depending on requirements. 
      // For now, let's return error to be sure we know if it fails.
      res.status(500).json({ error: "Failed to send email" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static("dist"));
    app.get("*", (req, res) => {
      res.sendFile("dist/index.html", { root: "." });
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
