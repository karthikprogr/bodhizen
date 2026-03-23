import { FormEvent, useState } from 'react';
import axios from 'axios';

export default function QuizPage() {
  const [topic, setTopic] = useState('');
  const [difficulty, setDifficulty] = useState('medium');
  const [quizText, setQuizText] = useState('');
  const [loading, setLoading] = useState(false);
  const [selfScore, setSelfScore] = useState('');
  const [weakTopics, setWeakTopics] = useState('');
  const [submitMsg, setSubmitMsg] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const token = localStorage.getItem('token');
    setLoading(true);
    try {
      const res = await axios.post(
        '/api/quiz/generate',
        { topic, difficulty },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setQuizText(res.data.quiz_text);
    } catch (err) {
      setQuizText('Failed to generate quiz');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmitResult = async (e: FormEvent) => {
    e.preventDefault();
    const token = localStorage.getItem('token');
    const score = parseFloat(selfScore);
    if (Number.isNaN(score)) {
      setSubmitMsg('Please enter a numeric score.');
      return;
    }
    try {
      await axios.post(
        '/api/quiz/submit-result',
        {
          score,
          weak_topics: weakTopics
            .split(',')
            .map((t) => t.trim())
            .filter(Boolean),
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setSubmitMsg('Result saved. Your dashboard will update shortly.');
      setSelfScore('');
      setWeakTopics('');
    } catch {
      setSubmitMsg('Failed to save result');
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 h-full">
      <div className="space-y-4">
        <form
          onSubmit={handleSubmit}
          className="bg-slate-950/70 border border-slate-800 rounded-2xl p-4 space-y-3"
        >
          <h3 className="text-sm font-semibold text-slate-100">Generate quiz</h3>
          <div>
            <label className="block text-xs text-slate-400 mb-1">Topic</label>
            <input
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="w-full bg-slate-900 border border-slate-700 rounded-md px-3 py-2 text-sm text-slate-100"
            />
          </div>
          <div>
            <label className="block text-xs text-slate-400 mb-1">Difficulty</label>
            <select
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value)}
              className="w-full bg-slate-900 border border-slate-700 rounded-md px-3 py-2 text-sm text-slate-100"
            >
              <option value="easy">Easy</option>
              <option value="medium">Medium</option>
              <option value="hard">Hard</option>
            </select>
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full py-2 rounded-md bg-primary text-sm font-medium hover:bg-indigo-500 disabled:opacity-50"
          >
            {loading ? 'Generating…' : 'Generate quiz'}
          </button>
        </form>

        <form
          onSubmit={handleSubmitResult}
          className="bg-slate-950/70 border border-slate-800 rounded-2xl p-4 space-y-3"
        >
          <h3 className="text-sm font-semibold text-slate-100">Log your score</h3>
          <p className="text-xs text-slate-400">
            After completing a quiz, enter your score (0–100) and any topics you found weak. This powers
            personalized recommendations.
          </p>
          <div>
            <label className="block text-xs text-slate-400 mb-1">Score (%)</label>
            <input
              value={selfScore}
              onChange={(e) => setSelfScore(e.target.value)}
              className="w-full bg-slate-900 border border-slate-700 rounded-md px-3 py-2 text-sm text-slate-100"
            />
          </div>
          <div>
            <label className="block text-xs text-slate-400 mb-1">Weak topics (comma-separated)</label>
            <input
              value={weakTopics}
              onChange={(e) => setWeakTopics(e.target.value)}
              className="w-full bg-slate-900 border border-slate-700 rounded-md px-3 py-2 text-sm text-slate-100"
            />
          </div>
          <button
            type="submit"
            className="w-full py-2 rounded-md bg-secondary text-sm font-medium hover:bg-sky-500"
          >
            Save result
          </button>
          {submitMsg && <p className="text-xs text-slate-400">{submitMsg}</p>}
        </form>
      </div>
      <div className="bg-slate-950/70 border border-slate-800 rounded-2xl p-4 text-sm overflow-y-auto whitespace-pre-wrap">
        {quizText || <span className="text-slate-500 text-xs">Your generated quiz will appear here.</span>}
      </div>
    </div>
  );
}
