import { NextResponse } from "next/server"
import { sql } from "drizzle-orm"
import { db } from "@/lib/db"

const BASE_VIEWS = 987000

async function ensureTable() {
  await db.execute(sql`
    CREATE TABLE IF NOT EXISTS page_views (
      id VARCHAR(64) PRIMARY KEY,
      count INTEGER NOT NULL DEFAULT 987000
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
    const count = Math.max(Number(row?.count ?? BASE_VIEWS), BASE_VIEWS)
    return NextResponse.json({ count })
  } catch {
    return NextResponse.json({ count: BASE_VIEWS }, { status: 500 })
  }
}

export async function POST() {
  try {
    await ensureTable()
    const result = await db.execute(sql`
      INSERT INTO page_views (id, count)
      VALUES ('amplusaura', ${BASE_VIEWS + 1})
      ON CONFLICT (id) DO UPDATE SET count = GREATEST(page_views.count + 1, ${BASE_VIEWS + 1})
      RETURNING count
    `)
    const row = result.rows[0] as { count?: number | string } | undefined
    return NextResponse.json({ count: Number(row?.count ?? BASE_VIEWS + 1) })
  } catch {
    return NextResponse.json({ count: BASE_VIEWS }, { status: 500 })
  }
}
