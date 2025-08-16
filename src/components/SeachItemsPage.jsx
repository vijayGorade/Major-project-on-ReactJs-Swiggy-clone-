import React, { useEffect, useState } from 'react';

function SearchPage() {
  const [data, setData] = useState(null);

  useEffect(() => {
    const url = 'https://real-time-amazon-data.p.rapidapi.com/influencer-profile?influencer_name=tastemade&country=US';
    const options = {
      method: 'GET',
      headers: {
        'x-rapidapi-key': 'defcb0a9cdmsh82532cd9cb2857ap1f6061jsn3d7e9b56e46d',
        'x-rapidapi-host': 'real-time-amazon-data.p.rapidapi.com'
      }
    };

    const fetchData = async () => {
      try {
        const response = await fetch(url, options);
        const result = await response.json();
        setData(result.data); 
      } catch (error) {
        console.error(error);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="p-8 bg-gray-100 min-h-screen">
      <h1 className="text-2xl font-bold mb-4">Amazon Influencer Profile</h1>

      {data ? (
        <div className="max-w-md bg-white shadow-lg rounded-xl p-6">
          <h2 className="text-xl font-semibold">{data.name}</h2>
          <p className="text-gray-600 mt-2">{data.profile_description}</p>
          <p className="mt-3 text-sm text-gray-500"><strong>Country:</strong> {data.country}</p>
          <p className="text-sm text-gray-500"><strong>Posts:</strong> {data.posts_count}</p>
          <p className="text-sm text-gray-500"><strong>Affiliate Status:</strong> {data.affiliate_status}</p>
          <p className="text-sm text-gray-500"><strong>Top Creator:</strong> {data.is_top_creator ? 'Yes' : 'No'}</p>
          <a
            href={data.profile_link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-4 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
          >
            Visit Profile
          </a>
        </div>
      ) : (
        <p>Loading...</p>
      )}
    </div>
  );
}

export default SearchPage;
