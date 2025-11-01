import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from '../api/axiosInstance';

export default function Dashboard() {
  const navigate = useNavigate();
  const [page, setPage] = useState(1);
  const [limit] = useState(10);
  const [rows, setRows] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [q, setQ] = useState('');

  function logout() {
    localStorage.removeItem('auth');
    localStorage.removeItem('token');
    navigate('/login');
  }

  useEffect(() => {
    let cancelled = false;
    async function fetchData() {
      setLoading(true);
      setError('');
      try {
        const res = await axios.get('api/employees', { params: { page, limit } });
        // Try multiple response shapes
        const list = res?.data?.data?.rows || res?.data?.data || res?.data?.results || res?.data?.rows || res?.data || [];
        const count = res?.data?.data?.total || res?.data?.total || res?.data?.count || (Array.isArray(list) ? list.length : 0);
        if (!cancelled) {
          setRows(Array.isArray(list) ? list : []);
          setTotal(typeof count === 'number' ? count : 0);
        }
      } catch (e) {
        if (!cancelled) setError(e?.response?.data?.message || 'Failed to load employees');
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    fetchData();
    return () => {
      cancelled = true;
    }
  }, [page, limit]);

  const filtered = useMemo(() => {
    if (!q) return rows;
    const s = q.toLowerCase();
    return rows.filter((r) => JSON.stringify(r).toLowerCase().includes(s));
  }, [rows, q]);

  const totalPages = total && total > 0 ? Math.ceil(total / limit) : (rows.length === limit ? page + 1 : page);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="mx-auto max-w-6xl px-6 py-8">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold">All Employees</h1>
          <button onClick={logout} className="h-10 px-4 rounded-md bg-gray-900 text-white hover:bg-gray-800">Logout</button>
        </div>

        <div className="mt-6 rounded-xl border bg-white p-4 shadow-sm">
          <div className="flex items-center justify-between gap-4">
            <input
              type="text"
              placeholder="Search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              className="w-full md:w-80 h-10 rounded-md border px-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <div className="text-sm text-gray-500">Page {page}{total ? ` of ${Math.max(1, Math.ceil(total/limit))}` : ''}</div>
          </div>

          <div className="mt-4 overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="text-left text-gray-500">
                  <th className="py-3 px-3">Employee Name</th>
                  <th className="py-3 px-3">Employee ID</th>
                  <th className="py-3 px-3">Department</th>
                  <th className="py-3 px-3">Designation</th>
                  <th className="py-3 px-3">Status</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr><td className="py-6 px-3" colSpan={5}>Loading...</td></tr>
                ) : error ? (
                  <tr><td className="py-6 px-3 text-red-600" colSpan={5}>{error}</td></tr>
                ) : filtered.length === 0 ? (
                  <tr><td className="py-6 px-3" colSpan={5}>No data</td></tr>
                ) : (
                  filtered.map((r, idx) => (
                    <tr key={r.id || r.employeeId || idx} className="border-t">
                      <td className="py-3 px-3">{r.name || r.employeeName || r.fullName || '-'}</td>
                      <td className="py-3 px-3">{r.employeeId || r.id || '-'}</td>
                      <td className="py-3 px-3">{r.department || '-'}</td>
                      <td className="py-3 px-3">{r.designation || '-'}</td>
                      <td className="py-3 px-3">{r.status || '—'}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          <div className="mt-4 flex items-center justify-between">
            <div className="text-sm text-gray-500">Showing {((page-1)*limit)+1} to {((page-1)*limit)+filtered.length} {total? `of ${total} records` : ''}</div>
            <div className="flex items-center gap-2">
              <button
                className="h-9 px-3 rounded-md border disabled:opacity-50"
                onClick={() => setPage((p) => Math.max(1, p-1))}
                disabled={page === 1 || loading}
              >Previous</button>
              <button
                className="h-9 px-3 rounded-md border disabled:opacity-50"
                onClick={() => setPage((p) => p + 1)}
                disabled={loading || (totalPages && page >= totalPages)}
              >Next</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
