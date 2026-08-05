import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, email, phone, affiliation, subject, message } = body;

    // Server-side validation
    if (!name || !email || !affiliation || !subject || !message) {
      return NextResponse.json(
        { error: 'Required fields are missing' },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Invalid email address' },
        { status: 400 }
      );
    }

    // Prepare payload
    const submission = {
      id: Math.random().toString(36).substring(2, 11),
      name,
      email,
      phone: phone || 'Not Provided',
      affiliation,
      subject,
      message,
      date: new Date().toISOString()
    };

    console.log('Received OIR Contact Submission:', submission);

    // Simulate Supabase integration check
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    
    let storedInDatabase = false;
    if (supabaseUrl && supabaseAnonKey) {
      try {
        const response = await fetch(`${supabaseUrl}/rest/v1/enquiries`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'apikey': supabaseAnonKey,
            'Authorization': `Bearer ${supabaseAnonKey}`,
            'Prefer': 'return=representation'
          },
          body: JSON.stringify({
            name,
            email,
            phone,
            affiliation,
            subject,
            message
          })
        });
        
        if (response.ok) {
          storedInDatabase = true;
          console.log('Successfully saved to Supabase database!');
        } else {
          const errText = await response.text();
          console.warn('Supabase insertion failed:', errText);
        }
      } catch (dbErr) {
        console.error('Error saving to Supabase:', dbErr);
      }
    }

    // Simulate Admin Email Notification
    console.log(`[OIR NOTIFICATION] Forwarding query to doiro@iiserkol.ac.in:
    From: ${name} (${affiliation} - ${email})
    Subject: ${subject}
    Message: ${message}
    -----------------`);

    return NextResponse.json({
      success: true,
      message: 'Your inquiry has been successfully submitted to the Office of International Relations, IISER Kolkata.',
      submission,
      storedInDatabase,
      notifiedOIR: true
    }, { status: 200 });

  } catch (error: any) {
    console.error('Contact API Error:', error);
    return NextResponse.json(
      { error: 'Internal Server Error. Please try again later.' },
      { status: 500 }
    );
  }
}
