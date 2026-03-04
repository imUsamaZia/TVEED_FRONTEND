// components/Pagination.tsx
import React from 'react';



const Pagination = ({
  currentPage,
  totalItems,
  itemsPerPage,
  onPageChange,
}) => {
  const totalPages = Math.ceil(totalItems / itemsPerPage);

  if (totalPages <= 1) return null; // No pagination needed

  // Logic to show max 5 page numbers centered around current page
  const getVisiblePages = () => {
    const delta = 2; // Shows current ±2 pages
    let start = Math.max(1, currentPage - delta);
    let end = Math.min(totalPages, currentPage + delta);

    // Adjust to always show 5 pages if possible
    if (end - start + 1 < 5) {
      if (currentPage < totalPages / 2) {
        end = Math.min(totalPages, start + 4);
      } else {
        start = Math.max(1, end - 4);
      }
    }

    const pages = [];
    for (let i = start; i <= end; i++) {
      pages.push(i);
    }
    return pages;
  };

  const visiblePages = getVisiblePages();

  const goToPrevious = () => {
    if (currentPage > 1) onPageChange(currentPage - 1);
  };

  const goToNext = () => {
    if (currentPage < totalPages) onPageChange(currentPage + 1);
  };

  return (
    <div className="flex items-center justify-center gap-2 py-4 w-full">
      {/* Previous */}
      <button
        onClick={goToPrevious}
        disabled={currentPage === 1}
        className={`px-6 py-3 text-sm font-medium text-gray-700 bg-gray-200 rounded-md transition-all duration-200 ease-in-out 
          ${currentPage === 1 ? 'opacity-50 cursor-not-allowed' : 'hover:bg-gray-300 hover:shadow-md'}`}
      >
        Previous
      </button>

      {/* Page Numbers */}
      <div className="flex  gap-1">
        {visiblePages.map((page) => (
          <button
            key={page}
            onClick={() => onPageChange(page)}
            className={`w-16 py-3 text-sm font-medium outline-none rounded-md transition-all duration-300 ease-in-out 
              ${page === currentPage
                ? 'bg-bgBlue text-white shadow-lg'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200 hover:shadow-sm'}`}
          >
            {page}
          </button>
        ))}
      </div>

      {/* Next */}
      <button
        onClick={goToNext}
        disabled={currentPage === totalPages}
        className={`px-6 py-3 text-sm font-medium text-gray-700 bg-gray-200 rounded-md transition-all duration-200 ease-in-out 
          ${currentPage === totalPages ? 'opacity-50 cursor-not-allowed' : 'hover:bg-gray-300 hover:shadow-md'}`}
      >
        Next
      </button>
    </div>
  );
};

export default Pagination;