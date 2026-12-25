import { getDb } from "@/db";
import { ensureApplicationsSchema } from "@/db/ensure-schema";
import { applications } from "@/db/schema";

const allowedExperience = new Set(["experienced", "inexperienced"]);
const allowedStudent = new Set(["student", "not_student"]);
const allowedEducation = new Set([
  "primary",
  "middle",
  "high_school",
  "associate",
  "bachelor",
  "graduate",
]);
const allowedAreas = new Set(["kitchen", "service", "all"]);
const allowedShifts = new Set([
  "weekday_day",
  "weekday_evening",
  "weekend_day",
  "weekend_evening",
]);

function clean(value: unknown, maxLength: number) {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

function normalizePhone(value: string) {
  const digits = value.replace(/\D/g, "");
  if (digits.startsWith("90") && digits.length === 12) return `0${digits.slice(2)}`;
  return digits;
}

export async function POST(request: Request) {
  try {
    const payload = (await request.json()) as Record<string, unknown>;
    if (clean(payload.website, 200)) {
      return Response.json({ error: "Başvuru gönderilemedi." }, { status: 400 });
    }

    const fullName = clean(payload.fullName, 80);
    const phone = normalizePhone(clean(payload.phone, 20));
    const age = Number(payload.age);
    const district = clean(payload.district, 100);
    const studentStatus = clean(payload.studentStatus, 30);
    const schoolDetails = clean(payload.schoolDetails, 160);
    const educationLevel = clean(payload.educationLevel, 30);
    const experienceLevel = clean(payload.experienceLevel, 30);
    const experienceDetails = clean(payload.experienceDetails, 1500);
    const workDuration = clean(payload.workDuration, 500);
    const startAvailability = clean(payload.startAvailability, 120);
    const about = clean(payload.about, 1200);
    const references = clean(payload.references, 500);
    const workAreas = Array.isArray(payload.workAreas)
      ? [...new Set(payload.workAreas.filter((item): item is string => typeof item === "string"))]
      : [];
    const availableShifts = Array.isArray(payload.availableShifts)
      ? [
          ...new Set(
            payload.availableShifts.filter(
              (item): item is string => typeof item === "string",
            ),
          ),
        ]
      : [];

    if (fullName.length < 3) {
      return Response.json({ error: "Ad ve soyadını kontrol et." }, { status: 400 });
    }
    if (phone.length < 10 || phone.length > 11) {
      return Response.json({ error: "Telefon numaranı kontrol et." }, { status: 400 });
    }
    if (!Number.isInteger(age) || age < 15 || age > 80) {
      return Response.json({ error: "Yaş bilgisini kontrol et." }, { status: 400 });
    }
    if (!district) {
      return Response.json({ error: "Yaşadığın bölgeyi yaz." }, { status: 400 });
    }
    if (!allowedStudent.has(studentStatus)) {
      return Response.json({ error: "Öğrencilik durumunu seç." }, { status: 400 });
    }
    if (studentStatus === "student" && !schoolDetails) {
      return Response.json({ error: "Okul ve bölüm bilgini yaz." }, { status: 400 });
    }
    if (!allowedEducation.has(educationLevel)) {
      return Response.json({ error: "Eğitim durumunu seç." }, { status: 400 });
    }
    if (!allowedExperience.has(experienceLevel)) {
      return Response.json({ error: "Deneyim durumunu seç." }, { status: 400 });
    }
    if (experienceLevel === "experienced" && experienceDetails.length < 20) {
      return Response.json(
        { error: "İş deneyimlerini biraz daha ayrıntılı yaz." },
        { status: 400 },
      );
    }
    if (!workAreas.length || workAreas.some((area) => !allowedAreas.has(area))) {
      return Response.json(
        { error: "İlgilendiğin görevlerden en az birini seç." },
        { status: 400 },
      );
    }
    if (
      !availableShifts.length ||
      availableShifts.some((shift) => !allowedShifts.has(shift))
    ) {
      return Response.json(
        { error: "Uygun olduğun vardiyalardan en az birini seç." },
        { status: 400 },
      );
    }
    if (workDuration.length < 5 || !startAvailability || about.length < 20) {
      return Response.json(
        { error: "Çalışma planı ve kendin hakkındaki alanları tamamla." },
        { status: 400 },
      );
    }
    if (payload.consent !== true) {
      return Response.json(
        { error: "Başvurunu göndermek için onay alanını işaretle." },
        { status: 400 },
      );
    }

    await ensureApplicationsSchema();
    const code = `HNP-${new Date().toISOString().slice(2, 10).replaceAll("-", "")}-${crypto
      .randomUUID()
      .slice(0, 6)
      .toUpperCase()}`;
    const now = new Date().toISOString();

    await getDb().insert(applications).values({
      code,
      fullName,
      phone,
      age,
      district,
      studentStatus,
      schoolDetails: studentStatus === "student" ? schoolDetails : null,
      educationLevel,
      experienceLevel,
      experienceDetails: experienceLevel === "experienced" ? experienceDetails : null,
      workAreas: JSON.stringify(workAreas),
      availableShifts: JSON.stringify(availableShifts),
      workDuration,
      startAvailability,
      about,
      references: references || null,
      consentAt: now,
      status: "new",
      adminNote: "",
      createdAt: now,
      updatedAt: now,
    });

    return Response.json({ code }, { status: 201 });
  } catch (error) {
    console.error("application-create", error);
    return Response.json(
      { error: "Başvurun şu anda kaydedilemedi. Lütfen biraz sonra tekrar dene." },
      { status: 500 },
    );
  }
}
