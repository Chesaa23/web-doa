// src/components/DoaCard.jsx
const DoaCard = ({ doa }) => {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300 cursor-pointer">
      <div className="p-4">
        <h3 className="font-semibold text-lg text-gray-800 mb-2 line-clamp-2">
          {doa.doa}
        </h3>
        <p className="text-sm text-gray-600 italic line-clamp-3">
          {doa.ayat}
        </p>
        <div className="mt-3">
          <span className="inline-block bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">
            {doa.kategori}
          </span>
        </div>
      </div>
    </div>
  );
};

export default DoaCard;