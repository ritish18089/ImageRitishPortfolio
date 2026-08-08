import { NextResponse } from 'next/server';
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request) {
  try {
    if (!process.env.RESEND_API_KEY) {
      return NextResponse.json(
        { success: false, error: "RESEND_API_KEY is missing" },
        { status: 500 }
      );
    }

    const resend = new Resend(process.env.RESEND_API_KEY);

    const body = await req.json();
    const { fullName, email, company, subject, projectType, budgetRange, timeline, message } = body;

    if (!fullName || !email || !subject || !projectType || !message) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const { data, error } = await resend.emails.send({
      from: 'Portfolio Contact <onboarding@resend.dev>',
      to: ['kannurritish@gmail.com'],
      replyTo: email,
      subject: `New Portfolio Contact: ${subject}`,
      text: `
Name:
${fullName}

Email:
${email}

Company:
${company || 'N/A'}

Project Type:
${projectType}

Budget:
${budgetRange || 'N/A'}

Timeline:
${timeline || 'N/A'}

Subject:
${subject}

Message:
${message}
      `,
    });

    if (error) {
      console.error('Resend error:', error);
      return NextResponse.json(
        { success: false, error: error.message },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { success: true, id: data?.id, message: 'Message sent successfully!' },
      { status: 200 }
    );
  } catch (error: unknown) {
    console.error('Contact form error:', error);
    const message = error instanceof Error ? error.message : 'An unexpected error occurred.';
    return NextResponse.json(
      { success: false, error: message },
      { status: 500 }
    );
  }
}
