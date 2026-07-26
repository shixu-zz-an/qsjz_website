const MAX_TEXT = 5000;

function clean(value: unknown, max = 500) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  const requestUrl = new URL(request.url);
  if (origin && new URL(origin).host !== requestUrl.host) {
    return Response.json({ ok: false, error: "origin" }, { status: 403 });
  }

  let input: Record<string, unknown>;
  try {
    input = await request.json() as Record<string, unknown>;
  } catch {
    return Response.json({ ok: false, error: "json" }, { status: 400 });
  }

  const lead = {
    name: clean(input.name, 100),
    company: clean(input.company, 200),
    contact: clean(input.contact, 200),
    problem: clean(input.problem, MAX_TEXT),
    size: clean(input.size, 50),
    start: clean(input.start, 100),
    budget: clean(input.budget, 100),
    prior_ai: clean(input.prior_ai, 100),
    systems: clean(input.systems, MAX_TEXT),
    locale: clean(input.locale, 5),
    source: clean(input.source, 500),
    utm_source: clean(input.utm_source, 200),
    utm_medium: clean(input.utm_medium, 200),
    utm_campaign: clean(input.utm_campaign, 200),
    received_at: new Date().toISOString(),
  };

  if (!lead.name || !lead.company || !lead.contact || !lead.problem) {
    return Response.json({ ok: false, error: "required" }, { status: 422 });
  }

  const webhook = process.env.LEAD_WEBHOOK_URL;
  if (webhook) {
    const response = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(lead),
    });
    if (!response.ok) return Response.json({ ok: false, error: "delivery" }, { status: 502 });
  }

  return Response.json({ ok: true, delivered: Boolean(webhook) }, { status: 202 });
}
