const nodemailer = require('nodemailer');
require('dotenv').config();

// To switch between email providers, change SERVICE in your .env file:
// SERVICE=zoho    (for Zoho Mail - current setting)
// SERVICE=gmail   (for Gmail)

// Simple function to send email
async function sendEmail(to, subject, message) {
  try {
    // Get service from .env file
    const service = process.env.SERVICE;
    
    let transporterConfig;
    
    if (service.toLowerCase() === 'gmail') {
      // Gmail configuration
      transporterConfig = {
        service: 'gmail',
        auth: {
          user: process.env.EMAIL,
          pass: process.env.APP_PASSWORD
        }
      };
    } else {
      // Zoho configuration (default)
      transporterConfig = {
        host: "smtp.zoho.in",
        port: 587,
        secure: false,
        auth: {
          user: process.env.EMAIL,
          pass: process.env.APP_PASSWORD
        }
      };
    }

    // Create transporter
    const transporter = nodemailer.createTransport(transporterConfig);

    // Send email
    const info = await transporter.sendMail({
      from: process.env.EMAIL,
      to: to,
      subject: subject,
      text: message,
      html: `<p>${message}</p>`
    });

    console.log('✅ Email sent successfully!');
    console.log('Message ID:', info.messageId);
    return true;

  } catch (error) {
    console.error('❌ Error:', error.message);
    return false;
  }
}

// Example: Send email to someone
async function main() {
  // Send email to harshvirat894@gmail.com
  await sendEmail(
    'harshvirat894@gmail.com',           // To
    'Hello from Node.js!',               // Subject
    'This is a simple test email sent using nodemailer.'  // Message
  );
}

// Run the example
main();