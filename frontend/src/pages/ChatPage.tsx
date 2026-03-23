import { FormEvent, useState } from 'react';
import axios from 'axios';

interface Message {
  role: 'user' | 'assistant' | 'system';
  content: string;
}

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [agent, setAgent] = useState<'general' | 'tutor' | 'quiz' | 'code' | 'planner' | 'motivation'>('general');
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadMsg, setUploadMsg] = useState('');

  const sendMessage = async (e: FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    const token = localStorage.getItem('token');
    const newMessages = [...messages, { role: 'user', content: input }];
    setMessages(newMessages);
    setInput('');
    setLoading(true);
    try {
      const res = await axios.post(
        '/api/chat',
        {
          agent,
          messages: newMessages,
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setMessages([...newMessages, { role: 'assistant', content: res.data.reply }]);
    } catch (err) {
      setMessages([
        ...newMessages,
        { role: 'assistant', content: 'Something went wrong talking to the AI.' },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="h-full flex flex-col gap-4">
      <div className="flex flex-col md:flex-row md:items-center gap-3 md:justify-between">
        <div className="flex items-center gap-3">
          <label className="text-xs text-slate-400">Agent</label>
          <select
            value={agent}
            onChange={(e) => setAgent(e.target.value as any)}
            className="bg-slate-950 border border-slate-700 rounded-md text-xs px-2 py-1 text-slate-100"
          >
            <option value="general">General Assistant</option>
            <option value="tutor">Tutor</option>
            <option value="quiz">Quiz Generator</option>
            <option value="code">Code Agent</option>
            <option value="planner">Study Planner</option>
            <option value="motivation">Motivation Coach</option>
          </select>
        </div>
        <div className="flex items-center gap-2 text-xs">
          <label className="text-slate-400">Upload PDF for context</label>
          <input
            type="file"
            accept="application/pdf"
            onChange={async (e) => {
              const file = e.target.files?.[0];
              if (!file) return;
              setUploading(true);
              setUploadMsg('Uploading…');
              try {
                const token = localStorage.getItem('token');
                const formData = new FormData();
                formData.append('file', file);
                const res = await axios.post('/api/rag/upload', formData, {
                  headers: {
                    Authorization: `Bearer ${token}`,
                    'Content-Type': 'multipart/form-data',
                  },
                });
                setUploadMsg(`Ingested ${res.data.chunks_added} chunks from PDF.`);
              } catch {
                setUploadMsg('Failed to upload PDF');
              } finally {
                setUploading(false);
              }
            }}
            className="text-xs file:text-xs file:px-2 file:py-1 file:border-0 file:rounded-md file:bg-slate-800 file:text-slate-100"
          />
          {uploadMsg && (
            <span className="text-slate-500">{uploading ? 'Uploading…' : uploadMsg}</span>
          )}
        </div>
      </div>
      <div className="flex-1 border border-slate-800 rounded-2xl bg-slate-950/70 overflow-hidden flex flex-col">
        <div className="flex-1 overflow-y-auto p-4 space-y-3 text-sm">
          {messages.map((m, idx) => (
            <div
              key={idx}
              className={
                'max-w-3xl px-3 py-2 rounded-xl whitespace-pre-wrap ' +
                (m.role === 'user'
                  ? 'ml-auto bg-primary text-white'
                  : 'mr-auto bg-slate-800 text-slate-50')
              }
            >
              {m.content}
            </div>
          ))}
          {loading && <div className="text-xs text-slate-500">Thinking…</div>}
          {!messages.length && !loading && (
            <div className="text-xs text-slate-500">Start a conversation with any agent.</div>
          )}
        </div>
        <form onSubmit={sendMessage} className="border-t border-slate-800 p-3 flex gap-2">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask a question, request a quiz, or describe a coding problem…"
            className="flex-1 bg-slate-900 rounded-xl px-3 py-2 text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-primary/70"
          />
          <button
            type="submit"
            disabled={loading}
            className="px-4 py-2 rounded-xl bg-primary text-sm font-medium hover:bg-indigo-500 disabled:opacity-50"
          >
            Send
          </button>
        </form>
      </div>
    </div>
  );
}
