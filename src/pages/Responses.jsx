import React, { useEffect, useMemo, useState } from 'react';
import { fetchResponses, fetchSurveys } from '../api/api';
import Loader from '../components/Loader';
import ResponseTable from '../components/ResponseTable';

const Responses = () => {
  const [loading, setLoading] = useState(true);
  const [responses, setResponses] = useState([]);
  const [surveys, setSurveys] = useState([]);
  const [filters, setFilters] = useState({ survey_id: '', from: '', to: '' });
  const [page, setPage] = useState(1);
  const pageSize = 10;

  useEffect(() => {
    let mounted = true;
    const load = async () => {
      setLoading(true);
      const [rRes, sRes] = await Promise.all([fetchResponses(), fetchSurveys()]);
      if (mounted) {
        const r = rRes?.data ?? rRes;
        const s = sRes?.data ?? sRes;
        setResponses(r);
        setSurveys(s);
        setLoading(false);
      }
    };
    load();
    return () => (mounted = false);
  }, []);

  const filtered = useMemo(() => {
    let out = responses.slice();
    if (filters.survey_id) out = out.filter((r) => String(r.survey_id) === String(filters.survey_id));
    if (filters.from) out = out.filter((r) => r.date >= filters.from);
    if (filters.to) out = out.filter((r) => r.date <= filters.to);
    return out;
  }, [responses, filters]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const pageData = filtered.slice((page - 1) * pageSize, page * pageSize);

  useEffect(() => setPage(1), [filters]);

  if (loading) return <Loader />;

  return (
    <div className="pt-16 p-6 md:ml-64">
      <div className="max-w-7xl mx-auto">
        <div className="bg-white shadow rounded-xl p-4 mb-4">
          <h2 className="text-lg font-semibold mb-4">Responses</h2>
          <div className="flex flex-col md:flex-row md:items-end md:space-x-4 space-y-3 md:space-y-0">
            <div>
              <label className="block text-xs text-gray-500">Survey</label>
              <select
                value={filters.survey_id}
                onChange={(e) => setFilters((f) => ({ ...f, survey_id: e.target.value }))}
                className="mt-1 p-2 border rounded-md"
              >
                <option value="">All Surveys</option>
                {surveys.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.title}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs text-gray-500">From</label>
              <input type="date" value={filters.from} onChange={(e) => setFilters((f) => ({ ...f, from: e.target.value }))} className="mt-1 p-2 border rounded-md" />
            </div>

            <div>
              <label className="block text-xs text-gray-500">To</label>
              <input type="date" value={filters.to} onChange={(e) => setFilters((f) => ({ ...f, to: e.target.value }))} className="mt-1 p-2 border rounded-md" />
            </div>

            <div>
              <button onClick={() => setFilters({ survey_id: '', from: '', to: '' })} className="mt-2 md:mt-0 px-3 py-2 bg-gray-100 rounded-md">
                Clear
              </button>
            </div>
          </div>
        </div>

        <div className="bg-white shadow rounded-xl p-4">
          <ResponseTable data={pageData} />

          <div className="flex items-center justify-between mt-4">
            <div className="text-sm text-gray-600">Showing {pageData.length} of {filtered.length} responses</div>
            <div className="flex items-center space-x-2">
              <button onClick={() => setPage((p) => Math.max(1, p - 1))} className="px-3 py-1 bg-gray-100 rounded-md">Prev</button>
              <span className="text-sm">{page} / {totalPages}</span>
              <button onClick={() => setPage((p) => Math.min(totalPages, p + 1))} className="px-3 py-1 bg-gray-100 rounded-md">Next</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Responses;
