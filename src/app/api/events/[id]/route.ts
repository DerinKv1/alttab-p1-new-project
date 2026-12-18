// GET /api/events/[id]: etkinliği, katılımcılarını ve özetini döndürür.
import { toResponse } from "@/lib/http";
import { getEventDetail } from "@/lib/services";

interface Context {
  params: Promise<{ id: string }>;
}

export async function GET(_request: Request, { params }: Context) {
  const { id } = await params;
  return toResponse(getEventDetail(Number(id)));
}
