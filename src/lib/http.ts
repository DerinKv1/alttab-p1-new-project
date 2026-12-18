// Route Handler'ların ortak yardımcıları: JSON okuma ve sonucu yanıta çevirme.
import type { Result } from "./types";
import type { RawInput } from "./validation";

const ERROR_STATUS = { invalid: 400, not_found: 404, conflict: 409 };

// Gövde geçerli bir JSON nesnesi değilse boş nesne döner; eksikleri doğrulama yakalar.
export async function readJson(request: Request): Promise<RawInput> {
  try {
    const body: unknown = await request.json();
    return typeof body === "object" && body !== null ? { ...body } : {};
  } catch {
    return {};
  }
}

export function toResponse<T>(result: Result<T>, successStatus = 200) {
  if (result.ok) return Response.json(result.value, { status: successStatus });

  const status = ERROR_STATUS[result.reason];
  return Response.json({ errors: result.errors }, { status });
}
