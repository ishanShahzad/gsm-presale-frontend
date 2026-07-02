import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(req: Request) {
  try {
    const {
      to,
      numberOfTokens,
      amountPaid,
      transactionId,
      explorerLink,
      currencySymbol,
    } = await req.json();

    if (!to || !numberOfTokens || !amountPaid || !transactionId) {
      return NextResponse.json(
        { message: 'Missing required fields' },
        { status: 400 },
      );
    }

    const transporter = nodemailer.createTransport({
      host: 'live.smtp.mailtrap.io',
      port: 587,
      auth: {
        user: 'api',
        pass: 'ed49bbc7cb4e5cb4cd165c01ec6f248c',
      },
    });

    const emailHtml = `
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Email Template</title>
    <style>
      body {
        font-family: Arial, sans-serif;
        margin: 0;
        padding: 0;
        background-color: #f5f5f5;
      }
      .email-container {
        width: 100%;
        max-width: 600px;
        margin: 20px auto;
        background-color: #ffff;
        color: #141414;
        border-radius: 20px;
        overflow: hidden;
        padding-top: 0;
        /* background-image: url(https://fair-grade-forests.vercel.app/assets/images/email/background.png); */
        padding: 30px;
        background-size: 100% 100%;
      }

      .header {
        text-align: center;
        margin-bottom: 20px;
      }
      .header h1 {
        margin: 0;
        font-size: 28px;
        text-transform: uppercase;
      }
      .content {
        font-size: 16px;
        line-height: 1.6;
      }
      .content p {
        margin: 10px 0;
        font-size: 16px;
      }
      .content ul {
        list-style-type: disc; /* Ensures dots are displayed */
        padding-left: 20px; /* Adds space for the dots */
        margin-top: 20px;
      }
      .content ul li {
        margin: 8px 0;
      }
      .footer {
        text-align: center;
        margin-top: 40px;
        padding-bottom: 10px;
        font-size: 12px;
      }
    </style>
  </head>
  <body>
    <div class="email-container">
      <div class="section1">
        <div class="header">
          <h1>GSM Coin Purchase Confirmation!</h1>
        </div>
        <div class="content">
          <p>Hello,</p>
          <p>
            Congratulations! You have successfully purchased
            <strong>${numberOfTokens}</strong> GSM Coins.
          </p>
          <p>Transaction Details:</p>
          <ul>
            <li>
              <strong>Date of Purchase:</strong> ${new Date().toLocaleDateString()}
            </li>
            <li><strong>Number of Coins:</strong> ${numberOfTokens}</li>
            <li>
              <strong>Amount Paid:</strong> ${amountPaid} ${currencySymbol}
            </li>
            <li>
              <strong>Transaction:</strong>
              <a href="${explorerLink}" target="_black"
                >(View on Blockchain Explorer)</a
              >
            </li>
          </ul>
        </div>
        <p>
          Your purchased Coins will appear in your dashboard once the coin is
          officially launched.
        </p>
        <p>
          For your records, please keep this confirmation email.
          <span style="display: block; margin-top: 8px"
            >Thank you for choosing <strong>GSM</strong> Coins!</span
          >
        </p>

        <p>
          Best regards,
          <strong style="display: block; margin-top: 8px">GSM Team</strong>
        </p>
      </div>
    </div>
  </body>
</html>

    `;

    const data = await transporter.sendMail({
      from: '"GSM Team" <no-reply@mail.fairgradeforests.com>',
      to,
      subject: 'GSM Coin Purchase Confirmation!',
      text: `Hello,

            Congratulations! You have successfully purchased ${numberOfTokens} GSM Coins.

            Transaction Details:
            Date of Purchase: March 27, 2025
            Number of Coins: ${numberOfTokens}
            Amount Paid: ${amountPaid} USD
            Transaction ID: ${transactionId} (View on Blockchain Explorer)

            Your purchased coins will appear in your dashboard once the coin is officially launched.

            For your records, please keep this confirmation email.

            Thank you for choosing GSM Coins!

            Best regards,
            GSM Team`,
      html: emailHtml,
    });

    console.log(data, 'data');

    return NextResponse.json(
      { message: 'Email sent successfully' },
      { status: 200 },
    );
  } catch (error) {
    console.error('Error sending email:', error);
    return NextResponse.json(
      { message: 'Error sending email' },
      { status: 500 },
    );
  }
}
