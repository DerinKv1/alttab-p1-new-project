// Etkinliğin kayıtlı, check-in yapan ve boş kontenjan sayılarını gösterir.
import type { EventSummary } from "@/lib/types";

export function SummaryCard({ summary }: { summary: EventSummary }) {
  return (
    <dl className="summary-card">
      <div>
        <dt>Kayıtlı</dt>
        <dd>{summary.registered}</dd>
      </div>
      <div>
        <dt>Check-in yapan</dt>
        <dd>{summary.checkedIn}</dd>
      </div>
      <div>
        <dt>Boş kontenjan</dt>
        <dd>{summary.available}</dd>
      </div>
    </dl>
  );
}
