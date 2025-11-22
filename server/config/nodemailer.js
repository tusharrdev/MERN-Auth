import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
    host: 'smtp-relay.brevo.com',
    port: 587,
    auth: {
        user: process.env.SMTP_USER,  // Your Brevo email address
        pass: process.env.SMTP_PASS,  // Your Brevo API key (not password)
    },
});

export default transporter;
