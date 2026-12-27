import { NextResponse } from "next/server"
import { sql } from "drizzle-orm"
import { db } from "@/lib/db"

async function ensureTable() {
  await db.execute(sql`
    CREATE TABLE IF NOT EXISTS page_views (
      id VARCHAR(64) PRIMARY KEY,
      count INTEGER NOT NULL DEFAULT 0
    )
  `)
}

export async function GET() {
  try {
    await ensureTable()
    const result = await db.execute(sql`
      SELECT count FROM page_views WHERE id = 'amplusaura' LIMIT 1
    `)
    const row = result.rows[0] as { count?: number | string } | undefined
    return NextResponse.json({ count: Number(row?.count ?? 0) })
  } catch {
    return NextResponse.json({ count: 0 }, { status: 500 })
  }
}

export async function POST() {
  try {
    await ensureTable()
    const result = await db.execute(sql`
      INSERT INTO page_views (id, count)
      VALUES ('amplusaura', 1)
      ON CONFLICT (id) DO UPDATE SET count = page_views.count + 1
      RETURNING count
    `)
    const row = result.rows[0] as { count?: number | string } | undefined
    return NextResponse.json({ count: Number(row?.count ?? 1) })
  } catch {
    return NextResponse.json({ count: 0 }, { status: 500 })
  }
}
