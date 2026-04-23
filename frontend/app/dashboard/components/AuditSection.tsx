'use client';

import { useState } from 'react';
import SummaryCards, { type AuditSummary } from './SummaryCards';

interface AuditLog {
  timestamp: string;
  userId: string | null;
  method: string;
  route: string;
  statusCode: number;
  durationMs: number;
}

interface PaginatedResponse {
  data: AuditLog[];
  total: number;
  page: number;
  limit: number;
  hasNext: boolean;
  hasPrev: boolean;
}

const LIMIT = 20;

export default function AuditSection() {
  const [logs, setLogs] = useState<AuditLog[]>([]);
  const [summary, setSummary] = useState<AuditSummary | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const [filters, setFilters] = useState({
    userId: '',
    action: 'ALL',
    from: '',
    to: '',
  });

  // TODO: implement fetchAuditLogs()
  // Call GET http://localhost:4001/audit with the current filter state as query params
  // Update the logs state, pagination state, and handle loading/error
  const fetchAuditLogs = async () => {
    // TODO: implement
  };

  // TODO: implement fetchSummary()
  // Call GET http://localhost:4001/audit/summary
  // Update the summary state
  const fetchSummary = async () => {
    // TODO: implement
  };

  // TODO: wire fetchAuditLogs and fetchSummary to:
  //   1. Run on initial page load
  //   2. Run when "Apply Filters" is clicked
  //   3. Run when pagination Prev/Next is clicked

  const handleApplyFilters = () => {
    setPage(1);
    // TODO: call fetchAuditLogs and fetchSummary here
  };

  const handlePrev = () => {
    if (page > 1) {
      setPage(p => p - 1);
      // TODO: call fetchAuditLogs here after page update
    }
  };

  const handleNext = () => {
    if (page < totalPages) {
      setPage(p => p + 1);
      // TODO: call fetchAuditLogs here after page update
    }
  };

  return (
    <section>
      <h2 className="text-xl font-semibold mb-4">Audit Log</h2>

      <SummaryCards summary={summary} />

      {/* Filter bar */}
      <div className="flex flex-wrap gap-3 mb-4 bg-white p-4 rounded-lg border border-gray-200">
        <input
          type="text"
          placeholder="User ID"
          value={filters.userId}
          onChange={e => setFilters(f => ({ ...f, userId: e.target.value }))}
          className="border border-gray-300 rounded px-3 py-1.5 text-sm w-36"
        />
        <select
          value={filters.action}
          onChange={e => setFilters(f => ({ ...f, action: e.target.value }))}
          className="border border-gray-300 rounded px-3 py-1.5 text-sm"
        >
          <option value="ALL">ALL</option>
          <option value="POST">POST</option>
          <option value="PUT">PUT</option>
          <option value="DELETE">DELETE</option>
        </select>
        <input
          type="datetime-local"
          value={filters.from}
          onChange={e => setFilters(f => ({ ...f, from: e.target.value }))}
          className="border border-gray-300 rounded px-3 py-1.5 text-sm"
        />
        <input
          type="datetime-local"
          value={filters.to}
          onChange={e => setFilters(f => ({ ...f, to: e.target.value }))}
          className="border border-gray-300 rounded px-3 py-1.5 text-sm"
        />
        <button
          onClick={handleApplyFilters}
          className="bg-blue-600 text-white px-4 py-1.5 rounded text-sm hover:bg-blue-700"
        >
          Apply Filters
        </button>
      </div>

      {loading && <p className="text-gray-500 text-sm">Loading...</p>}
      {error && <p className="text-red-500 text-sm">Error: {error}</p>}

      {/* Log table */}
      <div className="overflow-x-auto rounded-lg border border-gray-200 mb-4">
        <table className="min-w-full divide-y divide-gray-200 bg-white text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-4 py-3 text-left font-medium text-gray-600">Timestamp</th>
              <th className="px-4 py-3 text-left font-medium text-gray-600">User ID</th>
              <th className="px-4 py-3 text-left font-medium text-gray-600">Method</th>
              <th className="px-4 py-3 text-left font-medium text-gray-600">Route</th>
              <th className="px-4 py-3 text-left font-medium text-gray-600">Status</th>
              <th className="px-4 py-3 text-left font-medium text-gray-600">Duration (ms)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {logs.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-4 py-6 text-center text-gray-400">
                  No audit logs yet
                </td>
              </tr>
            ) : (
              logs.map((log, i) => (
                <tr key={i} className="hover:bg-gray-50">
                  <td className="px-4 py-3 text-gray-500 text-xs">{log.timestamp}</td>
                  <td className="px-4 py-3">{log.userId ?? <span className="text-gray-400">—</span>}</td>
                  <td className="px-4 py-3">
                    <span className={`inline-block px-2 py-0.5 rounded text-xs font-medium ${
                      log.method === 'POST' ? 'bg-green-100 text-green-800'
                      : log.method === 'PUT' ? 'bg-yellow-100 text-yellow-800'
                      : 'bg-red-100 text-red-800'
                    }`}>
                      {log.method}
                    </span>
                  </td>
                  <td className="px-4 py-3 font-mono text-xs">{log.route}</td>
                  <td className="px-4 py-3">
                    <span className={`font-medium ${log.statusCode >= 400 ? 'text-red-600' : 'text-green-600'}`}>
                      {log.statusCode}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-gray-600">{log.durationMs}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex items-center gap-3 text-sm">
        <button
          onClick={handlePrev}
          disabled={page <= 1}
          className="px-3 py-1.5 rounded border border-gray-300 hover:bg-gray-100 disabled:opacity-40"
        >
          Prev
        </button>
        <span className="text-gray-600">Page {page} of {totalPages}</span>
        <button
          onClick={handleNext}
          disabled={page >= totalPages}
          className="px-3 py-1.5 rounded border border-gray-300 hover:bg-gray-100 disabled:opacity-40"
        >
          Next
        </button>
      </div>
    </section>
  );
}
