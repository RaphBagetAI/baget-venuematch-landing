let emails = new Set();

export default function handler(req, res) {
  if (req.method === 'POST') {
    const { email } = req.body;

    if (!email || typeof email !== 'string') {
      res.status(400).json({ error: 'Email is required' });
      return;
    }

    const normalizedEmail = email.toLowerCase().trim();

    if (emails.has(normalizedEmail)) {
      res.status(409).json({ error: 'Email already exists' });
      return;
    }

    emails.add(normalizedEmail);
    console.log(`New email added to waitlist: ${normalizedEmail}`);

    res.status(200).json({ message: 'Email added to waitlist' });
  } else {
    res.status(405).json({ error: 'Method not allowed' });
  }
}
