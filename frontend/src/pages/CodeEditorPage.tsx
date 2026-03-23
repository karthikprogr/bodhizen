import { FormEvent, useState } from 'react';
import axios from 'axios';

export default function CodeEditorPage() {
  const [problem, setProblem] = useState('');
  const [language, setLanguage] = useState('python');
  const [answer, setAnswer] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const token = localStorage.getItem('token');
    setLoading(true);
    try {
      const res = await axios.post(
        '/api/code/solve',
        { problem, language },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setAnswer(res.data.answer);
    } catch (err) {
      setAnswer('Failed to get solution');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 h-full">
      <form
        onSubmit={handleSubmit}
        className="space-y-3 bg-slate-950/70 border border-slate-800 rounded-2xl p-4"
      >
        <h3 className="text-sm font-semibold text-slate-100">Describe your coding problem</h3>
        <textarea
          value={problem}
          onChange={(e) => setProblem(e.target.value)}
          rows={10}
          className="w-full bg-slate-900 border border-slate-700 rounded-md px-3 py-2 text-sm text-slate-100"
        />
        <div>
          <label className="block text-xs text-slate-400 mb-1">Language</label>
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            className="w-full bg-slate-900 border border-slate-700 rounded-md px-3 py-2 text-sm text-slate-100"
          >
            <option value="python">Python</option>
            <option value="javascript">JavaScript</option>
            <option value="typescript">TypeScript</option>
            <option value="java">Java</option>
          </select>
        </div>
        <button
          type="submit"
          disabled={loading}
          className="w-full py-2 rounded-md bg-primary text-sm font-medium hover:bg-indigo-500 disabled:opacity-50"
        >
          {loading ? 'Generating solution…' : 'Generate solution'}
        </button>
      </form>
      <div className="bg-slate-950/70 border border-slate-800 rounded-2xl p-4 text-sm overflow-y-auto whitespace-pre-wrap">
        {answer || <span className="text-slate-500 text-xs">Solution and explanation will appear here.</span>}
      </div>
    </div>
  );
}
