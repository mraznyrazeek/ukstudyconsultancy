export const runtime = "nodejs";
export const dynamic = "force-dynamic";

import { NextResponse } from "next/server";
import { getPool, sql } from "@/lib/db";

type Body = {
  name: string;
  email: string;
  phone?: string | null;
  level: "bachelors" | "masters" | "phd";
  message: string;
  consent: boolean;
  ref?: string | null;
  page?: string | null;
  utm?: { source?: string; medium?: string; campaign?: string } | null;
};

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as Body;

    console.log("API /api/contact received:", {
      name: body.name,
      email: body.email,
      level: body.level,
      ref: body.ref,
      page: body.page,
      utm: body.utm,
    });

    if (!body.name || !body.email || !body.level || !body.message || !body.consent) {
      return NextResponse.json({ message: "Missing required fields." }, { status: 400 });
    }

    const pool = await getPool();
    const who = await pool.request().query(
      "SELECT SUSER_SNAME() AS LoginName, USER_NAME() AS DbUser, DB_NAME() AS DatabaseName"
    );
    console.log("DB identity from app:", who.recordset?.[0]);

    const request = pool.request();
    request.input("Name", sql.NVarChar(100), body.name);
    request.input("Email", sql.NVarChar(255), body.email);
    request.input("Phone", sql.NVarChar(50), body.phone ?? null);
    request.input("Level", sql.NVarChar(50), body.level);
    request.input("Message", sql.NVarChar(sql.MAX), body.message);
    request.input("RefCode", sql.NVarChar(50), body.ref ?? null);

    const result = await request.execute("dbo.Leads_Create");

    const id = result.recordset?.[0]?.Id ?? null;
    console.log("dbo.Leads_Create inserted row id:", id);

    return NextResponse.json({ ok: true, id });
  } catch (err: any) {
    console.error("Contact POST error:", {
      message: err?.message,
      code: err?.code,
      number: err?.number,
      stack: err?.stack,
    });
    return NextResponse.json({ message: "Server error while saving your enquiry." }, { status: 500 });
  }
}
