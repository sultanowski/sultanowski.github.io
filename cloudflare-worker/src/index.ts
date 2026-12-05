import { Resend } from "resend";

export interface Env {
  RESEND_API_KEY: string;
  TO_EMAIL?: string;
  ALLOWED_ORIGIN?: string;
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const origin = request.headers.get("Origin") || "";
    const allowedOrigin = env.ALLOWED_ORIGIN || "https://sultanowski.com";

    // Handle CORS preflight
    if (request.method === "OPTIONS") {
      return new Response(null, {
        status: 204,
        headers: {
          "Access-Control-Allow-Origin": allowedOrigin,
          "Access-Control-Allow-Methods": "POST, OPTIONS",
          "Access-Control-Allow-Headers": "Content-Type",
          "Access-Control-Max-Age": "86400",
        },
      });
    }

    if (request.method !== "POST") {
      return new Response(JSON.stringify({ error: "Method not allowed" }), {
        status: 405,
        headers: {
          "Content-Type": "application/json",
          "Access-Control-Allow-Origin": allowedOrigin,
        },
      });
    }

    try {
      const body = await request.json() as Record<string, any>;
      const { name, company, service, topic, channel, email, phone, message } = body;

      const contactValue = channel === "phone" ? phone : email;

      if (!name || !contactValue) {
        return new Response(
          JSON.stringify({ error: "Name and contact info are required." }),
          {
            status: 400,
            headers: {
              "Content-Type": "application/json",
              "Access-Control-Allow-Origin": allowedOrigin,
            },
          }
        );
      }

      const resend = new Resend(env.RESEND_API_KEY);
      const recipient = env.TO_EMAIL || "d@sultanowski.com";

      const { data, error } = await resend.emails.send({
        from: "Dariusz Sułtanowski <contact@mail.sultanowski.com>",
        to: [recipient],
        replyTo: channel === "email" && email ? email : undefined,
        subject: `Nowa wiadomość od ${name}`,
        template: {
          id: "35308a42-9108-4098-84d7-35574c1783e3",
          variables: {
            NAME: String(name || ""),
            COMPANY: String(company || "Brak"),
            SERVICE: String(service || "Inne"),
            CHANNEL: channel === "phone" ? "telefon" : "e-mail",
            CONTACT: String(contactValue || ""),
            TOPIC: String(topic || service || "Inne"),
            MESSAGE: String(message || "Brak"),
          },
        },
      });

      if (error) {
        console.error("Resend error:", error);
        return new Response(JSON.stringify({ error: error.message }), {
          status: 500,
          headers: {
            "Content-Type": "application/json",
            "Access-Control-Allow-Origin": allowedOrigin,
          },
        });
      }

      return new Response(JSON.stringify({ ok: true, id: data?.id }), {
        status: 200,
        headers: {
          "Content-Type": "application/json",
          "Access-Control-Allow-Origin": allowedOrigin,
        },
      });
    } catch (err: any) {
      console.error("Worker catch error:", err);
      return new Response(JSON.stringify({ error: "Internal server error" }), {
        status: 500,
        headers: {
          "Content-Type": "application/json",
          "Access-Control-Allow-Origin": allowedOrigin,
        },
      });
    }
  },
};
