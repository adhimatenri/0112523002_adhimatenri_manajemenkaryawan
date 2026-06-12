import { prisma } from '@/lib/prisma';
import EmployeeForm from './employeeForm';
import DeleteButton from './DeleteButton'; // 📌 Import komponen tombol hapus yang baru
import Image from 'next/image';
import Link from 'next/link';

type SearchProps = {
  searchParams: Promise<{
    search?: string;
    status?: string;
    page?: string;
  }> | {
    search?: string;
    status?: string;
    page?: string;
  };
};

export default async function EmployeesPage({ searchParams }: SearchProps) {
  // Mengantisipasi tipe data searchParams di Next.js versi terbaru
  const resolvedSearchParams = searchParams instanceof Promise ? await searchParams : searchParams;

  const search = resolvedSearchParams.search || '';
  const status = resolvedSearchParams.status || '';
  const currentPage = parseInt(resolvedSearchParams.page || '1');
  const itemsPerPage = 5; 

  // Susun query filter untuk Prisma
  const whereClause: any = {};
  if (search) {
    whereClause.name = { contains: search };
  }
  if (status) {
    whereClause.status = status;
  }

  // Ambil total data untuk hitung halaman pagination
  const totalItems = await prisma.employee.count({ where: whereClause });
  const totalPages = Math.ceil(totalItems / itemsPerPage);

  // Ambil data karyawan dari database
  const employees = await prisma.employee.findMany({
    where: whereClause,
    skip: (currentPage - 1) * itemsPerPage,
    take: itemsPerPage,
    include: {
      skills: true,
      position: { include: { department: true } },
    },
    orderBy: { createdAt: 'desc' },
  });

  // Ambil master data untuk form dropdown
  const departments = await prisma.department.findMany();
  const positions   = await prisma.position.findMany();
  const skills      = await prisma.skill.findMany();

  return (
    <main className="max-w-6xl mx-auto p-6 space-y-8">
      <h1 className="text-2xl font-bold text-gray-900">Manajemen Karyawan</h1>

      {/* Form Tambah Karyawan */}
      <EmployeeForm departments={departments} positions={positions} skills={skills} />

      {/* FILTER & SEARCH BAR */}
      <div className="bg-white p-4 rounded-lg shadow flex flex-col md:flex-row gap-4 items-center justify-between">
        <form method="GET" className="w-full flex flex-col md:flex-row gap-3">
          <input
            type="text"
            name="search"
            defaultValue={search}
            placeholder="Cari nama karyawan..."
            className="flex-1 border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <select
            name="status"
            defaultValue={status}
            className="border border-gray-300 rounded-md px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Semua Status</option>
            <option value="active">Aktif</option>
            <option value="probation">Masa Percobaan</option>
            <option value="inactive">Tidak Aktif</option>
          </select>
          <button type="submit" className="bg-gray-800 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-gray-900">
            Terapkan Filter
          </button>
          {(search || status) && (
            <Link href="/employees" className="text-sm text-red-500 hover:underline flex items-center justify-center">
              Reset
            </Link>
          )}
        </form>
      </div>

      {/* TABEL DATA KARYAWAN */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-gray-600 uppercase text-xs">
              <tr>
                <th className="px-4 py-3 text-left">Foto</th>
                <th className="px-4 py-3 text-left">Nama & Email</th>
                <th className="px-4 py-3 text-left">Gender</th>
                <th className="px-4 py-3 text-left">Jabatan & Dept.</th>
                <th className="px-4 py-3 text-left">Skill</th>
                <th className="px-4 py-3 text-left">Status</th>
                <th className="px-4 py-3 text-center">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {employees.length === 0 && (
                <tr><td colSpan={7} className="text-center py-12 text-gray-400">Data karyawan tidak ditemukan.</td></tr>
              )}
              {employees.map((emp) => (
                <tr key={emp.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3">
                    {emp.photoPath ? (
                      <Image src={emp.photoPath} alt={emp.name} width={40} height={40} className="w-10 h-10 rounded-full object-cover" />
                    ) : (
                      <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center text-gray-400 text-xs">N/A</div>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    <p className="font-medium text-gray-900">{emp.name}</p>
                    <p className="text-gray-400 text-xs">{emp.email}</p>
                  </td>
                  <td className="px-4 py-3 text-gray-600 capitalize">{emp.gender === 'male' ? '👨 Laki-laki' : '👩 Perempuan'}</td>
                  <td className="px-4 py-3">
                    <p className="font-medium text-gray-700">{emp.position.name}</p>
                    <p className="text-gray-400 text-xs">{emp.position.department.name}</p>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex flex-wrap gap-1">
                      {emp.skills.map((s) => (
                        <span key={s.id} className="bg-blue-100 text-blue-700 text-xs px-2 py-0.5 rounded-full">{s.name}</span>
                      ))}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                      emp.status === 'active' ? 'bg-green-100 text-green-700' :
                      emp.status === 'probation' ? 'bg-yellow-100 text-yellow-700' : 'bg-gray-100 text-gray-500'
                    }`}>{emp.status === 'active' ? 'Aktif' : emp.status === 'probation' ? 'Masa Percobaan' : 'Tidak Aktif'}</span>
                  </td>
                  <td className="px-4 py-3 text-center">
                    <div className="flex gap-3 justify-center items-center">
                      <Link href={`/employees/${emp.id}/edit`} className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                        Edit
                      </Link>
                      
                      {/* 📌 Menggunakan komponen tombol hapus baru yang aman dari error */}
                      <DeleteButton id={emp.id} name={emp.name} />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* PAGINATION CONTROLLER */}
        {totalPages > 1 && (
          <div className="px-6 py-4 bg-gray-50 border-t flex items-center justify-between">
            <span className="text-sm text-gray-600">Menampilkan halaman {currentPage} dari {totalPages}</span>
            <div className="flex gap-2">
              <Link
                href={`/employees?search=${search}&status=${status}&page=${currentPage - 1}`}
                className={`px-3 py-1 text-sm bg-white border rounded shadow-sm ${currentPage <= 1 ? 'pointer-events-none opacity-50' : 'hover:bg-gray-50'}`}
              >
                Sebelumnya
              </Link>
              <Link
                href={`/employees?search=${search}&status=${status}&page=${currentPage + 1}`}
                className={`px-3 py-1 text-sm bg-white border rounded shadow-sm ${currentPage >= totalPages ? 'pointer-events-none opacity-50' : 'hover:bg-gray-50'}`}
              >
                Selanjutnya
              </Link>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}