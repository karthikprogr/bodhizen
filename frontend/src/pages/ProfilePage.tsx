import { useEffect, useState } from 'react';
import axios from 'axios';

interface Profile {
  email: string;
  full_name?: string;
  total_quizzes_taken: number;
  average_score: number;
  weak_topics: string[];
}

export default function ProfilePage() {
  const [profile, setProfile] = useState<Profile | null>(null);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) return;
    axios
      .get<Profile>('/api/profile/me', { headers: { Authorization: `Bearer ${token}` } })
      .then((res) => setProfile(res.data))
      .catch(() => setProfile(null));
  }, []);

  if (!profile) {
    return <div className="text-sm text-slate-400">Profile data not available yet.</div>;
  }

  return (
    <div className="max-w-xl bg-slate-950/70 border border-slate-800 rounded-2xl p-6 space-y-4">
      <div>
        <h3 className="text-sm font-semibold text-slate-100 mb-1">Account</h3>
        <p className="text-sm text-slate-200">{profile.full_name || 'Learner'}</p>
        <p className="text-xs text-slate-400">{profile.email}</p>
      </div>
      <div className="grid grid-cols-3 gap-4 text-center">
        <div>
          <p className="text-xs text-slate-400">Quizzes</p>
          <p className="text-xl font-semibold text-slate-50">{profile.total_quizzes_taken}</p>
        </div>
        <div>
          <p className="text-xs text-slate-400">Avg score</p>
          <p className="text-xl font-semibold text-emerald-400">
            {profile.average_score.toFixed(1)}%
          </p>
        </div>
        <div>
          <p className="text-xs text-slate-400">Weak topics</p>
          <p className="text-xs text-slate-200">
            {profile.weak_topics.length ? profile.weak_topics.join(', ') : 'None yet'}
          </p>
        </div>
      </div>
      <div>
        <h3 className="text-sm font-semibold text-slate-100 mb-1">Recommendations</h3>
        <p className="text-xs text-slate-300">
          Use the Study Planner agent to get a personalized plan based on your weak topics and goals.
        </p>
      </div>
    </div>
  );
}
