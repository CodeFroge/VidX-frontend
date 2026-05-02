import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { searchVideos } from "../services/videoService";
import VideoCard from "../components/video/VideoCard";
import Loader from "../components/common/Loader";
import { toast } from "react-toastify";
import "../styles/pages/SearchResults.css";

const SearchResults = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get("q");
  
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pagination, setPagination] = useState({});
  const [currentPage, setCurrentPage] = useState(1);
  const [filter, setFilter] = useState("relevance"); // relevance, date, views

  useEffect(() => {
    const fetchResults = async () => {
      if (!query) return;
      
      try {
        setLoading(true);
        const data = await searchVideos(query, { 
          page: currentPage, 
          limit: 20,
          sort: filter 
        });
        
        setResults(data.videos || data);
        setPagination(data.pagination || {});
      } catch (error) {
        console.error("Search failed:", error);
        toast.error("Failed to load search results");
      } finally {
        setLoading(false);
      }
    };

    fetchResults();
  }, [query, currentPage, filter]);

  const handleFilterChange = (newFilter) => {
    setFilter(newFilter);
    setCurrentPage(1);
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo(0, 0);
  };

  if (!query) {
    return (
      <div className="search-results-container">
        <div className="no-query">
          <h2>Search for videos</h2>
          <p>Enter a search term to find videos</p>
        </div>
      </div>
    );
  }

  if (loading) {
    return <Loader />;
  }

  return (
    <div className="search-results-container">
      <div className="search-header">
        <h2>Search Results for "{query}"</h2>
        {pagination.totalResults && (
          <p>{pagination.totalResults} results found</p>
        )}
      </div>

      <div className="search-filters">
        <button 
          className={`filter-btn ${filter === 'relevance' ? 'active' : ''}`}
          onClick={() => handleFilterChange('relevance')}
        >
          Relevance
        </button>
        <button 
          className={`filter-btn ${filter === 'date' ? 'active' : ''}`}
          onClick={() => handleFilterChange('date')}
        >
          Upload Date
        </button>
        <button 
          className={`filter-btn ${filter === 'views' ? 'active' : ''}`}
          onClick={() => handleFilterChange('views')}
        >
          View Count
        </button>
      </div>

      <div className="search-results">
        {results.length > 0 ? (
          <div className="video-grid">
            {results.map((video) => (
              <VideoCard key={video._id} video={video} />
            ))}
          </div>
        ) : (
          <div className="no-results">
            <h3>No videos found</h3>
            <p>Try adjusting your search terms or filters</p>
          </div>
        )}
      </div>

      {/* Pagination */}
      {pagination.totalPages > 1 && (
        <div className="pagination">
          <button 
            className="pagination-btn"
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
          >
            Previous
          </button>
          
          {Array.from({ length: Math.min(5, pagination.totalPages) }, (_, i) => {
            const page = i + 1;
            return (
              <button
                key={page}
                className={`pagination-btn ${currentPage === page ? 'active' : ''}`}
                onClick={() => handlePageChange(page)}
              >
                {page}
              </button>
            );
          })}
          
          <button 
            className="pagination-btn"
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage === pagination.totalPages}
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default SearchResults; 