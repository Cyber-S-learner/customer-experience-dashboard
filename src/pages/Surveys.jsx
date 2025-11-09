import React, { useEffect, useState } from 'react';
import { fetchSurveys } from '../api/api';
import Loader from '../components/Loader';

const Surveys = () => {
  const [loading, setLoading] = useState(true);
  const [surveys, setSurveys] = useState([]);

  useEffect(() => {
    let mounted = true;
    const load = async () => {
      setLoading(true);
      const s = await fetchSurveys();
      const normalized = s?.data ?? s;
      if (mounted) {
        setSurveys(normalized);
        setLoading(false);
      }
    };
    load();
    return () => (mounted = false);
  }, []);

  if (loading) return <Loader />;

  return (
    <div className="pt-16 p-6 md:ml-64">
      <div className="max-w-7xl mx-auto">
        <div className="bg-white shadow rounded-xl p-4">
          <h2 className="text-lg font-semibold mb-4">Surveys</h2>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-2 text-left text-xs font-medium text-gray-500">Survey Title</th>
                  <th className="px-4 py-2 text-left text-xs font-medium text-gray-500">Active</th>
                  <th className="px-4 py-2 text-left text-xs font-medium text-gray-500">Created Date</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {surveys.map((s) => (
                  <tr key={s.id}>
                    <td className="px-4 py-3 text-sm text-gray-700">{s.title}</td>
                    <td className="px-4 py-3 text-sm">{s.active ? 'Yes' : 'No'}</td>
                    <td className="px-4 py-3 text-sm text-gray-600">{s.created_at}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Surveys;
