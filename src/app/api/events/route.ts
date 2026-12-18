// GET /api/events: etkinlikleri listeler. POST /api/events: etkinlik oluşturur.
import { readJson, toResponse } from "@/lib/http";
import { createEvent, listEvents } from "@/lib/services";

export async function GET() {
  return Response.json(listEvents());
}

export async function POST(request: Request) {
  const body = await readJson(request);
  return toResponse(createEvent(body), 201);
}
