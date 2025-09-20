// utils/emailHelper.js
import nodemailer from 'nodemailer'

import { createConnection } from '@configs/dbConnect'

export const sendEmail = async ({ to, subject, html }) => {
  try {
    // Fetch email configuration from the database
    const db = await createConnection()

    const [rows] = await db.query(
      `SELECT mail_protocol, email_auth, mail_host, mail_port, mail_sender_id, mail_username, mail_password, mail_security, mail_dispaly_name FROM email_settings`
    )

    if (rows.length === 0) {
      throw new Error('Email configuration not found in the database.')
    }

    const config = rows[0]

    // Configure the email transporter
    const transporter = nodemailer.createTransport({
      host: config.mail_host,
      port: parseInt(config.mail_port, 10),
      secure: false, // SSL/TLS
      auth: {
        user: config.mail_username,
        pass: config.mail_password
      }
    })

    // Handle multiple or single recipients
    const recipients = Array.isArray(to) ? to : [to]

    const results = []

    for (const recipient of recipients) {
      const mailOptions = {
        from: `${config.mail_dispaly_name} <${config.mail_sender_id}>`,
        to: recipient,
        subject,
        html
      }

      const info = await transporter.sendMail(mailOptions)

      results.push({ recipient, success: true, info })
    }

    return { success: true, results }
  } catch (error) {
    console.error('Error sending emails:', error)

    return { success: false, error: error.message }
  }
}
