import { useEffect, useState, type CSSProperties, type FormEvent, type ReactNode } from 'react';
import { Play, RefreshCw, Search, Upload, X } from 'lucide-react';
import type {
  AuditLogEntry,
  BoardCode,
  ContentStatus,
  CurriculumItem,
  KpiItem,
  LanguageCode,
  MediaState,
  OrderStatus,
  QuestionItem,
  RewardOrder,
  RewardProduct,
  RoleDefinition,
  StudentRecord,
  VideoJob,
} from './data';

const cardStyle: CSSProperties = {
  background: '#FFFFFF',
  borderRadius: 14,
  padding: 20,
  border: '1px solid #E5E7EB',
};

const thStyle: CSSProperties = {
  padding: '10px 8px',
  fontSize: 12,
  fontWeight: 700,
  color: '#6B7280',
  whiteSpace: 'nowrap',
};

const tdStyle: CSSProperties = {
  padding: '12px 8px',
  verticalAlign: 'middle',
};

const selectStyle: CSSProperties = {
  padding: '7px 10px',
  borderRadius: 8,
  border: '1px solid #D1D5DB',
  background: '#FFFFFF',
  fontSize: 13,
  color: '#111827',
};

const inputStyle: CSSProperties = {
  padding: '7px 10px 7px 32px',
  borderRadius: 8,
  border: '1px solid #D1D5DB',
  background: '#FFFFFF',
  fontSize: 13,
  color: '#111827',
  minWidth: 220,
};

function Badge({
  label,
  tone,
}: {
  label: string;
  tone: 'green' | 'amber' | 'red' | 'blue' | 'purple' | 'gray';
}) {
  const palette = {
    green: { bg: '#DCFCE7', fg: '#15803D' },
    amber: { bg: '#FEF3C7', fg: '#92400E' },
    red: { bg: '#FEE2E2', fg: '#DC2626' },
    blue: { bg: '#DBEAFE', fg: '#1D4ED8' },
    purple: { bg: '#EFEAFF', fg: '#1E1B7A' },
    gray: { bg: '#F3F4F6', fg: '#374151' },
  }[tone];

  return (
    <span
      style={{
        display: 'inline-block',
        padding: '3px 9px',
        borderRadius: 999,
        fontSize: 11,
        fontWeight: 700,
        background: palette.bg,
        color: palette.fg,
        whiteSpace: 'nowrap',
      }}
    >
      {label}
    </span>
  );
}

function contentStatusTone(status: ContentStatus) {
  switch (status) {
    case 'PUBLISHED':
      return 'green';
    case 'SCHEDULED':
      return 'blue';
    case 'DRAFT':
      return 'amber';
    case 'ARCHIVED':
      return 'gray';
  }
}

function mediaTone(state: MediaState) {
  switch (state) {
    case 'READY':
      return 'green';
    case 'FAILED':
      return 'red';
    case 'PROCESSING':
      return 'amber';
    case 'UPLOADING':
      return 'blue';
  }
}

function orderTone(status: OrderStatus) {
  switch (status) {
    case 'DELIVERED':
      return 'green';
    case 'SHIPPED':
      return 'blue';
    case 'PACKED':
      return 'purple';
    case 'CONFIRMED':
      return 'amber';
    case 'PLACED':
      return 'gray';
    case 'CANCELLED':
      return 'red';
  }
}

export function KpiGrid({ items }: { items: KpiItem[] }) {
  return (
    <section
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: 16,
        marginBottom: 24,
      }}
    >
      {items.map((kpi) => {
        const deltaColor =
          kpi.tone === 'danger'
            ? '#DC2626'
            : kpi.tone === 'warning'
              ? '#B45309'
              : kpi.tone === 'neutral'
                ? '#6B7280'
                : '#15803D';
        return (
          <div
            key={kpi.label}
            style={{
              background: '#FFFFFF',
              borderRadius: 14,
              padding: 16,
              border: '1px solid #E5E7EB',
            }}
          >
            <div style={{ fontSize: 12, color: '#6B7280', fontWeight: 600 }}>{kpi.label}</div>
            <div style={{ fontSize: 24, fontWeight: 800, marginTop: 6 }}>{kpi.value}</div>
            <div style={{ fontSize: 11, color: deltaColor, marginTop: 4 }}>{kpi.delta}</div>
          </div>
        );
      })}
    </section>
  );
}

function SearchBox({
  value,
  onChange,
  placeholder,
}: {
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
}) {
  return (
    <div style={{ position: 'relative', display: 'inline-flex', alignItems: 'center' }}>
      <Search size={14} color="#6B7280" style={{ position: 'absolute', left: 10 }} />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        style={inputStyle}
      />
    </div>
  );
}

function TableCard({
  title,
  toolbar,
  children,
}: {
  title: string;
  toolbar?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section style={cardStyle}>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: 12,
          flexWrap: 'wrap',
          marginBottom: 14,
        }}
      >
        <h2 style={{ margin: 0, fontSize: 16, fontWeight: 700 }}>{title}</h2>
        {toolbar && <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>{toolbar}</div>}
      </div>
      <div style={{ overflowX: 'auto' }}>{children}</div>
    </section>
  );
}

function EmptyRow({ colSpan, message }: { colSpan: number; message: string }) {
  return (
    <tr>
      <td colSpan={colSpan} style={{ padding: '24px 8px', textAlign: 'center', color: '#6B7280', fontSize: 13 }}>
        {message}
      </td>
    </tr>
  );
}

