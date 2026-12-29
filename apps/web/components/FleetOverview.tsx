import type { Content } from "@/content/types";

type Status = "rented" | "available" | "service";

const statusColor: Record<Status, string> = {
  rented: "var(--carbon)",
  available: "var(--peach)",
  service: "var(--ember)",
};

/** Sample numbers for the drawing, not real customer data. */
const fleet: { status: Status; count: number }[] = [
  { status: "rented", count: 13 },
  { status: "available", count: 9 },
  { status: "service", count: 2 },
];

type Labels = Content["work"]["overview"];

/** One square per vehicle, colored by status, with a key. */
export function FleetCars({ labels }: { labels: Labels }) {
  return (
    <>
      <p className="board-title">{labels.today}</p>
      <div className="cars">
        {fleet.flatMap(({ status, count }) =>
          Array.from({ length: count }, (_, index) => (
            <i key={`${status}-${index}`} style={{ background: statusColor[status] }} />
          )),
        )}
      </div>
      <div className="key">
        {fleet.map(({ status, count }) => (
          <span key={status}>
            <b style={{ background: statusColor[status] }} />
            {labels[status]} {count}
          </span>
        ))}
      </div>
    </>
  );
}

/** Drawing of what the fleet dashboard shows. Swap it for a screenshot when there is one. */
export function FleetOverview({ labels }: { labels: Labels }) {
  return (
    <div>
      <div className="board" aria-hidden="true">
        <FleetCars labels={labels} />
        <p className="board-title">{labels.attention}</p>
        {labels.alerts.map(({ title, vehicle, when }) => (
          <div className="alert" key={title}>
            <strong>{title}</strong>
            <span>{vehicle}</span>
            <span>{when}</span>
          </div>
        ))}
      </div>
      <p className="cap muted">{labels.caption}</p>
    </div>
  );
}
