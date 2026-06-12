import { prisma } from '@/lib/prisma';
import { notFound } from 'next/navigation';
import EditEmployeeForm from './EditEmployeeForm';
import { updateEmployee } from '../../actions';

// Pastikan tipe params dibungkus Promise jika menggunakan Next.js terbaru
type PageProps = {
  params: Promise<{ id: string }> | { id: string };
};

export default async function EditPage({ params }: PageProps) {
  // 1. SOLUSI UTAMA: Selesaikan Promise params terlebih dahulu
  const resolvedParams = params instanceof Promise ? await params : params;
  
  // 2. Ambil id dan ubah menjadi interger (sekarang dijamin bukan NaN lagi)
  const employeeId = parseInt(resolvedParams.id);

  if (isNaN(employeeId)) {
    notFound();
  }

  // 3. Ambil data karyawan yang mau diedit beserta relasi skill-nya
  const employee = await prisma.employee.findUnique({
    where: { id: employeeId },
    include: { skills: true }
  });

  if (!employee) notFound();

  // Ambil data master untuk dropdown pilihan
  const departments = await prisma.department.findMany();
  const positions   = await prisma.position.findMany();
  const skills      = await prisma.skill.findMany();

  // Handler khusus di sisi Server
  async function handleServerSubmit(formData: FormData) {
    'use server';
    await updateEmployee(employeeId, formData);
  }

  return (
    <main className="max-w-3xl mx-auto p-6">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Edit Data Karyawan: {employee.name}</h1>
      
      <EditEmployeeForm 
        employee={employee}
        departments={departments}
        positions={positions}
        skills={skills}
        serverAction={handleServerSubmit}
      />
    </main>
  );
}