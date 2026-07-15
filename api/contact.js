const nodemailer = require("nodemailer");

module.exports = async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });

  const { name, phone, email, business, projectType, budget, message, language } = req.body || {};
  if (!name || !phone || !email || !projectType || !message) {
    return res.status(400).json({ error: "Missing required fields" });
  }

  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  if (!user || !pass) return res.status(503).json({ error: "SMTP is not configured" });

  const transport = nodemailer.createTransport({
    service: "gmail",
    auth: { user, pass }
  });

  const ownerText = `New NG Visuals quote request

Name: ${name}
Phone: ${phone}
Email: ${email}
Business: ${business || "Not provided"}
Project: ${projectType}
Budget: ${budget || "Not provided"}

Message:
${message}`;

  const confirmationFr = `Bonjour ${name},

Merci pour votre demande auprès de NG Visuals. Votre message a bien été reçu.

Projet : ${projectType}
Entreprise : ${business || "Non précisée"}

Je vais examiner votre demande et vous répondre avec une première estimation ou les questions nécessaires.

Alexandar Goranov
NG Visuals
+32 468 19 35 17
alexandar.ngoranov@gmail.com`;

  const confirmationEn = `Hello ${name},

Thank you for contacting NG Visuals. Your request has been received.

Project: ${projectType}
Business: ${business || "Not provided"}

I will review your request and reply with an initial estimate or any necessary questions.

Alexandar Goranov
NG Visuals
+32 468 19 35 17
alexandar.ngoranov@gmail.com`;

  await transport.sendMail({
    from: `"NG Visuals Website" <${user}>`,
    to: "alexandar.ngoranov@gmail.com",
    replyTo: email,
    subject: `New quote request — ${projectType} — ${name}`,
    text: ownerText
  });

  await transport.sendMail({
    from: `"NG Visuals" <${user}>`,
    to: email,
    subject: language === "fr" ? "Votre demande a bien été reçue — NG Visuals" : "Your request has been received — NG Visuals",
    text: language === "fr" ? confirmationFr : confirmationEn
  });

  return res.status(200).json({ ok: true });
};
