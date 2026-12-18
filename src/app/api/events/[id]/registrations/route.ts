// POST /api/events/[id]/registrations: etkinliğe katılımcı kaydeder.
import { readJson, toResponse } from "@/lib/http";
import { registerAttendee } from "@/lib/services";

interface Context {
  params: Promise<{ id: string }>;
}

export async function POST(request: Request, { params }: Context) {
  const { id } = await params;
  const body = await readJson(request);
  return toResponse(registerAttendee(Number(id), body), 201);
}
