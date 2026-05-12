import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { supabaseAdmin } from "@/integrations/supabase/client.server";

const SPREADSHEET_ID = "1mkuyHrfNvpFad3aap7NLkTM5ELKU9zIGvU6-J1uhke0";
const GATEWAY_URL = "https://connector-gateway.lovable.dev/google_sheets/v4";

const FAMILIES_HEADER = [
  "ID Familia",
  "Nombre familia",
  "Regional",
  "Email",
  "Puntos",
  "Racha",
  "Nivel",
  "Creada",
  "Actualizada",
];
const MEMBERS_HEADER = [
  "ID Familia",
  "Nombre familia",
  "Miembro",
  "Rol",
  "Emoji",
  "Nivel",
];

function authHeaders() {
  const LOVABLE_API_KEY = process.env.LOVABLE_API_KEY;
  const GOOGLE_SHEETS_API_KEY = process.env.GOOGLE_SHEETS_API_KEY;
  if (!LOVABLE_API_KEY) throw new Error("LOVABLE_API_KEY missing");
  if (!GOOGLE_SHEETS_API_KEY) throw new Error("GOOGLE_SHEETS_API_KEY missing");
  return {
    Authorization: `Bearer ${LOVABLE_API_KEY}`,
    "X-Connection-Api-Key": GOOGLE_SHEETS_API_KEY,
    "Content-Type": "application/json",
  };
}

async function sheetsRequest(path: string, init?: RequestInit) {
  const res = await fetch(`${GATEWAY_URL}${path}`, {
    ...init,
    headers: { ...authHeaders(), ...(init?.headers as Record<string, string> | undefined) },
  });
  const text = await res.text();
  if (!res.ok) {
    throw new Error(`Google Sheets API [${res.status}]: ${text.slice(0, 400)}`);
  }
  return text ? JSON.parse(text) : {};
}

/** Ensure both tabs exist and have headers. Safe to call repeatedly. */
async function ensureTabs() {
  const meta = await sheetsRequest(`/spreadsheets/${SPREADSHEET_ID}`);
  const titles: string[] = (meta.sheets ?? []).map((s: any) => s.properties?.title);
  const toCreate: string[] = [];
  if (!titles.includes("Familias")) toCreate.push("Familias");
  if (!titles.includes("Miembros")) toCreate.push("Miembros");

  if (toCreate.length) {
    await sheetsRequest(`/spreadsheets/${SPREADSHEET_ID}:batchUpdate`, {
      method: "POST",
      body: JSON.stringify({
        requests: toCreate.map((title) => ({ addSheet: { properties: { title } } })),
      }),
    });
  }

  // Ensure headers on row 1
  const ensureHeader = async (tab: string, header: string[]) => {
    const data = await sheetsRequest(
      `/spreadsheets/${SPREADSHEET_ID}/values/${tab}!1:1`,
    );
    const current: string[] = data.values?.[0] ?? [];
    if (current.length === 0) {
      await sheetsRequest(
        `/spreadsheets/${SPREADSHEET_ID}/values/${tab}!A1?valueInputOption=RAW`,
        { method: "PUT", body: JSON.stringify({ values: [header] }) },
      );
    }
  };
  await ensureHeader("Familias", FAMILIES_HEADER);
  await ensureHeader("Miembros", MEMBERS_HEADER);
}

/** Push (or refresh) one family + its members to the Google Sheet. */
export const syncFamilyToSheet = createServerFn({ method: "POST" })
  .inputValidator(z.object({ familyId: z.string().uuid() }).parse)
  .handler(async ({ data }) => {
    await ensureTabs();

    const { data: family, error } = await supabaseAdmin
      .from("families")
      .select("id,user_id,family_name,regional,points,streak,level,created_at,updated_at")
      .eq("id", data.familyId)
      .single();
    if (error || !family) throw new Error(error?.message ?? "Family not found");

    const { data: authUser } = await supabaseAdmin.auth.admin.getUserById(family.user_id);
    const email = authUser?.user?.email ?? "";

    const { data: members } = await supabaseAdmin
      .from("family_members")
      .select("name,role,emoji,level")
      .eq("family_id", family.id);

    // --- Upsert into Familias tab (match by ID Familia in column A) ---
    const famAll = await sheetsRequest(`/spreadsheets/${SPREADSHEET_ID}/values/Familias!A:A`);
    const ids: string[] = (famAll.values ?? []).map((r: string[]) => r[0]);
    const rowIdx = ids.findIndex((id) => id === family.id); // 0-based; row 0 is header
    const famRow = [
      family.id,
      family.family_name,
      family.regional,
      email,
      family.points,
      family.streak,
      family.level,
      family.created_at,
      family.updated_at,
    ];

    if (rowIdx > 0) {
      const sheetRow = rowIdx + 1;
      await sheetsRequest(
        `/spreadsheets/${SPREADSHEET_ID}/values/Familias!A${sheetRow}?valueInputOption=USER_ENTERED`,
        { method: "PUT", body: JSON.stringify({ values: [famRow] }) },
      );
    } else {
      await sheetsRequest(
        `/spreadsheets/${SPREADSHEET_ID}/values/Familias!A1:append?valueInputOption=USER_ENTERED&insertDataOption=INSERT_ROWS`,
        { method: "POST", body: JSON.stringify({ values: [famRow] }) },
      );
    }

    // --- Refresh members rows for this family: delete old + append new ---
    const memAll = await sheetsRequest(`/spreadsheets/${SPREADSHEET_ID}/values/Miembros!A:A`);
    const memIds: string[] = (memAll.values ?? []).map((r: string[]) => r[0]);
    // collect existing row indices (0-based; skip header row 0)
    const toDelete: number[] = [];
    memIds.forEach((id, idx) => {
      if (idx > 0 && id === family.id) toDelete.push(idx);
    });
    if (toDelete.length) {
      // Find the sheetId for "Miembros"
      const sheetMeta: any = await sheetsRequest(`/spreadsheets/${SPREADSHEET_ID}`);
      const miembrosSheet = (sheetMeta.sheets ?? []).find(
        (s: any) => s.properties?.title === "Miembros",
      );
      const miembrosId = miembrosSheet?.properties?.sheetId;
      // delete bottom-up to keep indices valid
      toDelete.sort((a, b) => b - a);
      await sheetsRequest(`/spreadsheets/${SPREADSHEET_ID}:batchUpdate`, {
        method: "POST",
        body: JSON.stringify({
          requests: toDelete.map((idx) => ({
            deleteDimension: {
              range: {
                sheetId: miembrosId,
                dimension: "ROWS",
                startIndex: idx,
                endIndex: idx + 1,
              },
            },
          })),
        }),
      });
    }
    if (members && members.length) {
      const rows = members.map((m) => [
        family.id,
        family.family_name,
        m.name,
        m.role,
        m.emoji,
        m.level,
      ]);
      await sheetsRequest(
        `/spreadsheets/${SPREADSHEET_ID}/values/Miembros!A1:append?valueInputOption=USER_ENTERED&insertDataOption=INSERT_ROWS`,
        { method: "POST", body: JSON.stringify({ values: rows }) },
      );
    }

    return { ok: true };
  });
