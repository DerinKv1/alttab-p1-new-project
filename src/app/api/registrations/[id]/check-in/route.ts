// POST /api/registrations/[id]/check-in: katılımcıya check-in yapar.
import { toResponse } from "@/lib/http";
import { checkIn } from "@/lib/services";

interface Context {
  params: Promise<{ id: string }>;
}

export async function POST(_request: Request, { params }: Context) {
  const { id } = await params;
  return toResponse(checkIn(Number(id)));
}
