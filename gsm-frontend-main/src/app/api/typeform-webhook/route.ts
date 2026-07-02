import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(req: Request) {
  try {
    const payload = await req.json();
    const answers = payload.form_response?.answers;
    const fields = payload.form_response?.definition?.fields;

    // Helper to get answer by title
    const getAnswerByTitle = (title: string) => {
      const field = fields?.find((f: any) =>
        f.title.toLowerCase().includes(title.toLowerCase()),
      );
      if (!field) return null;
      const answer = answers?.find((a: any) => a.field.id === field.id);
      return answer;
    };

    const fullName = getAnswerByTitle('What is your full name?')?.text;
    const to = getAnswerByTitle('What is your email address?')?.email;
    const amountPaid = getAnswerByTitle('Amount Paid (US$)?')?.text;
    const proofFileUrl = getAnswerByTitle(
      'Please upload proof of payment.',
    )?.file_url;
    const transferMethod = getAnswerByTitle(
      'How would you like to transfer funds?',
    )?.choice?.label;
    const cryptoMethod = getAnswerByTitle(
      'Please select your preferred Crypto payment method.',
    )?.choice?.label;
    const txHash = getAnswerByTitle(
      'Please provide the transaction hash for reference.',
    )?.text;

    if (!to || !amountPaid || !fullName || !transferMethod) {
      return NextResponse.json(
        { message: 'Missing required fields from Typeform submission' },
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

    const emailHtml = ` <html lang="en">
        <head>
          <meta charset="UTF-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1.0" />
          <title>Email Template</title>
          <style>
            body {
              font-family: Arial, sans-serif;
              background-color: #f5f5f5;
              margin: 0;
              padding: 0;
            }
            .email-container {
              max-width: 600px;
              margin: 20px auto;
              background-color: #c9fa49;
              border-radius: 20px;
              padding: 30px;
              background-image: url(https://fair-grade-forests.vercel.app/assets/images/email/background.png);
              background-size: 100% 100%;
              color: #141414;
            }
            .header h1 {
              text-align: center;
              font-size: 28px;
              text-transform: uppercase;
              margin-bottom: 20px;
            }
            .content p {
              font-size: 16px;
              line-height: 1.6;
            }
            .content ul {
              list-style-type: disc;
              padding-left: 20px;
              margin-top: 20px;
            }
            .footer {
              text-align: center;
              margin-top: 40px;
              font-size: 12px;
            }
          </style>
        </head>
        <body>
          <div class="email-container">
            <div class="header">
              <h1>FGF Coin Payment Confirmation!</h1>
            </div>
            <div class="content">
              <p>Hello ${fullName},</p>
              <p>Thank you for submitting your payment for FGF Coins.</p>
              <p>Payment Details:</p>
              <ul>
                <li><strong>Date of Payment:</strong> ${new Date().toLocaleDateString()}</li>
                <li><strong>Transfer Method:</strong> ${
                  transferMethod || cryptoMethod
                }</li>
                <li><strong>Amount Paid:</strong> ${amountPaid} USD</li>
                ${
                  proofFileUrl &&
                  `<li><strong>Proof of Payment:</strong> <a href="${proofFileUrl}" target="_blank">View Uploaded File</a></li>`
                }
                ${
                  txHash &&
                  `<li>
                            <strong>Transaction:</strong>
                            <a
                                href="https://basescan.org/tx/${txHash}"
                                target="_black"
                            >
                                (View on Blockchain Explorer)
                            </a>
                        </li>`
                }
              </ul>
              <p>We will verify your payment and get back to you within 48 hours. Please note that it may take longer in some cases. Your purchased Coins will appear on your dashboard once the coin is officially launched.</p>
              <p>Thank you for choosing <strong>FGF</strong> Coins!</p>
              <p>Best regards,<br/><strong>FGF Team</strong></p>
            </div>
          </div>
        </body>
      </html>`;

    await transporter.sendMail({
      from: '"FGF Team" <no-reply@mail.fairgradeforests.com>',
      to,
      subject: 'Payment Confirmation Received',
      html: emailHtml,
    });

    return NextResponse.json(
      { message: 'Email sent successfully' },
      { status: 200 },
    );
  } catch (error: any) {
    console.error('Error sending email:', error);
    return NextResponse.json(
      {
        message: 'Failed to process form submission',
        error: error.message,
      },
      { status: 500 },
    );
  }
}
