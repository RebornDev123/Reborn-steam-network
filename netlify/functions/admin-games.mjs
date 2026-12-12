
export default async (req) => {
  const headers = {
    "Content-Type": "application/json"
  };

  if (!["POST", "DELETE"].includes(req.method)) {
    return new Response(
      JSON.stringify({ error: "Method not allowed" }),
      { status: 405, headers }
    );
  }

  const adminKey = process.env.REBORN_ADMIN_KEY;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const supabaseUrl = process.env.SUPABASE_URL;

  if (!adminKey || !serviceKey || !supabaseUrl) {
    return new Response(
      JSON.stringify({ error: "Server configuration missing" }),
      { status: 500, headers }
    );
  }

  if (req.headers.get("authorization") !== `Bearer ${adminKey}`) {
    return new Response(
      JSON.stringify({ error: "Unauthorized" }),
      { status: 401, headers }
    );
  }

  try {
    const body = await req.json();
    let url = `${supabaseUrl}/rest/v1/games`;

    const options = {
      method: req.method,
      headers: {
        apikey: serviceKey,
        Authorization: `Bearer ${serviceKey}`,
        "Content-Type": "application/json",
        Prefer: "return=representation"
      }
    };

    if (req.method === "POST") {
      if (!body.name || typeof body.name !== "string") {
        return new Response(
          JSON.stringify({ error: "Game name required" }),
          { status: 400, headers }
        );
      }

      options.body = JSON.stringify({
        name: body.name,
        description: body.description || "",
        image_url: body.image_url || "",
        download_url: body.download_url || "",
        category: body.category || "Games",
        published: true
      });
    } else {
      const id = Number(body.id);
      if (!Number.isSafeInteger(id) || id <= 0) {
        return new Response(
          JSON.stringify({ error: "Valid game ID required" }),
          { status: 400, headers }
        );
      }
      url += `?id=eq.${id}`;
    }

    const response = await fetch(url, options);
    const result = await response.text();

    return new Response(result, {
      status: response.status,
      headers
    });
  } catch {
    return new Response(
      JSON.stringify({ error: "Request failed" }),
      { status: 500, headers }
    );
  }
};
