// src/pages/HomePage.jsx
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import DoaCard from '../components/DoaCard';
import Pagination from '../components/Pagination';

const HomePage = () => {
  const [doaList, setDoaList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

useEffect(() => {
  const fetchDoa = async () => {
    try {
      const response = await fetch(
        'https://cors-anywhere.herokuapp.com/https://doa-doa-api-ahmadramadhan.fly.dev/api'
      );
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();
      console.log('Data fetched:', data); // Debug
      setDoaList(data);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  fetchDoa();
}, []);


  // Pagination Logic
  const totalPages = Math.ceil(doaList.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentDoa = doaList.slice(startIndex, startIndex + itemsPerPage);

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="text-xl text-gray-600">Loading...</div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-center mb-8 text-gray-800">Daftar Doa</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
        {currentDoa.map((doa) => (
          <Link to={`/doa/${doa.id}`} key={doa.id}>
            <DoaCard doa={doa} />
          </Link>
        ))}
      </div>

      <div className="mt-10 flex justify-center">
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
        />
      </div>
    </div>
  );
};

export default HomePage;