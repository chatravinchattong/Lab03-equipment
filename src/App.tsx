import { useState } from "react";
import type { Equipment } from "./types";
import { loadItems, saveItems } from "./data/store";
import {
  addItem,
  borrowItem,
  listAvailable,
  removeItem,
  returnItem,
} from "./domain/borrowRules";
import { EquipmentList } from "./components/EquipmentList";
import { AddForm } from "./components/AddForm";
import { useDocumentTitle } from "./hooks/useDocumentTitle";

const USER_ID = "ก้อง";

export default function App() {
  // 1. State ทั้ง 3 ตัวของแอป
  const [items, setItems] = useState<Equipment[]>(loadItems);
  const [message, setMessage] = useState("");
  const [open, setOpen] = useState(true);

  // 2. ค่าที่คำนวณได้จาก items (ไม่ต้องสร้าง useState เพิ่ม)
  const available = listAvailable(items).length;
  useDocumentTitle(`ว่าง ${available} ชิ้น`);

  // 3. ฟังก์ชันจัดการปุ่มต่างๆ
  function handleBorrow(id: number) {
    try {
      const next = borrowItem(items, id, USER_ID);
      setItems(next);
      saveItems(next);
      setMessage("");
    } catch (err) {
      setMessage(err instanceof Error ? err.message : "เกิดข้อผิดพลาด");
    }
  }

  function handleReturn(id: number) {
    try {
      const next = returnItem(items, id);
      setItems(next);
      saveItems(next);
      setMessage("");
    } catch (err) {
      setMessage(err instanceof Error ? err.message : "เกิดข้อผิดพลาด");
    }
  }

  function handleRemove(id: number) {
    const next = removeItem(items, id);
    setItems(next);
    saveItems(next);
    setMessage("");
  }

  function handleAdd(name: string): boolean {
    try {
      const next = addItem(items, name);
      setItems(next);
      saveItems(next);
      setMessage("");
      return true;
    } catch (err) {
      setMessage(err instanceof Error ? err.message : "เกิดข้อผิดพลาด");
      return false;
    }
  }

  // 4. ส่วนที่แสดงบนหน้าจอ
  return (
    <main>
      <h1>ระบบยืม-คืนอุปกรณ์</h1>

      <button 
        type="button" 
        style={{ marginBottom: 12}}
        onClick={() => setOpen((!open))}>
        {open ? "ซ่อนฟอร์ม" : "เปิดฟอร์ม"}
      </button>

      {/* ถ้า open เป็น true จะแสดงฟอร์ม ถ้าเป็น false จะถอดออก (unmount) */}
      {open && <AddForm onAdd={handleAdd} />}

      {/* ถ้ามีข้อความ error จะแสดงออกมา */}
      {message && <p role="alert">{message}</p>}

      <p>
        มีอุปกรณ์ {items.length} รายการ · ว่าง {available}
      </p>

      <EquipmentList
        items={items}
        onBorrow={handleBorrow}
        onReturn={handleReturn}
        onRemove={handleRemove}
      />
    </main>
  );
}