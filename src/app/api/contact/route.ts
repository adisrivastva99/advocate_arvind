import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(req: Request) {
  try {
    const data = await req.json();

    const {
      name,
      email,
      phone,
      caseType,
      category,
      primaryGoal,
      situation,
      noticeStatus,
      deadlines,
      budget,
      timeline,
      accommodations,
      additionalInfo,
    } = data;

    // Validate essential fields
    if (!name || !email || !caseType) {
      return NextResponse.json(
        { message: "Missing required fields" },
        { status: 400 }
      );
    }

    // Check if using placeholder credentials
    if (
      !process.env.SMTP_EMAIL ||
      process.env.SMTP_EMAIL === "your-email@gmail.com"
    ) {
      console.log(
        "MOCK EMAIL: Skipping actual email sending because SMTP credentials are not configured. Received data:",
        data
      );
      // Simulate network delay
      await new Promise((resolve) => setTimeout(resolve, 1000));
      return NextResponse.json(
        { message: "Mock consultation request sent successfully!" },
        { status: 200 }
      );
    }

    // Configure Nodemailer transporter
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.SMTP_EMAIL,
        pass: process.env.SMTP_PASSWORD,
      },
    });

    // Format Accommodations array to a comma separated string if available
    const accString = Array.isArray(accommodations)
      ? accommodations.join(", ")
      : "None selected";

    // Setup email data
    const mailOptions = {
      from: process.env.SMTP_EMAIL,
      to: process.env.RECEIVER_EMAIL || process.env.SMTP_EMAIL, // Fallback to SMTP_EMAIL if RECEIVER_EMAIL isn't configured
      subject: `New Legal Consultation Request from ${name}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; padding: 20px; border: 1px solid #eaeaea; border-radius: 10px; color: #333;">
          <h2 style="color: #00B8CC;">New Consultation Form Submission</h2>
          <p>You have received a new consultation request from your website.</p>
          <hr style="border: none; border-top: 1px solid #eaeaea; margin: 20px 0;" />
          
          <h3 style="margin-bottom: 10px; color: #444;">Client Information</h3>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> <a href="mailto:${email}">${email}</a></p>
          <p><strong>Phone:</strong> ${phone || "Not provided"}</p>
          
          <h3 style="margin-top: 25px; margin-bottom: 10px; color: #444;">Case Details</h3>
          <p><strong>Case Type:</strong> ${caseType}</p>
          <p><strong>Category:</strong> ${category}</p>
          <p><strong>Primary Goal:</strong> ${primaryGoal}</p>
          
          <h3 style="margin-top: 25px; margin-bottom: 10px; color: #444;">Situation Synopsis</h3>
          <p style="background: #f9f9f9; padding: 15px; border-left: 4px solid #00E5FF; border-radius: 4px;">${situation}</p>
          
          <h3 style="margin-top: 25px; margin-bottom: 10px; color: #444;">Urgency & Status</h3>
          <p><strong>Notice Status:</strong> ${noticeStatus}</p>
          <p><strong>Deadlines:</strong> ${deadlines || "None mentioned"}</p>
          <p><strong>Timeline:</strong> ${timeline}</p>
          
          <h3 style="margin-top: 25px; margin-bottom: 10px; color: #444;">Requirements</h3>
          <p><strong>Budget:</strong> ${budget}</p>
          <p><strong>Requested Accommodations:</strong> ${accString}</p>
          <p><strong>Additional Info:</strong> ${additionalInfo || "None"}</p>
          
          <hr style="border: none; border-top: 1px solid #eaeaea; margin: 30px 0;" />
          <p style="font-size: 12px; color: #888;">This email was sent securely from the Advocate Portfolio built-in notification system.</p>
        </div>
      `,
    };

    // Send email to Admin
    await transporter.sendMail(mailOptions);

    // Setup confirmation email data for the Client
    const clientMailOptions = {
      from: process.env.SMTP_EMAIL,
      to: email, // The user who filled the form
      subject: `Confirmation: Your Consultation Request is Received`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; padding: 20px; border: 1px solid #eaeaea; border-radius: 10px; color: #333;">
          <h2 style="color: #00B8CC;">We have received your request, ${name}!</h2>
          <p>Thank you for reaching out to us. This is an automated confirmation that we have received your consultation request. Our team will review your details and contact you shortly.</p>
          <hr style="border: none; border-top: 1px solid #eaeaea; margin: 20px 0;" />
          
          <h3 style="margin-bottom: 10px; color: #444;">A Copy of Your Submission</h3>
          <p><strong>Case Type:</strong> ${caseType}</p>
          <p><strong>Category:</strong> ${category}</p>
          <p><strong>Primary Goal:</strong> ${primaryGoal}</p>
          
          <p style="background: #f9f9f9; padding: 15px; border-left: 4px solid #00E5FF; border-radius: 4px;"><strong>Your Situation Synopsis:</strong><br/>${situation}</p>
          
          <p><strong>Notice Status:</strong> ${noticeStatus}</p>
          <p><strong>Timeline:</strong> ${timeline}</p>
          <p><strong>Budget:</strong> ${budget}</p>
          
          <hr style="border: none; border-top: 1px solid #eaeaea; margin: 30px 0;" />
          <p style="font-size: 14px; color: #555;">If you have any further questions in the meantime, feel free to reply to this email.</p>
          <p style="font-size: 12px; color: #888; margin-top: 20px;">Advocate Portfolio Legal Notification System</p>
        </div>
      `,
    };

    // Send confirmation email to Client
    await transporter.sendMail(clientMailOptions);

    return NextResponse.json({ message: "Consultation request sent successfully!" }, { status: 200 });
  } catch (error) {
    console.error("Error sending email:", error);
    return NextResponse.json(
      { message: "Failed to send consultation request.", error: (error as Error).message },
      { status: 500 }
    );
  }
}
