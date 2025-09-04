'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { LogOut, FileText, CheckCircle, Clock } from 'lucide-react';

interface PPKData {
  NIP: string;
  Nama_Lengkap: string;
  Kode_Satker: string;
  Nama_Satker: string;
  Jabatan: string;
}

interface PaketData {
  ID_Paket: string;
  Nama_Paket: string;
  Kode_Satker: string;
  Nama_Satker: string;
  ID_Penyedia: string;
  Nama_Penyedia: string;
  NIP_PPK: string;
  Status_Penilaian: string;
}

export default function DashboardPage() {
  const [user, setUser] = useState<PPKData | null>(null);
  const [paketList, setPaketList] = useState<PaketData[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const router = useRouter();

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const response = await fetch('/api/paket');
      const data = await response.json();

      if (response.status === 401) {
        router.push('/');
        return;
      }

      if (data.success) {
        setPaketList(data.data);
        // Get user info from first package (since all packages belong to same PPK)
        if (data.data.length > 0) {
          // We need to get user info from session or make another API call
          // For now, we'll extract from the package data
          const firstPackage = data.data[0];
          setUser({
            NIP: firstPackage.NIP_PPK,
            Nama_Lengkap: '', // Will be populated from session
            Kode_Satker: firstPackage.Kode_Satker,
            Nama_Satker: firstPackage.Nama_Satker,
            Jabatan: ''
          });
        }
      } else {
        setError(data.error || 'Gagal memuat data');
      }
    } catch (error) {
      setError('Terjadi kesalahan sistem');
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
      router.push('/');
    } catch (error) {
      console.error('Logout error:', error);
      router.push('/');
    }
  };

  const handleEvaluate = (idPaket: string) => {
    router.push(`/penilaian/${idPaket}`);
  };

  const getStatusBadge = (status: string) => {
    if (status === 'Sudah Dinilai') {
      return (
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
          <CheckCircle className="w-3 h-3 mr-1" />
          Sudah Dinilai
        </span>
      );
    }
    return (
      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
        <Clock className="w-3 h-3 mr-1" />
        Belum Dinilai
      </span>
    );
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Memuat data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div>
              <h1 className="text-xl font-semibold text-gray-900">
                Dashboard PPK
              </h1>
            </div>
            <Button
              variant="outline"
              onClick={handleLogout}
              className="flex items-center gap-2"
            >
              <LogOut className="w-4 h-4" />
              Keluar
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">
                Selamat datang, {user?.Nama_Lengkap || 'PPK'}
              </CardTitle>
              <CardDescription>
                {user?.Nama_Satker && `dari ${user.Nama_Satker}`}
              </CardDescription>
            </CardHeader>
          </Card>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <FileText className="h-8 w-8 text-blue-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Total Paket</p>
                  <p className="text-2xl font-bold text-gray-900">{paketList.length}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <CheckCircle className="h-8 w-8 text-green-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Sudah Dinilai</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {paketList.filter(p => p.Status_Penilaian === 'Sudah Dinilai').length}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <Clock className="h-8 w-8 text-yellow-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Belum Dinilai</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {paketList.filter(p => p.Status_Penilaian === 'Belum Dinilai').length}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Package List */}
        <Card>
          <CardHeader>
            <CardTitle>Daftar Paket Pekerjaan</CardTitle>
            <CardDescription>
              Kelola penilaian kinerja penyedia untuk setiap paket pekerjaan
            </CardDescription>
          </CardHeader>
          <CardContent>
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-md mb-4">
                {error}
              </div>
            )}

            {paketList.length === 0 ? (
              <div className="text-center py-8">
                <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500">Tidak ada paket pekerjaan yang ditemukan</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Nama Paket
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Nama Penyedia
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Status Penilaian
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Aksi
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {paketList.map((paket) => (
                      <tr key={paket.ID_Paket} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm font-medium text-gray-900">
                            {paket.Nama_Paket}
                          </div>
                          <div className="text-sm text-gray-500">
                            ID: {paket.ID_Paket}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-900">
                            {paket.Nama_Penyedia}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          {getStatusBadge(paket.Status_Penilaian)}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          <Button
                            onClick={() => handleEvaluate(paket.ID_Paket)}
                            disabled={paket.Status_Penilaian === 'Sudah Dinilai'}
                            size="sm"
                          >
                            {paket.Status_Penilaian === 'Sudah Dinilai' 
                              ? 'Sudah Dinilai' 
                              : 'Beri Penilaian'
                            }
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
