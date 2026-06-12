'use client';

import { useState } from 'react';
import Link from 'next/link';

type Props = {
  employee: any;
  departments: any[];
  positions: any[];
  skills: any[];
  serverAction: (formData: FormData) => Promise<void>; // Tambahkan ini di props
};

export default function EditEmployeeForm({ employee, departments, positions, skills, serverAction }: Props) {
  const currentPosition = positions.find(p => p.id === employee.positionId);
  const [selectedDeptId, setSelectedDeptId] = useState<string>(currentPosition?.departmentId?.toString() || '');

  const filteredPositions = positions.filter(p => p.departmentId === parseInt(selectedDeptId));
  const currentSkillIds = employee.skills.map((s: any) => s.id);

  return (
    // Form action langsung mengarah ke serverAction yang dioper secara aman oleh Server Component
    <form action={serverAction} className="bg-white p-6 rounded-lg shadow space-y-4">
      
      {/* NAMA */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Nama Lengkap</label>
        <input type="text" name="name" defaultValue={employee.name} required className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
      </div>

      {/* EMAIL */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
        <input type="email" name="email" defaultValue={employee.email} required className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
      </div>

      {/* GENDER */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Jenis Kelamin</label>
        <div className="flex gap-6">
          <label className="flex items-center gap-2 cursor-pointer"><input type="radio" name="gender" value="male" defaultChecked={employee.gender === 'male'} required /> <span className="text-sm">Laki-laki</span></label>
          <label className="flex items-center gap-2 cursor-pointer"><input type="radio" name="gender" value="female" defaultChecked={employee.gender === 'female'} /> <span className="text-sm">Perempuan</span></label>
        </div>
      </div>

      {/* STATUS */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Status Karyawan</label>
        <select name="status" defaultValue={employee.status} required className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
          <option value="active">Aktif</option>
          <option value="probation">Masa Percobaan</option>
          <option value="inactive">Tidak Aktif</option>
        </select>
      </div>

      {/* CASCADING DROPDOWN */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Departemen</label>
          <select value={selectedDeptId} onChange={(e) => setSelectedDeptId(e.target.value)} className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
            <option value="">-- Pilih Departemen --</option>
            {departments.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Jabatan</label>
          <select name="positionId" defaultValue={employee.positionId} required className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
            {filteredPositions.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
          </select>
        </div>
      </div>

      {/* CHECKBOX SKILL */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Skill</label>
        <div className="grid grid-cols-2 gap-2">
          {skills.map((skill) => (
            <label key={skill.id} className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" name="skills" value={skill.id} defaultChecked={currentSkillIds.includes(skill.id)} className="w-4 h-4 text-blue-600" />
              <span className="text-sm">{skill.name}</span>
            </label>
          ))}
        </div>
      </div>

      {/* UPLOAD FILE */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Ganti Foto Profil (Biarkan kosong jika tidak diubah)</label>
        <input type="file" name="photo" accept="image/*" className="w-full text-sm text-gray-600" />
      </div>

      {/* BUTTONS */}
      <div className="flex gap-4 pt-2">
        <Link href="/employees" className="w-1/2 text-center bg-gray-200 text-gray-700 py-2 px-4 rounded-md text-sm font-medium hover:bg-gray-300 transition-colors">Batal</Link>
        <button type="submit" className="w-1/2 bg-blue-600 text-white py-2 px-4 rounded-md text-sm font-medium hover:bg-blue-700 transition-colors">Simpan Perubahan</button>
      </div>
    </form>
  );
}