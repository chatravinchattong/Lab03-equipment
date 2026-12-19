import type { Equipment } from "../types";
import "./EquipmentRow.css";

interface EquipmentRowProps {
  item: Equipment;
  onBorrow: (id: number) => void;
  onReturn: (id: number) => void;
  onRemove: (id: number) => void;
}

export function EquipmentRow({ item, onBorrow, onReturn, onRemove }: EquipmentRowProps) {
  // เช็กง่ายๆ ว่าชิ้นนี้ว่างอยู่ไหม (true = ว่าง, false = ถูกยืม)
  const isAvailable = item.status === "available";

  return (
    <li className={isAvailable ? "row free" : "row busy"}>
      <span>
        {item.name} · {isAvailable ? "ว่าง" : `${item.borrowedBy}ยืม`}
      </span>

      {/* ถ้าว่างแสดงปุ่ม "ยืม" ถ้าไม่ว่างแสดงปุ่ม "คืน" */}
      {isAvailable ? (
        <button type="button" onClick={() => onBorrow(item.id)}>ยืม</button>
      ) : (
        <button type="button" onClick={() => onReturn(item.id)}>คืน</button>
      )}

      <button type="button" onClick={() => onRemove(item.id)}>ลบ</button>
    </li>
  );
}