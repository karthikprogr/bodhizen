import { useEffect, useState } from 'react';
import axios from 'axios';

interface ProgressSummary {
  total_quizzes: number;
  average_score: number;
  weak_topics: string[];
}

export default function DashboardPage() {
  const [data, setData] = useState<ProgressSummary | null>(null);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) return;
    axios
      .get<ProgressSummary>('/api/progress/summary', {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => setData(res.data))
      .catch(() => setData(null));
  }, []);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-4">
          <h3 className="text-sm text-slate-400 mb-1">Quizzes completed</h3>
          <p className="text-2xl font-semibold text-slate-50">{data?.total_quizzes ?? 0}</p>
        </div>
        <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-4">
          <h3 className="text-sm text-slate-400 mb-1">Average score</h3>
          <p className="text-2xl font-semibold text-emerald-400">
            {data ? `${data.average_score.toFixed(1)}%` : '—'}
          </p>
        </div>
        <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-4">
          <h3 className="text-sm text-slate-400 mb-1">Weak topics</h3>
          <p className="text-xs text-slate-300">
            {data && data.weak_topics.length
              ? data.weak_topics.join(', ')
              : 'No weak topics detected yet.'}
          </p>
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-4">
          <h3 className="text-sm font-semibold mb-2 text-slate-100">Next best actions</h3>
          <ul className="text-xs text-slate-300 space-y-1 list-disc list-inside">
            {data && data.weak_topics.length ? (
              <>
                <li>
                  Focus on{' '}
                  <span className="font-medium">
                    {data.weak_topics[0]}
                  </span>{' '}
                  using the Tutor and Quiz agents.
                </li>
                <li>
                  Upload your notes as PDF on the Chat page so the Tutor can answer using your own
                  materials.
                </li>
                <li>
                  Practice 1–2 coding problems related to your weakest topic in the Code Lab.
                </li>
              </>
            ) : (
              <>
                <li>Start a focused session with the Tutor agent on a core topic.</li>
                <li>Generate a baseline quiz to benchmark your current understanding.</li>
                <li>Practice a coding problem in the Code Lab.</li>
              </>
            )}
          </ul>
        </div>
        <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-4">
          <h3 className="text-sm font-semibold mb-2 text-slate-100">Activity</h3>
          <p className="text-xs text-slate-400">Recent activity visualization can be added here.</p>
        </div>
      </div>
    </div>
  );
}
