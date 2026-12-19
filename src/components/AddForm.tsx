import { useState } from "react";
import type { SubmitEvent } from "react";

interface AddFormProps {
  onAdd: (name: string) => boolean; // คืน true ถ้าเพิ่มสำเร็จ, false ถ้า error
}

export function AddForm({ onAdd }: AddFormProps) {
  const [name, setName] = useState("");

  function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault(); // กันไม่ให้หน้าเว็บรีเฟรชเองเวลากดปุ่มส่งฟอร์ม

    const ok = onAdd(name);
    if (ok) {
      setName(""); // ถ้าเพิ่มสำเร็จ ค่อยล้างช่องให้ว่าง
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="equipment-name">ชื่ออุปกรณ์</label>
      <input
        id="equipment-name"
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <button type="submit">เพิ่ม</button>
    </form>
  );
}