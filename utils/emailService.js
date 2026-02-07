import nodemailer from 'nodemailer';

// Create transporter - using Gmail SMTP
const createTransporter = () => {
  // If email credentials are configured, use them
  if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
    return nodemailer.createTransport({
      host: process.env.EMAIL_HOST || 'smtp.gmail.com',
      port: parseInt(process.env.EMAIL_PORT) || 587,
      secure: false, // true for 465, false for other ports
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
      }
    });
  }
  
  // If no email credentials, return null (emails won't be sent but won't error)
  return null;
};

// Send contact form email
export const sendContactEmail = async (contactData) => {
  try {
    const transporter = createTransporter();
    
    if (!transporter) {
      console.log('⚠️  Email not configured. Skipping email send.');
      return { success: false, message: 'Email not configured' };
    }

    const recipientEmail = 'svadhaayu1@gmail.com';
    
    const isConsultation = contactData.type === 'consultation';
    const subject = isConsultation 
      ? `New Consultation Request from ${contactData.name}`
      : `New Contact Form Submission from ${contactData.name}`;

    const emailContent = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #16a34a;">${isConsultation ? 'New Consultation Request' : 'New Contact Form Submission'}</h2>
        
        <div style="background-color: #f3f4f6; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <h3 style="margin-top: 0; color: #1f2937;">Contact Information:</h3>
          <p><strong>Name:</strong> ${contactData.name}</p>
          <p><strong>Email:</strong> ${contactData.email}</p>
          ${contactData.phone ? `<p><strong>Phone:</strong> ${contactData.phone}</p>` : ''}
          ${contactData.subject ? `<p><strong>Subject:</strong> ${contactData.subject}</p>` : ''}
        </div>

        ${isConsultation ? `
          <div style="background-color: #eff6ff; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h3 style="margin-top: 0; color: #1e40af;">Consultation Details:</h3>
            ${contactData.issue ? `<p><strong>Health Issue/Concern:</strong><br>${contactData.issue.replace(/\n/g, '<br>')}</p>` : ''}
            ${contactData.preferredTime ? `<p><strong>Preferred Time:</strong> ${contactData.preferredTime}</p>` : ''}
          </div>
        ` : ''}

        <div style="background-color: #fef3c7; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <h3 style="margin-top: 0; color: #92400e;">Message:</h3>
          <p style="white-space: pre-wrap;">${contactData.message}</p>
        </div>

        <p style="color: #6b7280; font-size: 12px; margin-top: 30px;">
          This email was sent from the Svadha Ayurvedic Clinic website contact form.
          <br>Submitted at: ${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })}
        </p>
      </div>
    `;

    const mailOptions = {
      from: `"Svadha Clinic" <${process.env.EMAIL_USER}>`,
      to: recipientEmail,
      subject: subject,
      html: emailContent,
      replyTo: contactData.email
    };

    const info = await transporter.sendMail(mailOptions);
    console.log('✅ Email sent successfully:', info.messageId);
    return { success: true, messageId: info.messageId };
  } catch (error) {
    console.error('❌ Error sending email:', error);
    // Don't throw error - we still want to save the contact even if email fails
    return { success: false, error: error.message };
  }
};




