import { useEffect, useState } from 'react';
import {
  BookOpen,
  ClipboardCheck,
  Gift,
  LayoutDashboard,
  Plus,
  Trash2,
  Video,
} from 'lucide-react';
import { adminApi } from './api';

type ModuleKey = 'dashboard' | 'curriculum' | 'videos' | 'questions' | 'rewards';

const NAV_ITEMS: { key: ModuleKey; label: string; icon: typeof LayoutDashboard }[] = [
  { key: 'dashboard', label: 'Dashboard & Results', icon: LayoutDashboard },
  { key: 'curriculum', label: 'Subjects & Chapters', icon: BookOpen },
  { key: 'videos', label: 'Video Lessons (5–12)', icon: Video },
  { key: 'questions', label: 'Question Bank', icon: ClipboardCheck },
  { key: 'rewards', label: 'Products & Orders', icon: Gift },
];

const CLASSES = [5, 6, 7, 8, 9, 10, 11, 12];

export default function App() {
  const [active, setActive] = useState<ModuleKey>('dashboard');
  const [classFilter, setClassFilter] = useState<number>(6);
  const [boardFilter, setBoardFilter] = useState<string>('CBSE');
  const [apiError, setApiError] = useState<string | null>(null);

  const [overview, setOverview] = useState({ students: 0, lessons: 0, assessments: 0, products: 0, orders: 0 });
  const [subjects, setSubjects] = useState<any[]>([]);
  const [chapters, setChapters] = useState<any[]>([]);
  const [lessons, setLessons] = useState<any[]>([]);
  const [questions, setQuestions] = useState<any[]>([]);
  const [results, setResults] = useState<any[]>([]);
  const [products, setProducts] = useState<any[]>([]);
  const [orders, setOrders] = useState<any[]>([]);

  // Form states
  const [newSubject, setNewSubject] = useState('');
  const [newChapter, setNewChapter] = useState({ subjectId: '', title: '' });
  const [newLesson, setNewLesson] = useState({ chapterId: '', title: '', playbackUrl: '' });
  const [newQuestion, setNewQuestion] = useState({
    chapterId: '',
    prompt: '',
    optA: '',
    optB: '',
    optC: '',
    optD: '',
    correctKey: 'A',
  });
  const [newProduct, setNewProduct] = useState({ sku: '', name: '', category: 'Stationery', pointPrice: '480', stock: '10' });

  const loadAll = async () => {
    try {
      setApiError(null);
      const [ov, sub, ch, les, q, res, prod, ord] = await Promise.all([
        adminApi.getOverview(),
        adminApi.listSubjects(boardFilter, classFilter),
        adminApi.listChapters(),
        adminApi.listLessons(classFilter),
        adminApi.listQuestions(),
        adminApi.listResults(),
        adminApi.listProducts(),
        adminApi.listOrders(),
      ]);
      setOverview(ov);
      setSubjects(sub);
      setChapters(ch);
      setLessons(les);
      setQuestions(q);
      setResults(res);
      setProducts(prod);
      setOrders(ord);
    } catch (err: any) {
      setApiError(err?.message ?? 'API not reachable (start apps/api on port 4000)');
    }
  };

  useEffect(() => {
    loadAll();
  }, [classFilter, boardFilter]);

  const cardStyle: React.CSSProperties = {
    background: '#FFFFFF',
    borderRadius: 14,
    padding: 18,
    border: '1px solid #E5E7EB',
    marginBottom: 18,
  };

  const inputStyle: React.CSSProperties = {
    padding: '8px 12px',
    borderRadius: 8,
    border: '1px solid #D1D5DB',
    fontSize: 13,
  };

  const btnPrimary: React.CSSProperties = {
    background: '#1E1B7A',
    color: '#FFFFFF',
    border: 'none',
    borderRadius: 8,
    padding: '9px 14px',
    fontSize: 13,
    fontWeight: 600,
    cursor: 'pointer',
    display: 'inline-flex',
    alignItems: 'center',
    gap: 6,
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      <aside style={{ width: 240, background: '#1E1B7A', color: '#FFFFFF', padding: 20, display: 'flex', flexDirection: 'column', gap: 8 }}>
        <div style={{ fontSize: 20, fontWeight: 800, marginBottom: 16 }}>EduSpark Admin</div>
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = active === item.key;
          return (
            <button
              key={item.key}
              onClick={() => setActive(item.key)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                padding: '10px 12px',
                borderRadius: 10,
                border: 'none',
                cursor: 'pointer',
                textAlign: 'left',
                fontSize: 13,
                fontWeight: 600,
                background: isActive ? 'rgba(255,255,255,0.16)' : 'transparent',
                color: '#FFFFFF',
              }}
            >
              <Icon size={17} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </aside>

      <main style={{ flex: 1, padding: 28, maxWidth: 1200 }}>
        <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
          <div>
            <h1 style={{ margin: 0, fontSize: 22, fontWeight: 800 }}>
              {NAV_ITEMS.find((n) => n.key === active)?.label}
            </h1>
            <p style={{ margin: '4px 0 0', fontSize: 13, color: '#6B7280' }}>
              Filter by Board & Class (5–12) • Connected to EduSpark API
            </p>
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            <select style={inputStyle} value={boardFilter} onChange={(e) => setBoardFilter(e.target.value)}>
              <option value="CBSE">CBSE</option>
              <option value="ICSE">ICSE</option>
              <option value="OTHER">Other State Boards</option>
            </select>
            <select style={inputStyle} value={classFilter} onChange={(e) => setClassFilter(Number(e.target.value))}>
              {CLASSES.map((c) => (
                <option key={c} value={c}>Class {c}</option>
              ))}
            </select>
          </div>
        </header>

        {apiError && (
          <div style={{ background: '#FEF2F2', border: '1px solid #FECACA', color: '#991B1B', padding: 12, borderRadius: 10, marginBottom: 16, fontSize: 13 }}>
            API Connection: {apiError}
          </div>
        )}

        {active === 'dashboard' && (
          <>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 14, marginBottom: 20 }}>
              {[
                { label: 'Students', val: overview.students },
                { label: 'Lessons', val: overview.lessons },
                { label: 'Test Attempts', val: overview.assessments },
                { label: 'Reward Products', val: overview.products },
                { label: 'Orders', val: overview.orders },
              ].map((k) => (
                <div key={k.label} style={cardStyle}>
                  <div style={{ fontSize: 12, color: '#6B7280', fontWeight: 600 }}>{k.label}</div>
                  <div style={{ fontSize: 24, fontWeight: 800, marginTop: 4 }}>{k.val}</div>
                </div>
              ))}
            </div>

            <div style={cardStyle}>
              <h2 style={{ margin: '0 0 12px', fontSize: 16 }}>Recent Student Test Results</h2>
              {results.length === 0 ? (
                <p style={{ fontSize: 13, color: '#6B7280' }}>No test attempts recorded yet.</p>
              ) : (
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
                  <thead>
                    <tr style={{ textAlign: 'left', borderBottom: '1px solid #E5E7EB', color: '#6B7280' }}>
                      <th style={{ padding: 8 }}>Student</th>
                      <th style={{ padding: 8 }}>Chapter</th>
                      <th style={{ padding: 8 }}>Score</th>
                      <th style={{ padding: 8 }}>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {results.map((r) => (
                      <tr key={r.id} style={{ borderBottom: '1px solid #F3F4F6' }}>
                        <td style={{ padding: 8 }}>{r.student?.fullName ?? r.student?.phoneNumber}</td>
                        <td style={{ padding: 8 }}>{r.assessment?.chapter?.title}</td>
                        <td style={{ padding: 8 }}>{r.score}/{r.totalQuestions}</td>
                        <td style={{ padding: 8 }}>{r.passed ? 'Passed' : 'Failed'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </>
        )}

        {active === 'curriculum' && (
          <>
            <div style={cardStyle}>
              <h2 style={{ margin: '0 0 12px', fontSize: 16 }}>Add Subject (Class {classFilter} • {boardFilter})</h2>
              <div style={{ display: 'flex', gap: 10 }}>
                <input
                  style={{ ...inputStyle, flex: 1 }}
                  placeholder="Subject name (e.g. Mathematics)"
                  value={newSubject}
                  onChange={(e) => setNewSubject(e.target.value)}
                />
                <button
                  style={btnPrimary}
                  onClick={async () => {
                    if (!newSubject.trim()) return;
                    await adminApi.createSubject({ boardCode: boardFilter, studentClass: classFilter, name: newSubject });
                    setNewSubject('');
                    loadAll();
                  }}
                >
                  <Plus size={16} /> Add Subject
                </button>
              </div>
              <div style={{ marginTop: 14 }}>
                {subjects.map((s) => (
                  <div key={s.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid #F3F4F6', fontSize: 13 }}>
                    <span><strong>{s.name}</strong> (Class {s.studentClass})</span>
                    <button onClick={async () => { await adminApi.deleteSubject(s.id); loadAll(); }} style={{ background: 'none', border: 'none', color: '#DC2626', cursor: 'pointer' }}>
                      <Trash2 size={15} />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div style={cardStyle}>
              <h2 style={{ margin: '0 0 12px', fontSize: 16 }}>Add Chapter</h2>
              <div style={{ display: 'flex', gap: 10 }}>
                <select style={inputStyle} value={newChapter.subjectId} onChange={(e) => setNewChapter({ ...newChapter, subjectId: e.target.value })}>
                  <option value="">Select Subject</option>
                  {subjects.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
                </select>
                <input style={{ ...inputStyle, flex: 1 }} placeholder="Chapter title" value={newChapter.title} onChange={(e) => setNewChapter({ ...newChapter, title: e.target.value })} />
                <button
                  style={btnPrimary}
                  onClick={async () => {
                    if (!newChapter.subjectId || !newChapter.title.trim()) return;
                    await adminApi.createChapter({ ...newChapter, orderIndex: chapters.length + 1 });
                    setNewChapter({ subjectId: '', title: '' });
                    loadAll();
                  }}
                >
                  <Plus size={16} /> Add Chapter
                </button>
              </div>
              <div style={{ marginTop: 14 }}>
                {chapters.map((c) => (
                  <div key={c.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid #F3F4F6', fontSize: 13 }}>
                    <span>{c.subject?.name} → <strong>{c.title}</strong></span>
                    <button onClick={async () => { await adminApi.deleteChapter(c.id); loadAll(); }} style={{ background: 'none', border: 'none', color: '#DC2626', cursor: 'pointer' }}>
                      <Trash2 size={15} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {active === 'videos' && (
          <div style={cardStyle}>
            <h2 style={{ margin: '0 0 12px', fontSize: 16 }}>Add Video Lesson (Class {classFilter})</h2>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 2fr auto', gap: 10 }}>
              <select style={inputStyle} value={newLesson.chapterId} onChange={(e) => setNewLesson({ ...newLesson, chapterId: e.target.value })}>
                <option value="">Select Chapter</option>
                {chapters.map((c) => <option key={c.id} value={c.id}>{c.title}</option>)}
              </select>
              <input style={inputStyle} placeholder="Lesson title" value={newLesson.title} onChange={(e) => setNewLesson({ ...newLesson, title: e.target.value })} />
              <input style={inputStyle} placeholder="HLS/MP4 Video URL" value={newLesson.playbackUrl} onChange={(e) => setNewLesson({ ...newLesson, playbackUrl: e.target.value })} />
              <button
                style={btnPrimary}
                onClick={async () => {
                  if (!newLesson.chapterId || !newLesson.title.trim()) return;
                  await adminApi.createLesson({ ...newLesson, orderIndex: lessons.length + 1, isFree: true });
                  setNewLesson({ chapterId: '', title: '', playbackUrl: '' });
                  loadAll();
                }}
              >
                <Plus size={16} /> Add Video
              </button>
            </div>
            <div style={{ marginTop: 16 }}>
              {lessons.map((l) => (
                <div key={l.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid #F3F4F6', fontSize: 13 }}>
                  <div>
                    <strong>{l.title}</strong> ({l.chapter?.title}) — <span style={{ color: '#6B7280' }}>{l.mediaAsset?.playbackUrl ?? 'No video'}</span>
                  </div>
                  <button onClick={async () => { await adminApi.deleteLesson(l.id); loadAll(); }} style={{ background: 'none', border: 'none', color: '#DC2626', cursor: 'pointer' }}>
                    <Trash2 size={15} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {active === 'questions' && (
          <div style={cardStyle}>
            <h2 style={{ margin: '0 0 12px', fontSize: 16 }}>Add Question & Options</h2>
            <div style={{ display: 'grid', gap: 10 }}>
              <select style={inputStyle} value={newQuestion.chapterId} onChange={(e) => setNewQuestion({ ...newQuestion, chapterId: e.target.value })}>
                <option value="">Select Chapter</option>
                {chapters.map((c) => <option key={c.id} value={c.id}>{c.title}</option>)}
              </select>
              <input style={inputStyle} placeholder="Question prompt" value={newQuestion.prompt} onChange={(e) => setNewQuestion({ ...newQuestion, prompt: e.target.value })} />
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                <input style={inputStyle} placeholder="Option A" value={newQuestion.optA} onChange={(e) => setNewQuestion({ ...newQuestion, optA: e.target.value })} />
                <input style={inputStyle} placeholder="Option B" value={newQuestion.optB} onChange={(e) => setNewQuestion({ ...newQuestion, optB: e.target.value })} />
                <input style={inputStyle} placeholder="Option C" value={newQuestion.optC} onChange={(e) => setNewQuestion({ ...newQuestion, optC: e.target.value })} />
                <input style={inputStyle} placeholder="Option D" value={newQuestion.optD} onChange={(e) => setNewQuestion({ ...newQuestion, optD: e.target.value })} />
              </div>
              <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                <span style={{ fontSize: 13, fontWeight: 600 }}>Correct Option:</span>
                <select style={inputStyle} value={newQuestion.correctKey} onChange={(e) => setNewQuestion({ ...newQuestion, correctKey: e.target.value })}>
                  <option value="A">A</option>
                  <option value="B">B</option>
                  <option value="C">C</option>
                  <option value="D">D</option>
                </select>
                <button
                  style={btnPrimary}
                  onClick={async () => {
                    if (!newQuestion.chapterId || !newQuestion.prompt.trim()) return;
                    await adminApi.createQuestion({
                      chapterId: newQuestion.chapterId,
                      prompt: newQuestion.prompt,
                      correctKey: newQuestion.correctKey,
                      options: [
                        { key: 'A', label: newQuestion.optA },
                        { key: 'B', label: newQuestion.optB },
                        { key: 'C', label: newQuestion.optC },
                        { key: 'D', label: newQuestion.optD },
                      ],
                    });
                    setNewQuestion({ chapterId: '', prompt: '', optA: '', optB: '', optC: '', optD: '', correctKey: 'A' });
                    loadAll();
                  }}
                >
                  <Plus size={16} /> Add Question
                </button>
              </div>
            </div>
            <div style={{ marginTop: 16 }}>
              {questions.map((q) => (
                <div key={q.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid #F3F4F6', fontSize: 13 }}>
                  <span><strong>{q.prompt}</strong> (Ans: {q.correctKey})</span>
                  <button onClick={async () => { await adminApi.deleteQuestion(q.id); loadAll(); }} style={{ background: 'none', border: 'none', color: '#DC2626', cursor: 'pointer' }}>
                    <Trash2 size={15} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {active === 'rewards' && (
          <>
            <div style={cardStyle}>
              <h2 style={{ margin: '0 0 12px', fontSize: 16 }}>Add Reward Product</h2>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr 1fr 1fr 1fr auto', gap: 10 }}>
                <input style={inputStyle} placeholder="SKU" value={newProduct.sku} onChange={(e) => setNewProduct({ ...newProduct, sku: e.target.value })} />
                <input style={inputStyle} placeholder="Product Name" value={newProduct.name} onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })} />
                <input style={inputStyle} placeholder="Category" value={newProduct.category} onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })} />
                <input style={inputStyle} placeholder="Points" type="number" value={newProduct.pointPrice} onChange={(e) => setNewProduct({ ...newProduct, pointPrice: e.target.value })} />
                <input style={inputStyle} placeholder="Stock" type="number" value={newProduct.stock} onChange={(e) => setNewProduct({ ...newProduct, stock: e.target.value })} />
                <button
                  style={btnPrimary}
                  onClick={async () => {
                    if (!newProduct.sku || !newProduct.name) return;
                    await adminApi.createProduct(newProduct);
                    setNewProduct({ sku: '', name: '', category: 'Stationery', pointPrice: '480', stock: '10' });
                    loadAll();
                  }}
                >
                  <Plus size={16} /> Add
                </button>
              </div>
              <div style={{ marginTop: 14 }}>
                {products.map((p) => (
                  <div key={p.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid #F3F4F6', fontSize: 13 }}>
                    <span><strong>{p.name}</strong> ({p.sku}) — {p.pointPrice} pts • Stock: {p.stock}</span>
                    <button onClick={async () => { await adminApi.deleteProduct(p.id); loadAll(); }} style={{ background: 'none', border: 'none', color: '#DC2626', cursor: 'pointer' }}>
                      <Trash2 size={15} />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div style={cardStyle}>
              <h2 style={{ margin: '0 0 12px', fontSize: 16 }}>Orders & Shipping Status</h2>
              {orders.map((o) => (
                <div key={o.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 0', borderBottom: '1px solid #F3F4F6', fontSize: 13 }}>
                  <span><strong>{o.product?.name}</strong> — {o.student?.fullName ?? o.student?.phoneNumber}</span>
                  <select
                    style={inputStyle}
                    value={o.status}
                    onChange={async (e) => {
                      await adminApi.updateOrderStatus(o.id, e.target.value);
                      loadAll();
                    }}
                  >
                    <option value="PLACED">PLACED</option>
                    <option value="CONFIRMED">CONFIRMED</option>
                    <option value="PACKED">PACKED</option>
                    <option value="SHIPPED">SHIPPED</option>
                    <option value="DELIVERED">DELIVERED</option>
                    <option value="CANCELLED">CANCELLED</option>
                  </select>
                </div>
              ))}
            </div>
          </>
        )}
      </main>
    </div>
  );
}
