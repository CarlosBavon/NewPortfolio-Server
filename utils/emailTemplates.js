// Email template builder with professional design
const getBaseTemplate = (content, title) => `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${title}</title>
</head>
<body style="margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f5f5f5;">
  <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color: #f5f5f5; padding: 40px 0;">
    <tr>
      <td align="center">
        <table width="100%" max-width="600" cellpadding="0" cellspacing="0" border="0" style="max-width: 600px; width: 100%; background-color: #ffffff; border: 1px solid #e0e0e0;">
          <!-- Header -->
          <tr>
            <td style="padding: 40px 40px 20px 40px; text-align: center; border-bottom: 3px solid #000000;">
              <h1 style="margin: 0; font-size: 32px; font-weight: 700; letter-spacing: 2px; color: #000000;">BAVDEV</h1>
              <p style="margin: 10px 0 0 0; font-size: 14px; color: #666666;">Full Stack Development</p>
            </td>
          </tr>
          
          <!-- Content -->
          <tr>
            <td style="padding: 40px;">
              ${content}
            </td>
          </tr>
          
          <!-- Footer -->
          <tr>
            <td style="padding: 30px 40px; text-align: center; background-color: #fafafa; border-top: 1px solid #e0e0e0;">
              <p style="margin: 0 0 10px 0; font-size: 12px; color: #999999;">
                Bavon Carlos · Full Stack Developer
              </p>
              <p style="margin: 0; font-size: 12px; color: #999999;">
                Nairobi, Kenya · <a href="mailto:carlosbavon46@gmail.com" style="color: #000000; text-decoration: none;">carlosbavon46@gmail.com</a>
              </p>
              <div style="margin-top: 20px;">
                <a href="https://github.com/CarlosBavon" style="color: #000000; text-decoration: none; margin: 0 10px; font-size: 12px;">GitHub</a>
                <a href="https://www.linkedin.com/in/bavon-carlos-868775367/" style="color: #000000; text-decoration: none; margin: 0 10px; font-size: 12px;">LinkedIn</a>
              </div>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
`;

// Admin notification template for new contact message
const getAdminContactTemplate = (name, email, subject, message) => {
    const content = `
    <h2 style="margin: 0 0 20px 0; font-size: 24px; font-weight: 600; color: #000000;">New Contact Message</h2>
    
    <table width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-bottom: 30px;">
      <tr>
        <td style="padding: 12px 0; border-bottom: 1px solid #e0e0e0;">
          <strong style="color: #000000;">Name:</strong> ${name}
        </td>
      </tr>
      <tr>
        <td style="padding: 12px 0; border-bottom: 1px solid #e0e0e0;">
          <strong style="color: #000000;">Email:</strong> <a href="mailto:${email}" style="color: #000000;">${email}</a>
        </td>
      </tr>
      ${subject ? `
      <tr>
        <td style="padding: 12px 0; border-bottom: 1px solid #e0e0e0;">
          <strong style="color: #000000;">Subject:</strong> ${subject}
        </td>
      </tr>
      ` : ''}
      <tr>
        <td style="padding: 12px 0;">
          <strong style="color: #000000;">Message:</strong>
          <div style="margin-top: 12px; padding: 16px; background-color: #f5f5f5; border-left: 3px solid #000000; white-space: pre-wrap;">${message}</div>
        </td>
      </tr>
    </table>
    
    <div style="padding: 16px; background-color: #f5f5f5; text-align: center;">
      <p style="margin: 0; font-size: 14px; color: #666666;">
        Reply directly to <a href="mailto:${email}" style="color: #000000;">${email}</a>
      </p>
    </div>
  `;

    return getBaseTemplate(content, 'New Contact Message');
};

// Auto-reply to user after contact form
const getUserReplyTemplate = (name) => {
    const content = `
    <h2 style="margin: 0 0 20px 0; font-size: 24px; font-weight: 600; color: #000000;">Thank you, ${name}!</h2>
    
    <p style="margin: 0 0 20px 0; font-size: 16px; line-height: 1.6; color: #333333;">
      I've received your message and will get back to you within <strong>24-48 hours</strong>.
    </p>
    
    <div style="padding: 20px; background-color: #f5f5f5; border-left: 3px solid #000000; margin: 30px 0;">
      <p style="margin: 0; font-size: 14px; color: #666666; font-style: italic;">
        In the meantime, feel free to explore my latest projects on GitHub or connect with me on LinkedIn.
      </p>
    </div>
    
    <p style="margin: 30px 0 0 0; font-size: 16px; line-height: 1.6; color: #333333;">
      Best regards,<br />
      <strong>Bavon Carlos</strong><br />
      Full Stack Developer & UI/UX Designer
    </p>
  `;

    return getBaseTemplate(content, 'Thank you for reaching out');
};

// New booking notification for admin
const getAdminBookingTemplate = (booking) => {
    const content = `
    <h2 style="margin: 0 0 20px 0; font-size: 24px; font-weight: 600; color: #000000;">New Booking Request</h2>
    
    <table width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-bottom: 30px;">
      <tr>
        <td style="padding: 12px 0; border-bottom: 1px solid #e0e0e0;">
          <strong>Name:</strong> ${booking.name}
        </td>
      </tr>
      <tr>
        <td style="padding: 12px 0; border-bottom: 1px solid #e0e0e0;">
          <strong>Email:</strong> <a href="mailto:${booking.email}">${booking.email}</a>
        </td>
      </tr>
      ${booking.phone ? `
      <tr>
        <td style="padding: 12px 0; border-bottom: 1px solid #e0e0e0;">
          <strong>Phone:</strong> ${booking.phone}
        </td>
      </tr>
      ` : ''}
      <tr>
        <td style="padding: 12px 0; border-bottom: 1px solid #e0e0e0;">
          <strong>Service:</strong> ${booking.service}
        </td>
      </tr>
      ${booking.preferredDate ? `
      <tr>
        <td style="padding: 12px 0; border-bottom: 1px solid #e0e0e0;">
          <strong>Preferred Date:</strong> ${new Date(booking.preferredDate).toLocaleDateString()}
        </td>
      </tr>
      ` : ''}
      ${booking.message ? `
      <tr>
        <td style="padding: 12px 0;">
          <strong>Message:</strong>
          <div style="margin-top: 12px; padding: 16px; background-color: #f5f5f5; border-left: 3px solid #000000;">${booking.message}</div>
        </td>
      </tr>
      ` : ''}
    </table>
  `;

    return getBaseTemplate(content, 'New Booking Request');
};

module.exports = {
    getAdminContactTemplate,
    getUserReplyTemplate,
    getAdminBookingTemplate,
};