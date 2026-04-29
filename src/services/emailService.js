
// Set SendGrid API Key - Get this from https://app.sendgrid.com/settings/api_keys
sgMail.setApiKey('YOUR_SENDGRID_API_KEY');

const SENDER_EMAIL = 'noreply@smartattend.com'; // Verified sender in SendGrid

export async function sendDefaulterAlert(studentEmail, studentName, subjectName, percentage, classesNeeded) {
  const msg = {
    to: studentEmail,
    from: SENDER_EMAIL,
    subject: `⚠️ Attendance Alert - ${subjectName}`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <div style="background: #1E293B; padding: 20px; border-radius: 12px 12px 0 0;">
          <h2 style="color: #38BDF8; margin: 0;">SMARTATTEND</h2>
        </div>
        <div style="background: #0F172A; padding: 30px; border-radius: 0 0 12px 12px; color: #E2E8F0;">
          <h3 style="color: #F43F5E; margin-top: 0;">⚠️ Attendance Alert</h3>
          <p>Dear <strong>${studentName}</strong>,</p>
          <p>Your attendance in <strong>${subjectName}</strong> has dropped to <strong style="color: #F43F5E;">${percentage}%</strong>.</p>
          <div style="background: #F43F5E20; border: 1px solid #F43F5E40; border-radius: 8px; padding: 15px; margin: 20px 0;">
            <p style="margin: 0;">📌 You need to attend <strong style="color: #F43F5E;">${classesNeeded} more class${classesNeeded > 1 ? 'es' : ''}</strong> to reach 75%.</p>
          </div>
          <p style="font-size: 13px; color: #94A3B8;">Log in: <a href="https://smartattend-16462.web.app" style="color: #38BDF8;">smartattend-16462.web.app</a></p>
          <hr style="border: 1px solid #334155; margin: 20px 0;">
          <p style="font-size: 11px; color: #64748B;">This is an automated message from SmartAttend.</p>
        </div>
      </div>
    `
  };

  try {
    await sgMail.send(msg);
    console.log('Email sent to', studentEmail);
    return { success: true };
  } catch (error) {
    console.error('Email failed:', error);
    return { success: false, error: error.message };
  }
}

export async function sendWeeklySummary(studentEmail, studentName, analytics, overall) {
  const rows = analytics.map(a => `
    <tr>
      <td style="padding: 8px; border-bottom: 1px solid #334155;">${a.subjectName}</td>
      <td style="padding: 8px; border-bottom: 1px solid #334155; color: ${a.percentage < 75 ? '#F43F5E' : '#10B981'};">${a.percentage}%</td>
      <td style="padding: 8px; border-bottom: 1px solid #334155;">${a.present}/${a.total}</td>
      <td style="padding: 8px; border-bottom: 1px solid #334155; color: ${a.classesNeeded > 0 ? '#F43F5E' : '#10B981'};">${a.classesNeeded > 0 ? `Need ${a.classesNeeded} more` : a.canMiss > 0 ? `Can miss ${a.canMiss}` : 'On track'}</td>
    </tr>
  `).join('');

  const msg = {
    to: studentEmail,
    from: SENDER_EMAIL,
    subject: `📊 Weekly Attendance Summary - SmartAttend`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <div style="background: #1E293B; padding: 20px; border-radius: 12px 12px 0 0;">
          <h2 style="color: #38BDF8; margin: 0;">SMARTATTEND</h2>
        </div>
        <div style="background: #0F172A; padding: 30px; border-radius: 0 0 12px 12px; color: #E2E8F0;">
          <h3>Dear ${studentName},</h3>
          <p>Weekly Overall: <strong style="color: ${overall < 75 ? '#F43F5E' : '#10B981'};">${overall}%</strong></p>
          <table style="width: 100%; border-collapse: collapse; margin: 20px 0;">
            <tr style="background: #1E293B;"><th style="padding: 8px;">Subject</th><th style="padding: 8px;">%</th><th style="padding: 8px;">Attended</th><th style="padding: 8px;">Status</th></tr>
            ${rows}
          </table>
          <a href="https://smartattend-16462.web.app" style="display: inline-block; background: #38BDF8; color: #0F172A; padding: 12px 24px; border-radius: 8px; text-decoration: none; font-weight: bold;">View Full Report</a>
        </div>
      </div>
    `
  };

  try {
    await sgMail.send(msg);
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
}