const STATUS_MAP = {
  PENDING:          { label: "Pending",          cls: "badge-yellow" },
  PREPARING:        { label: "Preparing",        cls: "badge-blue"   },
  OUT_FOR_DELIVERY: { label: "Out for Delivery", cls: "badge-orange" },
  DELIVERED:        { label: "Delivered",        cls: "badge-green"  },
  CANCELLED:        { label: "Cancelled",        cls: "badge-red"    },
};

export function StatusBadge({ status }) {
  const s = STATUS_MAP[status] || { label: status, cls: "badge-gray" };
  return <span className={`badge ${s.cls}`}>{s.label}</span>;
}

const STEPS = [
  { key: "PENDING",          label: "Order Placed" },
  { key: "PREPARING",        label: "Preparing"    },
  { key: "OUT_FOR_DELIVERY", label: "On the Way"   },
  { key: "DELIVERED",        label: "Delivered"    },
];

export function OrderTimeline({ status }) {
  if (status === "CANCELLED") return (
    <div className="badge badge-red" style={{ margin: "8px 0" }}>Order Cancelled</div>
  );
  const currentIdx = STEPS.findIndex(s => s.key === status);
  return (
    <div className="timeline">
      {STEPS.map((step, i) => {
        const done   = i < currentIdx;
        const active = i === currentIdx;
        return (
          <div key={step.key} className={`timeline-step ${done ? "done" : ""} ${active ? "active" : ""}`}>
            <div className="timeline-dot">{done ? "✓" : i + 1}</div>
            <div className="timeline-label">{step.label}</div>
          </div>
        );
      })}
    </div>
  );
}

export function formatDate(iso) {
  return new Date(iso).toLocaleString("en-PK", { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" });
}

export function formatCurrency(n) {
  return `Rs. ${n.toLocaleString()}`;
}
