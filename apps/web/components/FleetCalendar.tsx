import type { Content } from "@/content/types";

type Status = "rented" | "reserved" | "service";
type Booking = { from: number; to: number; status: Status };

const statusColor: Record<Status, string> = {
  rented: "var(--carbon)",
  reserved: "var(--ember)",
  service: "var(--peach)",
};

/** One row per vehicle. Days run from 1 (Monday) to 7 (Sunday), both included. */
const vehicles: Booking[][] = [
  [{ from: 1, to: 3, status: "rented" }, { from: 5, to: 7, status: "reserved" }],
  [{ from: 1, to: 2, status: "reserved" }, { from: 4, to: 6, status: "rented" }],
  [{ from: 2, to: 3, status: "service" }, { from: 5, to: 7, status: "rented" }],
  [{ from: 1, to: 5, status: "rented" }, { from: 6, to: 7, status: "reserved" }],
];

/** Illustration only. Replace with a real product screenshot. */
export function FleetCalendar({ labels }: { labels: Content["work"]["calendar"] }) {
  return (
    <div>
      <div className="board" aria-hidden="true">
        <div className="days">
          <span />
          {labels.days.map((day) => (
            <span key={day}>{day}</span>
          ))}
        </div>
        {vehicles.map((bookings, index) => (
          <div className="row" key={index}>
            <span style={{ gridRow: 1 }}>{`${labels.vehicle} ${index + 1}`}</span>
            {bookings.map(({ from, to, status }) => (
              // Column 1 holds the vehicle name, so day 1 starts at line 2.
              <i key={from} style={{ gridArea: `1 / ${from + 1} / 2 / ${to + 2}`, background: statusColor[status] }} />
            ))}
          </div>
        ))}
        <div className="key">
          {(["rented", "reserved", "service"] as const).map((status) => (
            <span key={status}>
              <b style={{ background: statusColor[status] }} />
              {labels[status]}
            </span>
          ))}
        </div>
      </div>
      <p className="cap muted">{labels.caption}</p>
    </div>
  );
}
