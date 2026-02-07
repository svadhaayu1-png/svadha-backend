# Email Configuration Setup

To enable email notifications for contact form submissions, you need to configure email settings in your `.env` file.

## Steps to Configure Email:

1. **For Gmail users:**
   - Go to your Google Account settings
   - Enable 2-Step Verification
   - Go to App Passwords
   - Generate an App Password for "Mail"
   - Use this App Password (not your regular password) in EMAIL_PASS

2. **Add to `server/.env` file:**
   ```env
   EMAIL_HOST=smtp.gmail.com
   EMAIL_PORT=587
   EMAIL_USER=svadhaayu1@gmail.com
   EMAIL_PASS=your-app-password-here
   ```

3. **Restart the server** after updating the .env file

## Important Notes:
- All contact form submissions (both "Get in Touch" and "Consultation" forms) will send emails to **svadhaayu1@gmail.com**
- Form submissions are **always saved** in the database (admin dashboard) regardless of email configuration
- If email is not configured, the form will still work and save submissions - emails just won't be sent

## Testing:
After configuration, test by submitting a contact form. Check:
1. Email arrives at svadhaayu1@gmail.com
2. Submission appears in Admin Dashboard → Messages tab




