'use client';

import { deleteEmployee } from './actions';

type Props = {
  id: number;
  name: string;
};

export default function DeleteButton({ id, name }: Props) {
  return (
    <button
      type="button"
      onClick={async () => {
        // Dialog konfirmasi ini sekarang berjalan aman di sisi browser (Client)
        if (confirm(`Apakah Anda yakin ingin menghapus karyawan "${name}"?`)) {
          await deleteEmployee(id);
        }
      }}
      className="text-red-500 hover:text-red-700 text-sm font-medium transition-colors"
    >
      Hapus
    </button>
  );
}