import {
  createAdminCookie,
  isAdminConfigured,
  isValidAdminPassword,
} from "@/lib/admin-auth";

export async function POST(request: Request) {
  if (!isAdminConfigured()) {
    return Response.json(
      { error: "Yönetim girişi henüz yapılandırılmadı." },
      { status: 503 },
    );
  }

  const payload = (await request.json()) as { password?: unknown };
  const password = typeof payload.password === "string" ? payload.password : "";
  if (!isValidAdminPassword(password)) {
    return Response.json({ error: "Parola hatalı." }, { status: 401 });
  }

  return Response.json(
    { ok: true },
    { headers: { "Set-Cookie": await createAdminCookie(request) } },
  );
}
