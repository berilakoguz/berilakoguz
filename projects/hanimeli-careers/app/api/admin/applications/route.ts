import { desc, eq } from "drizzle-orm";
import { getDb } from "@/db";
import { ensureApplicationsSchema } from "@/db/ensure-schema";
import { applications } from "@/db/schema";
import { isAdminRequest } from "@/lib/admin-auth";

const allowedStatuses = new Set(["new", "reviewing", "interview", "not_suitable"]);

function unauthorized() {
  return Response.json({ error: "Oturum gerekli." }, { status: 401 });
}

export async function GET(request: Request) {
  if (!(await isAdminRequest(request))) return unauthorized();

  try {
    await ensureApplicationsSchema();
    const rows = await getDb()
      .select()
      .from(applications)
      .orderBy(desc(applications.createdAt), desc(applications.id))
      .limit(500);

    return Response.json({
      applications: rows.map((row) => ({
        ...row,
        workAreas: JSON.parse(row.workAreas) as string[],
        availableShifts: JSON.parse(row.availableShifts) as string[],
      })),
    });
  } catch (error) {
    console.error("application-list", error);
    return Response.json(
      { error: "Başvurular yüklenemedi." },
      { status: 500 },
    );
  }
}

export async function PATCH(request: Request) {
  if (!(await isAdminRequest(request))) return unauthorized();

  try {
    const payload = (await request.json()) as {
      id?: unknown;
      status?: unknown;
      adminNote?: unknown;
    };
    const id = Number(payload.id);
    const status = typeof payload.status === "string" ? payload.status : "";
    const adminNote =
      typeof payload.adminNote === "string"
        ? payload.adminNote.trim().slice(0, 1500)
        : "";

    if (!Number.isInteger(id) || id < 1 || !allowedStatuses.has(status)) {
      return Response.json({ error: "Geçersiz güncelleme." }, { status: 400 });
    }

    await ensureApplicationsSchema();
    const [updated] = await getDb()
      .update(applications)
      .set({ status, adminNote, updatedAt: new Date().toISOString() })
      .where(eq(applications.id, id))
      .returning();

    if (!updated) {
      return Response.json({ error: "Başvuru bulunamadı." }, { status: 404 });
    }

    return Response.json({
      application: {
        ...updated,
        workAreas: JSON.parse(updated.workAreas) as string[],
        availableShifts: JSON.parse(updated.availableShifts) as string[],
      },
    });
  } catch (error) {
    console.error("application-update", error);
    return Response.json({ error: "Güncelleme kaydedilemedi." }, { status: 500 });
  }
}
