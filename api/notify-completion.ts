import type { VercelRequest, VercelResponse } from '@vercel/node';

const ADMIN_NOTIFICATION_EMAILS = ['srishti@digitalmojo.in'];
const FROM_ADDRESS = 'notifications@lms.digitalmojo.in';

export default async function handler(req: VercelRequest, res: VercelResponse) {
    if (req.method !== 'POST') {
        res.status(405).json({ error: 'Method not allowed' });
        return;
    }

    const { learnerName, learnerEmail, courseTitle, moduleTitle, quizScore } = req.body || {};

    if (!learnerName || !learnerEmail || !courseTitle || !moduleTitle || typeof quizScore !== 'number') {
        res.status(400).json({ error: 'Missing required fields' });
        return;
    }

    try {
        const response = await fetch('https://api.resend.com/emails', {
            method: 'POST',
            headers: {
                Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                from: FROM_ADDRESS,
                to: ADMIN_NOTIFICATION_EMAILS,
                subject: `${learnerName} completed "${moduleTitle}" (${courseTitle})`,
                html: `<p><strong>${learnerName}</strong> (${learnerEmail}) completed the module <strong>${moduleTitle}</strong> in course <strong>${courseTitle}</strong>, passing the quiz with a score of <strong>${quizScore}%</strong>.</p>`,
            }),
        });

        if (!response.ok) {
            const errorBody = await response.text();
            res.status(502).json({ error: `Resend request failed: ${errorBody}` });
            return;
        }

        res.status(200).json({ success: true });
    } catch (error) {
        res.status(500).json({ error: 'Failed to send notification email' });
    }
}
