import { createServerFn } from "@tanstack/react-start";
import * as XLSX from "xlsx";
import { supabaseAdmin } from "@/integrations/supabase/client.server";

/** Export all families + members to an .xlsx file (returned as base64). */
export const exportFamiliesXlsx = createServerFn({ method: "GET" }).handler(async () => {
  const { data: families, error } = await supabaseAdmin
    .from("families")
    .select("id,user_id,family_name,regional,points,streak,level,created_at,updated_at")
    .order("points", { ascending: false });
  if (error) throw new Error(error.message);

  const userIds = Array.from(new Set((families ?? []).map((f) => f.user_id)));
  const emails: Record<string, string> = {};
  await Promise.all(
    userIds.map(async (uid) => {
      const { data } = await supabaseAdmin.auth.admin.getUserById(uid);
      if (data?.user?.email) emails[uid] = data.user.email;
    }),
  );

  const { data: members } = await supabaseAdmin
    .from("family_members")
    .select("family_id,name,role,emoji,level,created_at");

  const famRows = (families ?? []).map((f) => ({
    "ID Familia": f.id,
    "Nombre familia": f.family_name,
    Regional: f.regional,
    Email: emails[f.user_id] ?? "",
    Puntos: f.points,
    Racha: f.streak,
    Nivel: f.level,
    Creada: f.created_at,
    Actualizada: f.updated_at,
  }));

  const memberRows = (members ?? []).map((m) => {
    const fam = families?.find((f) => f.id === m.family_id);
    return {
      "ID Familia": m.family_id,
      "Nombre familia": fam?.family_name ?? "",
      Miembro: m.name,
      Rol: m.role,
      Emoji: m.emoji,
      Nivel: m.level,
      Creado: m.created_at,
    };
  });

  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(famRows), "Familias");
  XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(memberRows), "Miembros");

  const buf: ArrayBuffer = XLSX.write(wb, { type: "array", bookType: "xlsx" });
  // Convert ArrayBuffer → base64 (Worker-safe)
  const bytes = new Uint8Array(buf);
  let binary = "";
  for (let i = 0; i < bytes.byteLength; i++) binary += String.fromCharCode(bytes[i]);
  const base64 = btoa(binary);

  return {
    filename: `tesoro-familiar-${new Date().toISOString().slice(0, 10)}.xlsx`,
    base64,
    total_families: famRows.length,
    total_members: memberRows.length,
  };
});
