'use client';

import { useState, useRef } from 'react';
import { createEmployee } from './actions';

type Department = { id: number; name: string };
type Position   = { id: number; name: string; departmentId: number };
type Skill      = { id: number; name: string };

type Props = {
  departments: Department[];
  positions:   Position[];
  skills:      Skill[];
};

export default function EmployeeForm({ departments, positions, skills }: Props) {
  const [selectedDeptId, setSelectedDeptId] = useState<string>('');
  const [errorMsg, setErrorMsg] = useState<string>('');
  const formRef = useRef<HTMLFormElement>(null);

  // Memfilter jabatan sesuai departemen yang dipilih [cite: 233]
  const filteredPositions = positions.filter(
    (p) => p.departmentId === parseInt(selectedDeptId)
  );

  const handleSubmit = async (formData: FormData) => {
    try {
      setErrorMsg('');
      await createEmployee(formData);
      formRef.current?.reset();
      setSelectedDeptId('');
      alert('✅ Karyawan berhasil ditambahkan!');
    } catch (err: any) {
      setErrorMsg(err.message || 'Terjadi kesalahan saat menyimpan data.');
    }
  };

  return (
    <form 
      ref={formRef} 
      action={handleSubmit} 
      className="bg-white p-6 rounded-lg shadow space-y-4"
    >
      <h2 className="text-xl font-semibold text-gray-900 border-b pb-2">Tambah Karyawan</h2>

      {errorMsg && (
        <div className="bg-red-50 border-l-4 border-red-500 p-3 text-sm text-red-700 rounded">
          ⚠️ {errorMsg}
        </div>
      )}

      {/* ── TEXT INPUT: Nama ── */}
      <div>
        <label className="block text-sm font-bold text-gray-800 mb-1">Nama Lengkap</label>
        <input
          type="text"
          name="name"
          required
          placeholder="Contoh: Budi Santoso"
          className="w-full border border-gray-400 bg-white rounded-md px-3 py-2 text-sm text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* ── EMAIL INPUT ── */}
      <div>
        <label className="block text-sm font-bold text-gray-800 mb-1">Email</label>
        <input
          type="email"
          name="email"
          required
          placeholder="budi@email.com"
          className="w-full border border-gray-400 bg-white rounded-md px-3 py-2 text-sm text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* ── RADIO BUTTON: Jenis Kelamin ── */}
      <div>
        <label className="block text-sm font-bold text-gray-800 mb-2">Jenis Kelamin</label>
        <div className="flex gap-6">
          <label className="flex items-center gap-2 cursor-pointer text-gray-900 font-medium">
            <input type="radio" name="gender" value="male" required className="w-4 h-4 text-blue-600 border-gray-400 bg-white focus:ring-blue-500" />
            <span>Laki-laki</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer text-gray-900 font-medium">
            <input type="radio" name="gender" value="female" className="w-4 h-4 text-blue-600 border-gray-400 bg-white focus:ring-blue-500" />
            <span>Perempuan</span>
          </label>
        </div>
      </div>

      {/* ── DROPDOWN BIASA: Status ── */}
      <div>
        <label className="block text-sm font-bold text-gray-800 mb-1">Status Karyawan</label>
        <select
          name="status"
          required
          className="w-full border border-gray-400 bg-white rounded-md px-3 py-2 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="" className="text-gray-550">-- Pilih Status --</option>
          <option value="active" className="text-gray-900">Aktif</option>
          <option value="probation" className="text-gray-900">Masa Percobaan</option>
          <option value="inactive" className="text-gray-900">Tidak Aktif</option>
        </select>
      </div>

      {/* ── CASCADING DROPDOWN: Department → Position ── */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-bold text-gray-800 mb-1">Departemen</label>
          <select
            name="departmentId"
            value={selectedDeptId}
            onChange={(e) => setSelectedDeptId(e.target.value)}
            className="w-full border border-gray-400 bg-white rounded-md px-3 py-2 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="" className="text-gray-500">-- Pilih Departemen --</option>
            {departments.map((d) => (
              <option key={d.id} value={d.id} className="text-gray-900">{d.name}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-bold text-gray-800 mb-1">Jabatan</label>
          <select
            name="positionId"
            required
            disabled={!selectedDeptId}
            className="w-full border border-gray-400 bg-white rounded-md px-3 py-2 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100 disabled:text-gray-400 disabled:cursor-not-allowed"
          >
            <option value="" className="text-gray-500">
              {selectedDeptId ? '-- Pilih Jabatan --' : '(Pilih departemen dulu)'}
            </option>
            {filteredPositions.map((p) => (
              <option key={p.id} value={p.id} className="text-gray-900">{p.name}</option>
            ))}
          </select>
        </div>
      </div>

      {/* ── CHECKBOX: Skill ── */}
      <div>
        <label className="block text-sm font-bold text-gray-800 mb-2">Skill (Bisa pilih lebih dari satu)</label>
        <div className="grid grid-cols-2 gap-2">
          {skills.map((skill) => (
            <label key={skill.id} className="flex items-center gap-2 cursor-pointer text-gray-900 font-medium">
              <input
                type="checkbox"
                name="skills"
                value={skill.id}
                className="w-4 h-4 text-blue-600 border-gray-400 bg-white rounded focus:ring-blue-500"
              />
              <span>{skill.name}</span>
            </label>
          ))}
        </div>
      </div>

      {/* ── FILE INPUT: Upload Foto ── */}
      <div>
        <label className="block text-sm font-bold text-gray-800 mb-1">Foto Profil</label>
        <input
          type="file"
          name="photo"
          accept="image/*"
          className="w-full text-sm text-gray-900 bg-white border border-gray-400 rounded-md file:mr-4 file:py-2 file:px-4 file:rounded-l-md file:border-0 file:text-sm file:bg-gray-100 file:text-gray-900 file:font-semibold hover:file:bg-gray-200"
        />
        <p className="text-xs text-gray-500 mt-1">Format: JPG, PNG, WEBP. Maks 2MB.</p>
      </div>

      <button
        type="submit"
        className="w-full bg-blue-600 text-white py-2.5 px-4 rounded-md text-sm font-bold hover:bg-blue-700 transition-colors shadow-sm"
      >
        Simpan Karyawan
      </button>
    </form>
  );
}