'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { ArrowLeft, Save } from 'lucide-react';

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

interface FormData {
  skorKualitas: number;
  skorBiaya: number;
  skorWaktu: number;
  skorLayanan: number;
  catatanPPK: string;
}

export default function PenilaianPage() {
  const [paket, setPaket] = useState<PaketData | null>(null);
  const [formData, setFormData] = useState<FormData>({
    skorKualitas: 0,
    skorBiaya: 0,
    skorWaktu: 0,
    skorLayanan: 0,
    catatanPPK: ''
  });
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  
  const router = useRouter();
  const params = useParams();
  const idPaket = params.id as string;

  useEffect(() => {
    fetchPaketData();
  }, [idPaket]);

  const fetchPaketData = async () => {
    try {
      const response = await fetch(`/api/paket/${idPaket}`);
      const data = await response.json();

      if (response.status === 401) {
        router.push('/');
        return;
      }

      if (response.status === 403) {
        setError('Anda tidak memiliki akses ke paket ini');
        return;
      }

      if (data.success) {
        setPaket(data.data);
        if (data.data.Status_Penilaian === 'Sudah Dinilai') {
          setError('Paket ini sudah pernah dinilai');
        }
      } else {
        setError(data.error || 'Gagal memuat data paket');
      }
    } catch (error) {
      setError('Terjadi kesalahan sistem');
    } finally {
      setIsLoading(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'catatanPPK' ? value : Number(value)
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');
    setSuccess('');

    // Validate scores
    const scores = [formData.skorKualitas, formData.skorBiaya, formData.skorWaktu, formData.skorLayanan];
    if (scores.some(score => score < 0 || score > 100)) {
      setError('Semua skor harus berada dalam rentang 0-100');
      setIsSubmitting(false);
      return;
    }

    if (scores.some(score => score === 0)) {
      setError('Semua skor harus diisi dan tidak boleh 0');
      setIsSubmitting(false);
      return;
    }

    try {
      const response = await fetch('/api/penilaian', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          idPaket,
          ...formData
        }),
      });

      const data = await response.json();

      if (data.success) {
        setSuccess(`Penilaian berhasil disimpan! Nilai Akhir: ${data.data.nilaiAkhir} (${data.data.kategoriKinerja})`);
        setTimeout(() => {
          router.push('/dashboard');
        }, 2000);
      } else {
        setError(data.error || 'Gagal menyimpan penilaian');
      }
    } catch (error) {
      setError('Terjadi kesalahan sistem');
    } finally {
      setIsSubmitting(false);
    }
  };

  const calculatePreviewScore = () => {
    const scores = {
      kualitas: formData.skorKualitas,
      biaya: formData.skorBiaya,
      waktu: formData.skorWaktu,
      layanan: formData.skorLayanan
    };

    const weights = {
      kualitas: 0.3,
      biaya: 0.25,
      waktu: 0.25,
      layanan: 0.2,
    };

    const nilaiAkhir = (
      scores.kualitas * weights.kualitas +
      scores.biaya * weights.biaya +
      scores.waktu * weights.waktu +
      scores.layanan * weights.layanan
    );

    return Math.round(nilaiAkhir * 100) / 100;
  };

  const getKategoriKinerja = (nilaiAkhir: number): string => {
    if (nilaiAkhir >= 90) return 'Sangat Baik';
    if (nilaiAkhir >= 80) return 'Baik';
    if (nilaiAkhir >= 70) return 'Cukup';
    if (nilaiAkhir >= 60) return 'Kurang';
    return 'Sangat Kurang';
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

  const previewScore = calculatePreviewScore();

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center h-16">
            <Button
              variant="ghost"
              onClick={() => router.push('/dashboard')}
              className="flex items-center gap-2 mr-4"
            >
              <ArrowLeft className="w-4 h-4" />
              Kembali
            </Button>
            <h1 className="text-xl font-semibold text-gray-900">
              Form Penilaian Kinerja Penyedia
            </h1>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-md mb-6">
            {error}
          </div>
        )}

        {success && (
          <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-md mb-6">
            {success}
          </div>
        )}

        {paket && (
          <>
            {/* Package Info */}
            <Card className="mb-8">
              <CardHeader>
                <CardTitle>Informasi Paket</CardTitle>
                <CardDescription>
                  Detail paket pekerjaan yang akan dinilai
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label className="text-sm font-medium text-gray-600">Nama Paket</Label>
                    <p className="text-sm text-gray-900 mt-1">{paket.Nama_Paket}</p>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-gray-600">Nama Penyedia</Label>
                    <p className="text-sm text-gray-900 mt-1">{paket.Nama_Penyedia}</p>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-gray-600">Nama Satker</Label>
                    <p className="text-sm text-gray-900 mt-1">{paket.Nama_Satker}</p>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-gray-600">ID Paket</Label>
                    <p className="text-sm text-gray-900 mt-1">{paket.ID_Paket}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Evaluation Form */}
            <Card className="mb-8">
              <CardHeader>
                <CardTitle>Form Penilaian</CardTitle>
                <CardDescription>
                  Berikan penilaian untuk setiap kriteria dengan skala 0-100
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="skorKualitas">
                        Skor Kualitas (Bobot: 30%)
                      </Label>
                      <Input
                        id="skorKualitas"
                        name="skorKualitas"
                        type="number"
                        min="0"
                        max="100"
                        placeholder="0-100"
                        value={formData.skorKualitas || ''}
                        onChange={handleInputChange}
                        required
                        disabled={isSubmitting || paket.Status_Penilaian === 'Sudah Dinilai'}
                      />
                      <p className="text-xs text-gray-500">
                        Penilaian terhadap kualitas hasil pekerjaan
                      </p>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="skorBiaya">
                        Skor Biaya (Bobot: 25%)
                      </Label>
                      <Input
                        id="skorBiaya"
                        name="skorBiaya"
                        type="number"
                        min="0"
                        max="100"
                        placeholder="0-100"
                        value={formData.skorBiaya || ''}
                        onChange={handleInputChange}
                        required
                        disabled={isSubmitting || paket.Status_Penilaian === 'Sudah Dinilai'}
                      />
                      <p className="text-xs text-gray-500">
                        Penilaian terhadap efisiensi penggunaan biaya
                      </p>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="skorWaktu">
                        Skor Waktu (Bobot: 25%)
                      </Label>
                      <Input
                        id="skorWaktu"
                        name="skorWaktu"
                        type="number"
                        min="0"
                        max="100"
                        placeholder="0-100"
                        value={formData.skorWaktu || ''}
                        onChange={handleInputChange}
                        required
                        disabled={isSubmitting || paket.Status_Penilaian === 'Sudah Dinilai'}
                      />
                      <p className="text-xs text-gray-500">
                        Penilaian terhadap ketepatan waktu penyelesaian
                      </p>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="skorLayanan">
                        Skor Layanan (Bobot: 20%)
                      </Label>
                      <Input
                        id="skorLayanan"
                        name="skorLayanan"
                        type="number"
                        min="0"
                        max="100"
                        placeholder="0-100"
                        value={formData.skorLayanan || ''}
                        onChange={handleInputChange}
                        required
                        disabled={isSubmitting || paket.Status_Penilaian === 'Sudah Dinilai'}
                      />
                      <p className="text-xs text-gray-500">
                        Penilaian terhadap kualitas layanan dan komunikasi
                      </p>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="catatanPPK">Catatan PPK (Opsional)</Label>
                    <Textarea
                      id="catatanPPK"
                      name="catatanPPK"
                      placeholder="Tambahkan catatan atau komentar mengenai penilaian ini..."
                      value={formData.catatanPPK}
                      onChange={handleInputChange}
                      disabled={isSubmitting || paket.Status_Penilaian === 'Sudah Dinilai'}
                      rows={4}
                    />
                  </div>

                  {/* Preview Score */}
                  {previewScore > 0 && (
                    <div className="bg-blue-50 border border-blue-200 rounded-md p-4">
                      <h4 className="font-medium text-blue-900 mb-2">Preview Hasil Penilaian</h4>
                      <div className="text-sm text-blue-800">
                        <p>Nilai Akhir: <span className="font-bold">{previewScore}</span></p>
                        <p>Kategori Kinerja: <span className="font-bold">{getKategoriKinerja(previewScore)}</span></p>
                      </div>
                    </div>
                  )}

                  <div className="flex gap-4">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => router.push('/dashboard')}
                      disabled={isSubmitting}
                    >
                      Batal
                    </Button>
                    <Button
                      type="submit"
                      disabled={isSubmitting || paket.Status_Penilaian === 'Sudah Dinilai'}
                      className="flex items-center gap-2"
                    >
                      <Save className="w-4 h-4" />
                      {isSubmitting ? 'Menyimpan...' : 'Simpan Penilaian'}
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          </>
        )}
      </main>
    </div>
  );
}
