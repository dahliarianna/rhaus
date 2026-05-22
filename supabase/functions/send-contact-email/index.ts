import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

serve(async (req) => {
  // Handle CORS preflight
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    const { firstName, lastName, email, phone, company, message } = await req.json();

    // Validate required fields
    if (!firstName || !lastName || !email || !message) {
      return new Response(
        JSON.stringify({ error: "Missing required fields" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY");
    if (!RESEND_API_KEY) {
      throw new Error("RESEND_API_KEY is not set");
    }

    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "Revenhaus Contact Form <support@forms.revenhaus.co>",
        to: ["support@revenhaus.co"],
        reply_to: email,
        subject: `New inquiry from ${firstName} ${lastName}`,
        html: `
          <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 32px; background: #f9f9f9;">
            <h2 style="font-size: 24px; margin-bottom: 24px; color: #111;">New contact form submission</h2>
            <table style="width: 100%; border-collapse: collapse;">
              <tr>
                <td style="padding: 10px 0; border-bottom: 1px solid #e5e5e5; color: #666; width: 120px;">Name</td>
                <td style="padding: 10px 0; border-bottom: 1px solid #e5e5e5; color: #111;">${firstName} ${lastName}</td>
              </tr>
              <tr>
                <td style="padding: 10px 0; border-bottom: 1px solid #e5e5e5; color: #666;">Email</td>
                <td style="padding: 10px 0; border-bottom: 1px solid #e5e5e5; color: #111;">
                  <a href="mailto:${email}" style="color: #e85d26;">${email}</a>
                </td>
              </tr>
              ${phone ? `
              <tr>
                <td style="padding: 10px 0; border-bottom: 1px solid #e5e5e5; color: #666; width: 120px;">Phone</td>
                <td style="padding: 10px 0; border-bottom: 1px solid #e5e5e5; color: #111;">
                  <a href="tel:${phone}" style="color: #e85d26;">${phone}</a>
                </td>
              </tr>` : ""}
              ${company ? `
              <tr>
                <td style="padding: 10px 0; border-bottom: 1px solid #e5e5e5; color: #666;">Company</td>
                <td style="padding: 10px 0; border-bottom: 1px solid #e5e5e5; color: #111;">${company}</td>
              </tr>` : ""}
              <tr>
                <td style="padding: 10px 0; color: #666; vertical-align: top;">Message</td>
                <td style="padding: 10px 0; color: #111; white-space: pre-wrap;">${message}</td>
              </tr>
            </table>
            <p style="margin-top: 32px; font-size: 12px; color: #999;">Sent via revenhaus.co contact form</p>
          </div>
        `,
      }),
    });

    if (!res.ok) {
      const errorBody = await res.text();
      console.error("Resend API error:", res.status, errorBody);
      return new Response(
        JSON.stringify({ error: `Resend error ${res.status}: ${errorBody}` }),
        { status: 502, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    return new Response(
      JSON.stringify({ success: true }),
      { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (err) {
    console.error(err);
    return new Response(
      JSON.stringify({ error: "Failed to send email" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
