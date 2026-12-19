import type { Equipment } from "../types";
import { EquipmentRow } from "./EquipmentRow";

interface EquipmentListProps {
  items: readonly Equipment[];
  onBorrow: (id: number) => void;
  onReturn: (id: number) => void;
  onRemove: (id: number) => void;
}

export function EquipmentList({ items, onBorrow, onReturn, onRemove }: EquipmentListProps) {
  return (
    <ul>
      {items.map((item) => (
        <EquipmentRow
          key={item.id} // ต้องใส่ key เป็น id เสมอเพื่อให้ React จำแถวไม่สลับกัน
          item={item}
          onBorrow={onBorrow}
          onReturn={onReturn}
          onRemove={onRemove}
        />
      ))}
    </ul>
  );
}