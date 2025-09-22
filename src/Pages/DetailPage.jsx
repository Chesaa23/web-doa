// src/pages/DetailPage.jsx
import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';

const DetailPage = () => {
  const { id } = useParams();
  const [doa, setDoa] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDoaDetail = async () => {
      try {
        const response = await fetch(`https://doa-doa-api-ahmadramadhan.fly.dev/api/${id}`);
        const data = await response.json();
        setDoa(data);
      } catch (error) {
        console.error('Error fetching detail:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchDoaDetail();
  }, [id]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="text-xl text-gray-600">Loading...</div>
      </div>
    );
  }

  if (!doa) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="text-xl text-red-600">Doa tidak ditemukan</div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-3xl">
      <Link
        to="/"
        className="inline-block mb-6 text-blue-600 hover:underline  items-center"
      >
        ← Kembali ke Daftar Doa
      </Link>

      <div className="bg-white rounded-lg shadow-lg p-6">
        <h1 className="text-2xl font-bold text-gray-800 mb-4">{doa.doa}</h1>

        <div className="mb-4">
          <h2 className="text-lg font-semibold text-gray-700">Ayat:</h2>
          <p className="text-gray-800 mt-2 leading-relaxed">{doa.ayat}</p>
        </div>

        <div className="mb-4">
          <h2 className="text-lg font-semibold text-gray-700">Latin:</h2>
          <p className="text-gray-800 mt-2 italic">{doa.latin}</p>
        </div>

        <div className="mb-4">
          <h2 className="text-lg font-semibold text-gray-700">Terjemahan:</h2>
          <p className="text-gray-800 mt-2">{doa.terjemahan}</p>
        </div>

        <div>
          <span className="inline-block bg-green-100 text-green-800 text-sm px-3 py-1 rounded-full">
            Kategori: {doa.kategori}
          </span>
        </div>
      </div>
    </div>
  );
};

export default DetailPage;