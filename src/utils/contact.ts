export interface ContactInquiry {
  name: string;
  email: string;
  company: string;
  inquiryType: string;
  message: string;
}

export async function submitContactInquiry(endpoint: string, inquiry: ContactInquiry) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 15000);
  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...inquiry,
        subject: `[MOUUNIR] ${inquiry.inquiryType} — ${inquiry.name}`,
      }),
      signal: controller.signal,
    });
    if (!response.ok) throw new Error(`Contact submission failed (${response.status})`);
  } finally {
    clearTimeout(timeout);
  }
}
