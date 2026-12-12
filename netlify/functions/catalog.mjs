
export default async (req) => {
  if (req.method !== "GET") {
    return new Response("Method not allowed", {
      status: 405
    });
  }

  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_ANON_KEY;

  if (!url || !key) {
    return Response.json(
      { error: "Supabase is not configured" },
      { status: 500 }
    );
  }

  try {
    const response = await fetch(
      `${url}/rest/v1/games?select=*&published=eq.true&order=created_at.desc`,
      {
        headers: {
          apikey: key,
          Authorization: `Bearer ${key}`
        }
      }
    );

    const games = await response.json();

    return Response.json(games, {
      status: response.status,
      headers: {
        "Access-Control-Allow-Origin": "*"
      }
    });
  } catch {
    return Response.json(
      { error: "Could not load games" },
      { status: 500 }
    );
  }
};