export function DashboardView({
  kpis,
  videos,
  orders,
  students,
  onNavigate,
}: {
  kpis: KpiItem[];
  videos: VideoJob[];
  orders: RewardOrder[];
  students: StudentRecord[];
  onNavigate: (key: 'videos' | 'rewards' | 'students') => void;
}) {
  const linkBtn: CSSProperties = {
    background: 'transparent',
    border: 'none',
    color: '#1E1B7A',
    fontSize: 12,
    fontWeight: 700,
    cursor: 'pointer',
  };

  return (
    <>
      <KpiGrid items={kpis} />
      <TableCard
        title="Recent Video Upload & Transcoding Queue"
        toolbar={
          <button style={linkBtn} onClick={() => onNavigate('videos')}>
            View all videos →
          </button>
        }
      >
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
          <thead>
            <tr style={{ textAlign: 'left', borderBottom: '1px solid #E5E7EB' }}>
              <th style={thStyle}>Asset ID</th>
              <th style={thStyle}>Lesson</th>
              <th style={thStyle}>Duration</th>
              <th style={thStyle}>State</th>
            </tr>
          </thead>
          <tbody>
            {videos.slice(0, 4).map((job) => (
              <tr key={job.id} style={{ borderBottom: '1px solid #F3F4F6' }}>
                <td style={{ ...tdStyle, fontWeight: 700 }}>{job.id}</td>
                <td style={tdStyle}>{job.title}</td>
                <td style={{ ...tdStyle, color: '#6B7280' }}>{job.duration}</td>
                <td style={tdStyle}>
                  <Badge label={job.state} tone={mediaTone(job.state)} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </TableCard>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
          gap: 16,
          marginTop: 20,
        }}
      >
        <TableCard
          title="Latest Reward Orders"
          toolbar={
            <button style={linkBtn} onClick={() => onNavigate('rewards')}>
              Manage orders →
            </button>
          }
        >
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
            <thead>
              <tr style={{ textAlign: 'left', borderBottom: '1px solid #E5E7EB' }}>
                <th style={thStyle}>Order</th>
                <th style={thStyle}>Student</th>
                <th style={thStyle}>Status</th>
              </tr>
            </thead>
            <tbody>
              {orders.slice(0, 4).map((o) => (
                <tr key={o.id} style={{ borderBottom: '1px solid #F3F4F6' }}>
                  <td style={{ ...tdStyle, fontWeight: 700 }}>{o.id}</td>
                  <td style={tdStyle}>
                    <div>{o.studentName}</div>
                    <div style={{ fontSize: 11, color: '#6B7280' }}>{o.productName}</div>
                  </td>
                  <td style={tdStyle}>
                    <Badge label={o.status} tone={orderTone(o.status)} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </TableCard>

        <TableCard
          title="Top Active Students"
          toolbar={
            <button style={linkBtn} onClick={() => onNavigate('students')}>
              All students →
            </button>
          }
        >
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
            <thead>
              <tr style={{ textAlign: 'left', borderBottom: '1px solid #E5E7EB' }}>
                <th style={thStyle}>Student</th>
                <th style={thStyle}>Class</th>
                <th style={thStyle}>Points</th>
              </tr>
            </thead>
            <tbody>
              {[...students]
                .sort((a, b) => b.pointsBalance - a.pointsBalance)
                .slice(0, 4)
                .map((s) => (
                  <tr key={s.id} style={{ borderBottom: '1px solid #F3F4F6' }}>
                    <td style={tdStyle}>
                      <div style={{ fontWeight: 600 }}>{s.fullName}</div>
                      <div style={{ fontSize: 11, color: '#6B7280' }}>{s.board}</div>
                    </td>
                    <td style={tdStyle}>Class {s.studentClass}</td>
                    <td style={{ ...tdStyle, fontWeight: 700, color: '#1E1B7A' }}>
                      {s.pointsBalance.toLocaleString()} pts
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </TableCard>
      </div>
    </>
  );
}

export interface UploadVideoPayload {
  chapterId: string;
  board: BoardCode;
  studentClass: number;
  subject: string;
  chapterTitle: string;
  language: LanguageCode;
  lessonTitle: string;
  provider: string;
  duration: string;
  isFree: boolean;
  fileName?: string;
  playbackUrl?: string;
}

function formatDuration(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds <= 0) return '00:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function UploadVideoModal({
  chapters,
  initialChapter,
  onClose,
  onSubmit,
}: {
  chapters: CurriculumItem[];
  initialChapter: CurriculumItem | null;
  onClose: () => void;
  onSubmit: (payload: UploadVideoPayload) => void;
}) {
  const defaultChapter = initialChapter ?? chapters[0];
  const [selectedChapterId, setSelectedChapterId] = useState(defaultChapter?.id ?? '');
  const [lessonTitle, setLessonTitle] = useState('');
  const [provider, setProvider] = useState('mux-hls');
  const [duration, setDuration] = useState('12:30');
  const [isFree, setIsFree] = useState(false);
  const [sourceType, setSourceType] = useState<'file' | 'url'>('file');
  const [fileName, setFileName] = useState('');
  const [previewUrl, setPreviewUrl] = useState('');
  const [hlsUrl, setHlsUrl] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (initialChapter) {
      setSelectedChapterId(initialChapter.id);
    }
  }, [initialChapter]);

  const selectedChapter = chapters.find((c) => c.id === selectedChapterId) ?? defaultChapter;

  const handleFileChange = (file: File | undefined) => {
    if (!file) return;
    setFileName(file.name);
    setError('');
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    const objectUrl = URL.createObjectURL(file);
    setPreviewUrl(objectUrl);

    const videoEl = document.createElement('video');
    videoEl.preload = 'metadata';
    videoEl.src = objectUrl;
    videoEl.onloadedmetadata = () => {
      if (videoEl.duration && Number.isFinite(videoEl.duration)) {
        setDuration(formatDuration(videoEl.duration));
      }
    };
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!selectedChapter) {
      setError('Please select a chapter first.');
      return;
    }
    if (!lessonTitle.trim()) {
      setError('Lesson title is required.');
      return;
    }
    if (sourceType === 'file' && !fileName) {
      setError('Please choose a video file (.mp4, .mov, .webm) or switch to HLS URL.');
      return;
    }
    if (sourceType === 'url' && !hlsUrl.trim()) {
      setError('Please enter a valid video or .m3u8 URL.');
      return;
    }

    onSubmit({
      chapterId: selectedChapter.id,
      board: selectedChapter.board,
      studentClass: selectedChapter.studentClass,
      subject: selectedChapter.subject,
      chapterTitle: selectedChapter.chapterTitle,
      language: selectedChapter.language,
      lessonTitle: lessonTitle.trim(),
      provider,
      duration: duration.trim() || '12:00',
      isFree,
      fileName: sourceType === 'file' ? fileName : undefined,
      playbackUrl: sourceType === 'file' ? previewUrl : hlsUrl.trim(),
    });
    onClose();
  };

  const fieldLabel: CSSProperties = {
    display: 'block',
    fontSize: 12,
    fontWeight: 700,
    color: '#374151',
    marginBottom: 6,
  };

  const fieldControl: CSSProperties = {
    width: '100%',
    boxSizing: 'border-box',
    padding: '9px 12px',
    borderRadius: 8,
    border: '1px solid #D1D5DB',
    fontSize: 13,
    color: '#111827',
    background: '#FFFFFF',
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(17, 24, 39, 0.55)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 16,
        zIndex: 50,
      }}
      onClick={onClose}
    >
      <div
        style={{
          width: '100%',
          maxWidth: 560,
          background: '#FFFFFF',
          borderRadius: 16,
          padding: 24,
          boxShadow: '0 20px 45px rgba(0,0,0,0.2)',
          maxHeight: '92vh',
          overflowY: 'auto',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
          <div>
            <h2 style={{ margin: 0, fontSize: 18, fontWeight: 800 }}>Upload Chapter Video</h2>
            <p style={{ margin: '2px 0 0', fontSize: 12, color: '#6B7280' }}>
              Assigns a new video lesson directly to the selected chapter for the Student App
            </p>
          </div>
          <button
            onClick={onClose}
            aria-label="Close modal"
            style={{
              background: '#F3F4F6',
              border: 'none',
              borderRadius: 8,
              width: 32,
              height: 32,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
            }}
          >
            <X size={16} />
          </button>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'grid', gap: 14 }}>
          <div>
            <label style={fieldLabel}>Target Chapter (Board • Class • Subject • Chapter)</label>
            <select
              value={selectedChapterId}
              onChange={(e) => setSelectedChapterId(e.target.value)}
              style={fieldControl}
            >
              {chapters.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.board} • Class {c.studentClass} • {c.subject} ({c.language.toUpperCase()}) — {c.chapterTitle}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label style={fieldLabel}>Lesson Title</label>
            <input
              type="text"
              value={lessonTitle}
              onChange={(e) => {
                setLessonTitle(e.target.value);
                setError('');
              }}
              placeholder="e.g. Associative Property with Examples"
              style={fieldControl}
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <div>
              <label style={fieldLabel}>Video Provider</label>
              <select value={provider} onChange={(e) => setProvider(e.target.value)} style={fieldControl}>
                <option value="mux-hls">mux-hls (Adaptive HLS)</option>
                <option value="cloudflare-stream">cloudflare-stream</option>
                <option value="test-hls">test-hls (Dev / Test)</option>
              </select>
            </div>
            <div>
              <label style={fieldLabel}>Duration (MM:SS)</label>
              <input
                type="text"
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                placeholder="14:20"
                style={fieldControl}
              />
            </div>
          </div>

          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
              <span style={{ fontSize: 12, fontWeight: 700, color: '#374151' }}>Video Source</span>
              <div style={{ display: 'flex', gap: 6 }}>
                <button
                  type="button"
                  onClick={() => setSourceType('file')}
                  style={{
                    padding: '4px 10px',
                    borderRadius: 6,
                    fontSize: 11,
                    fontWeight: 700,
                    cursor: 'pointer',
                    border: sourceType === 'file' ? '1px solid #1E1B7A' : '1px solid #D1D5DB',
                    background: sourceType === 'file' ? '#EFEAFF' : '#FFFFFF',
                    color: sourceType === 'file' ? '#1E1B7A' : '#374151',
                  }}
                >
                  Upload File
                </button>
                <button
                  type="button"
                  onClick={() => setSourceType('url')}
                  style={{
                    padding: '4px 10px',
                    borderRadius: 6,
                    fontSize: 11,
                    fontWeight: 700,
                    cursor: 'pointer',
                    border: sourceType === 'url' ? '1px solid #1E1B7A' : '1px solid #D1D5DB',
                    background: sourceType === 'url' ? '#EFEAFF' : '#FFFFFF',
                    color: sourceType === 'url' ? '#1E1B7A' : '#374151',
                  }}
                >
                  HLS / Video URL
                </button>
              </div>
            </div>

            {sourceType === 'file' ? (
              <label
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 6,
                  padding: '20px 14px',
                  border: '1.5px dashed #A5B4FC',
                  borderRadius: 10,
                  background: '#F8F7FC',
                  cursor: 'pointer',
                  textAlign: 'center',
                }}
              >
                <Upload size={22} color="#1E1B7A" />
                <span style={{ fontSize: 13, fontWeight: 700, color: '#1E1B7A' }}>
                  {fileName || 'Click to choose video file (.mp4, .mov, .webm)'}
                </span>
                <span style={{ fontSize: 11, color: '#6B7280' }}>
                  {fileName ? 'File selected — ready to queue' : 'Duration is auto-detected from video metadata'}
                </span>
                <input
                  type="file"
                  accept="video/mp4,video/webm,video/quicktime,video/*"
                  style={{ display: 'none' }}
                  onChange={(e) => handleFileChange(e.target.files?.[0])}
                />
              </label>
            ) : (
              <input
                type="url"
                value={hlsUrl}
                onChange={(e) => {
                  setHlsUrl(e.target.value);
                  setError('');
                }}
                placeholder="https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8"
                style={fieldControl}
              />
            )}
          </div>

          <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: '#374151', cursor: 'pointer' }}>
            <input type="checkbox" checked={isFree} onChange={(e) => setIsFree(e.target.checked)} />
            Mark as <strong>Free Preview</strong> lesson (visible without paid plan)
          </label>

          {error && (
            <div style={{ padding: '8px 12px', borderRadius: 8, background: '#FEE2E2', color: '#DC2626', fontSize: 12, fontWeight: 600 }}>
              {error}
            </div>
          )}

          <div style={{ fontSize: 11, color: '#6B7280', background: '#F9FAFB', padding: '8px 12px', borderRadius: 8, border: '1px solid #E5E7EB' }}>
            <strong>Note:</strong> Once uploaded, the backend saves it in <code>MediaAsset</code> and links it to the selected <code>Chapter → Lesson</code>. Because PostgreSQL isn’t connected yet, this preview runs in local UI state and transitions <code>UPLOADING → PROCESSING → READY</code>.
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginTop: 4 }}>
            <button
              type="button"
              onClick={onClose}
              style={{
                padding: '9px 16px',
                borderRadius: 8,
                border: '1px solid #D1D5DB',
                background: '#FFFFFF',
                fontSize: 13,
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              Cancel
            </button>
            <button
              type="submit"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                padding: '9px 18px',
                borderRadius: 8,
                border: 'none',
                background: '#1E1B7A',
                color: '#FFFFFF',
                fontSize: 13,
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              <Upload size={14} />
              Upload to Chapter
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export function CurriculumView({
  items,
  onUploadForChapter,
}: {
  items: CurriculumItem[];
  onUploadForChapter: (item: CurriculumItem) => void;
}) {
  const [search, setSearch] = useState('');
  const [boardFilter, setBoardFilter] = useState<'ALL' | BoardCode>('ALL');
  const [langFilter, setLangFilter] = useState<'ALL' | LanguageCode>('ALL');
  const [statusFilter, setStatusFilter] = useState<'ALL' | ContentStatus>('ALL');

  const filtered = items.filter((item) => {
    const q = search.trim().toLowerCase();
    const matchesSearch =
      !q ||
      item.subject.toLowerCase().includes(q) ||
      item.chapterTitle.toLowerCase().includes(q) ||
      item.id.toLowerCase().includes(q);
    return (
      matchesSearch &&
      (boardFilter === 'ALL' || item.board === boardFilter) &&
      (langFilter === 'ALL' || item.language === langFilter) &&
      (statusFilter === 'ALL' || item.status === statusFilter)
    );
  });

  const publishedCount = items.filter((i) => i.status === 'PUBLISHED').length;
  const totalLessons = items.reduce((sum, i) => sum + i.lessonsCount, 0);
  const freeLessons = items.reduce((sum, i) => sum + i.freeLessons, 0);
  const draftsCount = items.filter((i) => i.status === 'DRAFT' || i.status === 'SCHEDULED').length;

  return (
    <>
      <KpiGrid
        items={[
          { label: 'Total Chapters', value: String(items.length), delta: `${publishedCount} published`, tone: 'positive' },
          { label: 'Total Lessons', value: String(totalLessons), delta: `${freeLessons} free preview`, tone: 'positive' },
          { label: 'Boards Covered', value: '3', delta: 'CBSE, ICSE & State', tone: 'neutral' },
          { label: 'Draft / Scheduled', value: String(draftsCount), delta: 'Pending review', tone: 'warning' },
        ]}
      />
      <TableCard
        title="Subjects, Chapters & Lessons"
        toolbar={
          <>
            <SearchBox value={search} onChange={setSearch} placeholder="Search subject or chapter..." />
            <select value={boardFilter} onChange={(e) => setBoardFilter(e.target.value as 'ALL' | BoardCode)} style={selectStyle}>
              <option value="ALL">All Boards</option>
              <option value="CBSE">CBSE</option>
              <option value="ICSE">ICSE</option>
              <option value="OTHER">State / Other</option>
            </select>
            <select value={langFilter} onChange={(e) => setLangFilter(e.target.value as 'ALL' | LanguageCode)} style={selectStyle}>
              <option value="ALL">All Languages</option>
              <option value="en">English (en)</option>
              <option value="hi">Hindi (hi)</option>
            </select>
            <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value as 'ALL' | ContentStatus)} style={selectStyle}>
              <option value="ALL">All Status</option>
              <option value="PUBLISHED">PUBLISHED</option>
              <option value="SCHEDULED">SCHEDULED</option>
              <option value="DRAFT">DRAFT</option>
              <option value="ARCHIVED">ARCHIVED</option>
            </select>
          </>
        }
      >
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
          <thead>
            <tr style={{ textAlign: 'left', borderBottom: '1px solid #E5E7EB' }}>
              <th style={thStyle}>ID</th>
              <th style={thStyle}>Board / Class</th>
              <th style={thStyle}>Subject</th>
              <th style={thStyle}>Chapter</th>
              <th style={thStyle}>Lang</th>
              <th style={thStyle}>Lessons</th>
              <th style={thStyle}>Status</th>
              <th style={thStyle}>Updated</th>
              <th style={thStyle}>Action</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <EmptyRow colSpan={9} message="No chapters match the selected filters." />
            ) : (
              filtered.map((item) => (
                <tr key={item.id} style={{ borderBottom: '1px solid #F3F4F6' }}>
                  <td style={{ ...tdStyle, fontWeight: 700 }}>{item.id}</td>
                  <td style={tdStyle}>
                    <Badge label={item.board} tone="purple" />{' '}
                    <span style={{ fontWeight: 600 }}>Class {item.studentClass}</span>
                  </td>
                  <td style={{ ...tdStyle, fontWeight: 600 }}>{item.subject}</td>
                  <td style={tdStyle}>{item.chapterTitle}</td>
                  <td style={{ ...tdStyle, textTransform: 'uppercase', color: '#6B7280', fontWeight: 600 }}>
                    {item.language}
                  </td>
                  <td style={tdStyle}>
                    {item.lessonsCount} <span style={{ color: '#6B7280', fontSize: 11 }}>({item.freeLessons} free)</span>
                  </td>
                  <td style={tdStyle}>
                    <Badge label={item.status} tone={contentStatusTone(item.status)} />
                  </td>
                  <td style={{ ...tdStyle, color: '#6B7280' }}>{item.updatedAt}</td>
                  <td style={tdStyle}>
                    <button
                      onClick={() => onUploadForChapter(item)}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 5,
                        padding: '5px 10px',
                        borderRadius: 8,
                        border: '1px solid #1E1B7A',
                        background: '#EFEAFF',
                        color: '#1E1B7A',
                        fontSize: 11,
                        fontWeight: 700,
                        cursor: 'pointer',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      <Upload size={12} />
                      Upload Video
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </TableCard>
    </>
  );
}

export function VideoPipelineView({
  jobs,
  onRetry,
  onOpenUpload,
}: {
  jobs: VideoJob[];
  onRetry: (id: string) => void;
  onOpenUpload: () => void;
}) {
  const [search, setSearch] = useState('');
  const [stateFilter, setStateFilter] = useState<'ALL' | MediaState>('ALL');
  const [previewJob, setPreviewJob] = useState<VideoJob | null>(null);

  const filtered = jobs.filter((job) => {
    const q = search.trim().toLowerCase();
    return (
      (!q || job.title.toLowerCase().includes(q) || job.id.toLowerCase().includes(q)) &&
      (stateFilter === 'ALL' || job.state === stateFilter)
    );
  });

  const readyCount = jobs.filter((j) => j.state === 'READY').length;
  const activeCount = jobs.filter((j) => j.state === 'PROCESSING' || j.state === 'UPLOADING').length;
  const failedCount = jobs.filter((j) => j.state === 'FAILED').length;

  return (
    <>
      <KpiGrid
        items={[
          { label: 'Total Media Assets', value: String(jobs.length), delta: 'HLS adaptive streams', tone: 'neutral' },
          { label: 'Ready for Playback', value: String(readyCount), delta: `${Math.round((readyCount / jobs.length) * 100)}% success rate`, tone: 'positive' },
          { label: 'In Progress', value: String(activeCount), delta: 'Uploading / Processing', tone: 'warning' },
          { label: 'Failed Jobs', value: String(failedCount), delta: failedCount > 0 ? 'Needs retry' : 'All healthy', tone: failedCount > 0 ? 'danger' : 'positive' },
        ]}
      />
      <TableCard
        title="Video Upload & HLS Transcoding Queue"
        toolbar={
          <>
            <SearchBox value={search} onChange={setSearch} placeholder="Search asset ID or lesson..." />
            <select value={stateFilter} onChange={(e) => setStateFilter(e.target.value as 'ALL' | MediaState)} style={selectStyle}>
              <option value="ALL">All States</option>
              <option value="READY">READY</option>
              <option value="PROCESSING">PROCESSING</option>
              <option value="UPLOADING">UPLOADING</option>
              <option value="FAILED">FAILED</option>
            </select>
            <button
              onClick={onOpenUpload}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                padding: '7px 14px',
                borderRadius: 8,
                border: 'none',
                background: '#1E1B7A',
                color: '#FFFFFF',
                fontSize: 13,
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              <Upload size={14} />
              Upload Chapter Video
            </button>
          </>
        }
      >
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
          <thead>
            <tr style={{ textAlign: 'left', borderBottom: '1px solid #E5E7EB' }}>
              <th style={thStyle}>Asset ID</th>
              <th style={thStyle}>Lesson</th>
              <th style={thStyle}>Provider</th>
              <th style={thStyle}>Duration</th>
              <th style={thStyle}>Output</th>
              <th style={thStyle}>State</th>
              <th style={thStyle}>Updated</th>
              <th style={thStyle}>Action</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <EmptyRow colSpan={8} message="No video jobs match your filter." />
            ) : (
              filtered.map((job) => (
                <tr key={job.id} style={{ borderBottom: '1px solid #F3F4F6' }}>
                  <td style={{ ...tdStyle, fontWeight: 700 }}>{job.id}</td>
                  <td style={tdStyle}>
                    <div>
                      {job.title}{' '}
                      {job.isFree && <Badge label="FREE" tone="purple" />}
                    </div>
                    <div style={{ fontSize: 11, color: '#6B7280' }}>
                      {job.board} • Class {job.studentClass}
                      {job.fileName ? ` • ${job.fileName}` : ''}
                    </div>
                  </td>
                  <td style={{ ...tdStyle, color: '#6B7280' }}>{job.provider}</td>
                  <td style={{ ...tdStyle, color: '#6B7280' }}>{job.duration}</td>
                  <td style={{ ...tdStyle, color: job.state === 'FAILED' ? '#DC2626' : '#374151', fontSize: 12 }}>
                    {job.resolution}
                  </td>
                  <td style={tdStyle}>
                    <Badge label={job.state} tone={mediaTone(job.state)} />
                  </td>
                  <td style={{ ...tdStyle, color: '#6B7280', fontSize: 12 }}>{job.updatedAt}</td>
                  <td style={tdStyle}>
                    {job.state === 'FAILED' ? (
                      <button
                        onClick={() => onRetry(job.id)}
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 4,
                          padding: '5px 10px',
                          borderRadius: 8,
                          border: '1px solid #1E1B7A',
                          background: '#EFEAFF',
                          color: '#1E1B7A',
                          fontSize: 11,
                          fontWeight: 700,
                          cursor: 'pointer',
                        }}
                      >
                        <RefreshCw size={12} />
                        Retry
                      </button>
                    ) : job.state === 'READY' && job.playbackUrl ? (
                      <button
                        onClick={() => setPreviewJob(job)}
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 4,
                          padding: '5px 10px',
                          borderRadius: 8,
                          border: '1px solid #15803D',
                          background: '#DCFCE7',
                          color: '#15803D',
                          fontSize: 11,
                          fontWeight: 700,
                          cursor: 'pointer',
                        }}
                      >
                        <Play size={11} />
                        Preview
                      </button>
                    ) : (
                      <span style={{ color: '#9CA3AF', fontSize: 12 }}>—</span>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </TableCard>
      {previewJob && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(17,24,39,0.65)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 16,
            zIndex: 60,
          }}
          onClick={() => setPreviewJob(null)}
        >
          <div
            style={{ width: '100%', maxWidth: 680, background: '#FFFFFF', borderRadius: 14, padding: 18 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
              <div>
                <div style={{ fontWeight: 800, fontSize: 15 }}>{previewJob.title}</div>
                <div style={{ fontSize: 12, color: '#6B7280' }}>
                  {previewJob.id} • {previewJob.duration} • {previewJob.provider}
                </div>
              </div>
              <button
                onClick={() => setPreviewJob(null)}
                style={{ border: 'none', background: '#F3F4F6', borderRadius: 8, width: 30, height: 30, cursor: 'pointer' }}
              >
                <X size={15} />
              </button>
            </div>
            {previewJob.playbackUrl?.endsWith('.m3u8') ? (
              <div style={{ padding: 20, background: '#1E1B4B', color: '#FFFFFF', borderRadius: 10, fontSize: 13 }}>
                <div style={{ fontWeight: 700, marginBottom: 6 }}>HLS Stream Ready (.m3u8)</div>
                <code style={{ wordBreak: 'break-all', fontSize: 12, color: '#C7D2FE' }}>{previewJob.playbackUrl}</code>
              </div>
            ) : (
              <video
                src={previewJob.playbackUrl}
                controls
                autoPlay
                style={{ width: '100%', maxHeight: 380, borderRadius: 10, background: '#000' }}
              />
            )}
          </div>
        </div>
      )}
    </>
  );
}

export function AssessmentsView({ questions }: { questions: QuestionItem[] }) {
  const [search, setSearch] = useState('');
  const [diffFilter, setDiffFilter] = useState<'ALL' | 'Easy' | 'Medium' | 'Hard'>('ALL');
  const [statusFilter, setStatusFilter] = useState<'ALL' | ContentStatus>('ALL');

  const filtered = questions.filter((item) => {
    const q = search.trim().toLowerCase();
    return (
      (!q ||
        item.prompt.toLowerCase().includes(q) ||
        item.assessmentTitle.toLowerCase().includes(q) ||
        item.subject.toLowerCase().includes(q)) &&
      (diffFilter === 'ALL' || item.difficulty === diffFilter) &&
      (statusFilter === 'ALL' || item.status === statusFilter)
    );
  });

  const published = questions.filter((q) => q.status === 'PUBLISHED').length;
  const avgPassing = Math.round(questions.reduce((acc, q) => acc + q.passingPct, 0) / questions.length);
  const hardCount = questions.filter((q) => q.difficulty === 'Hard').length;

  return (
    <>
      <KpiGrid
        items={[
          { label: 'Total Questions', value: String(questions.length), delta: `${published} published`, tone: 'positive' },
          { label: 'Avg Passing Score', value: `${avgPassing}%`, delta: 'Configured per test', tone: 'neutral' },
          { label: 'Reward on Pass', value: '+25 pts', delta: 'Idempotent ledger credit', tone: 'positive' },
          { label: 'Hard Questions', value: String(hardCount), delta: 'Board exam prep', tone: 'warning' },
        ]}
      />
      <TableCard
        title="Assessment Question Bank"
        toolbar={
          <>
            <SearchBox value={search} onChange={setSearch} placeholder="Search question or test..." />
            <select
              value={diffFilter}
              onChange={(e) => setDiffFilter(e.target.value as 'ALL' | 'Easy' | 'Medium' | 'Hard')}
              style={selectStyle}
            >
              <option value="ALL">All Difficulties</option>
              <option value="Easy">Easy</option>
              <option value="Medium">Medium</option>
              <option value="Hard">Hard</option>
            </select>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as 'ALL' | ContentStatus)}
              style={selectStyle}
            >
              <option value="ALL">All Status</option>
              <option value="PUBLISHED">PUBLISHED</option>
              <option value="SCHEDULED">SCHEDULED</option>
              <option value="DRAFT">DRAFT</option>
            </select>
          </>
        }
      >
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
          <thead>
            <tr style={{ textAlign: 'left', borderBottom: '1px solid #E5E7EB' }}>
              <th style={thStyle}>ID</th>
              <th style={thStyle}>Assessment & Subject</th>
              <th style={thStyle}>Question Prompt</th>
              <th style={thStyle}>Correct Answer</th>
              <th style={thStyle}>Difficulty</th>
              <th style={thStyle}>Pass %</th>
              <th style={thStyle}>Status</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <EmptyRow colSpan={7} message="No questions match your filter." />
            ) : (
              filtered.map((q) => (
                <tr key={q.id} style={{ borderBottom: '1px solid #F3F4F6' }}>
                  <td style={{ ...tdStyle, fontWeight: 700 }}>{q.id}</td>
                  <td style={tdStyle}>
                    <div style={{ fontWeight: 600 }}>{q.assessmentTitle}</div>
                    <div style={{ fontSize: 11, color: '#6B7280' }}>
                      {q.board} • Class {q.studentClass} • {q.subject}
                    </div>
                  </td>
                  <td style={{ ...tdStyle, maxWidth: 320 }}>{q.prompt}</td>
                  <td style={{ ...tdStyle, color: '#15803D', fontWeight: 600 }}>{q.correctOption}</td>
                  <td style={tdStyle}>
                    <Badge
                      label={q.difficulty}
                      tone={q.difficulty === 'Hard' ? 'red' : q.difficulty === 'Medium' ? 'amber' : 'green'}
                    />
                  </td>
                  <td style={{ ...tdStyle, fontWeight: 600 }}>{q.passingPct}%</td>
                  <td style={tdStyle}>
                    <Badge label={q.status} tone={contentStatusTone(q.status)} />
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </TableCard>
    </>
  );
}

export function StudentsView({ students }: { students: StudentRecord[] }) {
  const [search, setSearch] = useState('');
  const [boardFilter, setBoardFilter] = useState<'ALL' | BoardCode>('ALL');
  const [statusFilter, setStatusFilter] = useState<'ALL' | StudentRecord['status']>('ALL');

  const filtered = students.filter((s) => {
    const q = search.trim().toLowerCase();
    return (
      (!q ||
        s.fullName.toLowerCase().includes(q) ||
        s.phoneNumber.toLowerCase().includes(q) ||
        s.guardianName.toLowerCase().includes(q) ||
        s.id.toLowerCase().includes(q)) &&
      (boardFilter === 'ALL' || s.board === boardFilter) &&
      (statusFilter === 'ALL' || s.status === statusFilter)
    );
  });

  const activeCount = students.filter((s) => s.status === 'Active').length;
  const pendingCount = students.filter((s) => s.status === 'Pending Onboarding').length;
  const totalPoints = students.reduce((acc, s) => acc + s.pointsBalance, 0);
  const totalTests = students.reduce((acc, s) => acc + s.testsPassed, 0);

  return (
    <>
      <KpiGrid
        items={[
          { label: 'Total Students', value: String(students.length), delta: `${activeCount} active`, tone: 'positive' },
          { label: 'Pending Onboarding', value: String(pendingCount), delta: 'Profile incomplete', tone: pendingCount > 0 ? 'warning' : 'positive' },
          { label: 'Tests Passed', value: String(totalTests), delta: 'Verified attempts', tone: 'positive' },
          { label: 'Total Points Liability', value: `${totalPoints.toLocaleString()} pts`, delta: 'Ledger sum', tone: 'neutral' },
        ]}
      />
      <TableCard
        title="Student & Guardian Directory"
        toolbar={
          <>
            <SearchBox value={search} onChange={setSearch} placeholder="Search student, guardian, phone..." />
            <select value={boardFilter} onChange={(e) => setBoardFilter(e.target.value as 'ALL' | BoardCode)} style={selectStyle}>
              <option value="ALL">All Boards</option>
              <option value="CBSE">CBSE</option>
              <option value="ICSE">ICSE</option>
              <option value="OTHER">State / Other</option>
            </select>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as 'ALL' | StudentRecord['status'])}
              style={selectStyle}
            >
              <option value="ALL">All Status</option>
              <option value="Active">Active</option>
              <option value="Pending Onboarding">Pending Onboarding</option>
              <option value="Inactive">Inactive</option>
            </select>
          </>
        }
      >
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
          <thead>
            <tr style={{ textAlign: 'left', borderBottom: '1px solid #E5E7EB' }}>
              <th style={thStyle}>Student</th>
              <th style={thStyle}>Class & Board</th>
              <th style={thStyle}>Guardian</th>
              <th style={thStyle}>Lessons</th>
              <th style={thStyle}>Tests Passed</th>
              <th style={thStyle}>Points</th>
              <th style={thStyle}>Status</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <EmptyRow colSpan={7} message="No students match your filter." />
            ) : (
              filtered.map((s) => (
                <tr key={s.id} style={{ borderBottom: '1px solid #F3F4F6' }}>
                  <td style={tdStyle}>
                    <div style={{ fontWeight: 700 }}>{s.fullName}</div>
                    <div style={{ fontSize: 11, color: '#6B7280' }}>
                      {s.id} • {s.phoneNumber}
                    </div>
                  </td>
                  <td style={tdStyle}>
                    <div>
                      Class {s.studentClass} • <strong>{s.board}</strong>
                    </div>
                    <div style={{ fontSize: 11, color: '#6B7280' }}>
                      Language: {s.language === 'hi' ? 'Hindi' : 'English'}
                    </div>
                  </td>
                  <td style={tdStyle}>
                    <div>{s.guardianName}</div>
                    <div style={{ fontSize: 11, color: '#6B7280' }}>{s.guardianPhone}</div>
                  </td>
                  <td style={tdStyle}>{s.lessonsCompleted}</td>
                  <td style={tdStyle}>{s.testsPassed}</td>
                  <td style={{ ...tdStyle, fontWeight: 700, color: '#1E1B7A' }}>
                    {s.pointsBalance.toLocaleString()} pts
                  </td>
                  <td style={tdStyle}>
                    <Badge
                      label={s.status}
                      tone={s.status === 'Active' ? 'green' : s.status === 'Pending Onboarding' ? 'amber' : 'gray'}
                    />
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </TableCard>
    </>
  );
}

const NEXT_ORDER_STATUS: Partial<Record<OrderStatus, OrderStatus>> = {
  PLACED: 'CONFIRMED',
  CONFIRMED: 'PACKED',
  PACKED: 'SHIPPED',
  SHIPPED: 'DELIVERED',
};

export function RewardsView({
  products,
  orders,
  onAdvanceOrder,
  onToggleProduct,
}: {
  products: RewardProduct[];
  orders: RewardOrder[];
  onAdvanceOrder: (id: string, next: OrderStatus) => void;
  onToggleProduct: (id: string) => void;
}) {
  const [tab, setTab] = useState<'orders' | 'catalog'>('orders');
  const [statusFilter, setStatusFilter] = useState<'ALL' | OrderStatus>('ALL');

  const filteredOrders = orders.filter((o) => statusFilter === 'ALL' || o.status === statusFilter);
  const pendingOrders = orders.filter((o) => o.status !== 'DELIVERED' && o.status !== 'CANCELLED').length;
  const activeProducts = products.filter((p) => p.isActive).length;
  const lowStock = products.filter((p) => p.stock < 10).length;
  const pointsRedeemed = orders.reduce((acc, o) => acc + o.pointsPaid, 0);

  const tabBtn = (active: boolean): CSSProperties => ({
    padding: '7px 14px',
    borderRadius: 8,
    border: active ? '1px solid #1E1B7A' : '1px solid #D1D5DB',
    background: active ? '#1E1B7A' : '#FFFFFF',
    color: active ? '#FFFFFF' : '#374151',
    fontSize: 13,
    fontWeight: 600,
    cursor: 'pointer',
  });

  return (
    <>
      <KpiGrid
        items={[
          { label: 'Active Orders', value: String(pendingOrders), delta: `${orders.length} total orders`, tone: 'warning' },
          { label: 'Points Redeemed', value: `${pointsRedeemed.toLocaleString()} pts`, delta: 'Across recent orders', tone: 'positive' },
          { label: 'Active Products', value: String(activeProducts), delta: `${products.length} total SKUs`, tone: 'neutral' },
          { label: 'Low Stock SKUs', value: String(lowStock), delta: 'Under 10 units', tone: lowStock > 0 ? 'danger' : 'positive' },
        ]}
      />

      <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
        <button style={tabBtn(tab === 'orders')} onClick={() => setTab('orders')}>
          Orders Queue ({orders.length})
        </button>
        <button style={tabBtn(tab === 'catalog')} onClick={() => setTab('catalog')}>
          Reward Catalog ({products.length})
        </button>
      </div>

      {tab === 'orders' ? (
        <TableCard
          title="Student Redemption Orders"
          toolbar={
            <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value as 'ALL' | OrderStatus)} style={selectStyle}>
              <option value="ALL">All Order Status</option>
              <option value="PLACED">PLACED</option>
              <option value="CONFIRMED">CONFIRMED</option>
              <option value="PACKED">PACKED</option>
              <option value="SHIPPED">SHIPPED</option>
              <option value="DELIVERED">DELIVERED</option>
            </select>
          }
        >
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
            <thead>
              <tr style={{ textAlign: 'left', borderBottom: '1px solid #E5E7EB' }}>
                <th style={thStyle}>Order ID</th>
                <th style={thStyle}>Student</th>
                <th style={thStyle}>Product</th>
                <th style={thStyle}>Points</th>
                <th style={thStyle}>City</th>
                <th style={thStyle}>Status</th>
                <th style={thStyle}>Date</th>
                <th style={thStyle}>Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredOrders.length === 0 ? (
                <EmptyRow colSpan={8} message="No orders match the selected status." />
              ) : (
                filteredOrders.map((o) => {
                  const nextStatus = NEXT_ORDER_STATUS[o.status];
                  return (
                    <tr key={o.id} style={{ borderBottom: '1px solid #F3F4F6' }}>
                      <td style={{ ...tdStyle, fontWeight: 700 }}>{o.id}</td>
                      <td style={tdStyle}>
                        <div style={{ fontWeight: 600 }}>{o.studentName}</div>
                        <div style={{ fontSize: 11, color: '#6B7280' }}>Class {o.studentClass}</div>
                      </td>
                      <td style={tdStyle}>
                        <div>{o.productName}</div>
                        <div style={{ fontSize: 11, color: '#6B7280' }}>{o.sku}</div>
                      </td>
                      <td style={{ ...tdStyle, fontWeight: 700, color: '#1E1B7A' }}>{o.pointsPaid} pts</td>
                      <td style={{ ...tdStyle, color: '#6B7280' }}>{o.city}</td>
                      <td style={tdStyle}>
                        <Badge label={o.status} tone={orderTone(o.status)} />
                      </td>
                      <td style={{ ...tdStyle, color: '#6B7280', fontSize: 12 }}>{o.createdAt}</td>
                      <td style={tdStyle}>
                        {nextStatus ? (
                          <button
                            onClick={() => onAdvanceOrder(o.id, nextStatus)}
                            style={{
                              padding: '5px 10px',
                              borderRadius: 8,
                              border: '1px solid #1E1B7A',
                              background: '#EFEAFF',
                              color: '#1E1B7A',
                              fontSize: 11,
                              fontWeight: 700,
                              cursor: 'pointer',
                              whiteSpace: 'nowrap',
                            }}
                          >
                            Mark {nextStatus}
                          </button>
                        ) : (
                          <span style={{ color: '#15803D', fontSize: 12, fontWeight: 600 }}>Completed</span>
                        )}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </TableCard>
      ) : (
        <TableCard title="Reward Catalog & Stock">
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
            <thead>
              <tr style={{ textAlign: 'left', borderBottom: '1px solid #E5E7EB' }}>
                <th style={thStyle}>SKU</th>
                <th style={thStyle}>Product Name</th>
                <th style={thStyle}>Category</th>
                <th style={thStyle}>Price</th>
                <th style={thStyle}>Stock</th>
                <th style={thStyle}>Visibility</th>
                <th style={thStyle}>Action</th>
              </tr>
            </thead>
            <tbody>
              {products.map((p) => (
                <tr key={p.id} style={{ borderBottom: '1px solid #F3F4F6' }}>
                  <td style={{ ...tdStyle, fontWeight: 700 }}>{p.sku}</td>
                  <td style={{ ...tdStyle, fontWeight: 600 }}>{p.name}</td>
                  <td style={{ ...tdStyle, color: '#6B7280' }}>{p.category}</td>
                  <td style={{ ...tdStyle, fontWeight: 700, color: '#1E1B7A' }}>{p.pointPrice} pts</td>
                  <td style={tdStyle}>
                    <span style={{ fontWeight: 700, color: p.stock === 0 ? '#DC2626' : p.stock < 10 ? '#B45309' : '#111827' }}>
                      {p.stock} units
                    </span>
                  </td>
                  <td style={tdStyle}>
                    <Badge label={p.isActive ? 'ACTIVE' : 'INACTIVE'} tone={p.isActive ? 'green' : 'gray'} />
                  </td>
                  <td style={tdStyle}>
                    <button
                      onClick={() => onToggleProduct(p.id)}
                      style={{
                        padding: '5px 10px',
                        borderRadius: 8,
                        border: '1px solid #D1D5DB',
                        background: '#FFFFFF',
                        color: '#374151',
                        fontSize: 11,
                        fontWeight: 700,
                        cursor: 'pointer',
                      }}
                    >
                      {p.isActive ? 'Disable' : 'Enable'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </TableCard>
      )}
    </>
  );
}

export function AuditView({
  logs,
  roles,
}: {
  logs: AuditLogEntry[];
  roles: RoleDefinition[];
}) {
  const [tab, setTab] = useState<'logs' | 'roles'>('logs');
  const [severityFilter, setSeverityFilter] = useState<'ALL' | AuditLogEntry['severity']>('ALL');

  const filteredLogs = logs.filter((l) => severityFilter === 'ALL' || l.severity === severityFilter);
  const totalAdmins = roles.reduce((acc, r) => acc + r.usersCount, 0);
  const criticalCount = logs.filter((l) => l.severity === 'Critical').length;
  const warningCount = logs.filter((l) => l.severity === 'Warning').length;

  const tabBtn = (active: boolean): CSSProperties => ({
    padding: '7px 14px',
    borderRadius: 8,
    border: active ? '1px solid #1E1B7A' : '1px solid #D1D5DB',
    background: active ? '#1E1B7A' : '#FFFFFF',
    color: active ? '#FFFFFF' : '#374151',
    fontSize: 13,
    fontWeight: 600,
    cursor: 'pointer',
  });

  return (
    <>
      <KpiGrid
        items={[
          { label: 'Audit Events (24h)', value: String(logs.length), delta: 'Immutable log trail', tone: 'neutral' },
          { label: 'Critical Alerts', value: String(criticalCount), delta: 'Failed login flagged', tone: criticalCount > 0 ? 'danger' : 'positive' },
          { label: 'Warnings', value: String(warningCount), delta: 'Manual overrides', tone: 'warning' },
          { label: 'Admin Accounts', value: String(totalAdmins), delta: `${roles.length} RBAC roles`, tone: 'positive' },
        ]}
      />

      <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
        <button style={tabBtn(tab === 'logs')} onClick={() => setTab('logs')}>
          Audit Logs ({logs.length})
        </button>
        <button style={tabBtn(tab === 'roles')} onClick={() => setTab('roles')}>
          Roles & Permissions ({roles.length})
        </button>
      </div>

      {tab === 'logs' ? (
        <TableCard
          title="Recent Admin Activity"
          toolbar={
            <select
              value={severityFilter}
              onChange={(e) => setSeverityFilter(e.target.value as 'ALL' | AuditLogEntry['severity'])}
              style={selectStyle}
            >
              <option value="ALL">All Severity</option>
              <option value="Info">Info</option>
              <option value="Warning">Warning</option>
              <option value="Critical">Critical</option>
            </select>
          }
        >
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
            <thead>
              <tr style={{ textAlign: 'left', borderBottom: '1px solid #E5E7EB' }}>
                <th style={thStyle}>Timestamp</th>
                <th style={thStyle}>Actor</th>
                <th style={thStyle}>Action</th>
                <th style={thStyle}>Resource</th>
                <th style={thStyle}>IP</th>
                <th style={thStyle}>Severity</th>
              </tr>
            </thead>
            <tbody>
              {filteredLogs.length === 0 ? (
                <EmptyRow colSpan={6} message="No audit logs match the selected severity." />
              ) : (
                filteredLogs.map((l) => (
                  <tr key={l.id} style={{ borderBottom: '1px solid #F3F4F6' }}>
                    <td style={{ ...tdStyle, color: '#6B7280', fontSize: 12, whiteSpace: 'nowrap' }}>{l.timestamp}</td>
                    <td style={tdStyle}>
                      <div style={{ fontWeight: 600 }}>{l.actor}</div>
                      <div style={{ fontSize: 11, color: '#6B7280' }}>{l.role}</div>
                    </td>
                    <td style={{ ...tdStyle, fontFamily: 'ui-monospace, SFMono-Regular, monospace', fontSize: 12 }}>
                      {l.action}
                    </td>
                    <td style={tdStyle}>{l.resource}</td>
                    <td style={{ ...tdStyle, color: '#6B7280', fontSize: 12 }}>{l.ip}</td>
                    <td style={tdStyle}>
                      <Badge
                        label={l.severity}
                        tone={l.severity === 'Critical' ? 'red' : l.severity === 'Warning' ? 'amber' : 'blue'}
                      />
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </TableCard>
      ) : (
        <TableCard title="Role-Based Access Control (RBAC)">
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
            <thead>
              <tr style={{ textAlign: 'left', borderBottom: '1px solid #E5E7EB' }}>
                <th style={thStyle}>Role</th>
                <th style={thStyle}>Users</th>
                <th style={thStyle}>Description</th>
                <th style={thStyle}>Permissions</th>
              </tr>
            </thead>
            <tbody>
              {roles.map((r) => (
                <tr key={r.role} style={{ borderBottom: '1px solid #F3F4F6' }}>
                  <td style={{ ...tdStyle, fontWeight: 700, whiteSpace: 'nowrap' }}>{r.role}</td>
                  <td style={tdStyle}>{r.usersCount}</td>
                  <td style={{ ...tdStyle, color: '#4B5563' }}>{r.description}</td>
                  <td style={tdStyle}>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                      {r.permissions.map((perm) => (
                        <Badge key={perm} label={perm} tone="purple" />
                      ))}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </TableCard>
      )}
    </>
  );
}
