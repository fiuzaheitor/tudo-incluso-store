import { CircleCheck, CircleX, Inbox, LoaderCircle, Truck, type LucideIcon } from "lucide-react";
import type { OrderStatus } from "@/types/api";
import { cx } from "@/utils/cx";
import { STATUS } from "@/utils/format";
import styles from "./StatusBadge.module.scss";

const ICONS: Record<OrderStatus, LucideIcon> = {
  received: Inbox,
  processing: LoaderCircle,
  shipped: Truck,
  completed: CircleCheck,
  canceled: CircleX,
};

export function StatusBadge({ status }: { status: OrderStatus }) {
  const Icon = ICONS[status] ?? Inbox;
  return (
    <span className={cx(styles.badge, styles[status] ?? styles.received)}>
      <Icon aria-hidden size={14} />
      {STATUS[status] ?? status}
    </span>
  );
}
