import { useEffect, useRef, useState } from 'react';
import {
  BookOpen,
  ClipboardCheck,
  Gift,
  LayoutDashboard,
  ShieldCheck,
  Users,
  Video,
} from 'lucide-react';
import {
  AUDIT_LOGS,
  DASHBOARD_KPIS,
  INITIAL_CURRICULUM,
  INITIAL_ORDERS,
  INITIAL_PRODUCTS,
  INITIAL_QUESTIONS,
  INITIAL_STUDENTS,
  INITIAL_VIDEO_JOBS,
  MODULE_META,
  ROLE_DEFINITIONS,
  type CurriculumItem,
  type ModuleKey,
  type OrderStatus,
  type VideoJob,
} from './data';
import {
  AssessmentsView,
  AuditView,
  CurriculumView,
  DashboardView,
  RewardsView,
  StudentsView,
  UploadVideoModal,
  VideoPipelineView,
  type UploadVideoPayload,
} from './views';

const NAV_ITEMS: { key: ModuleKey; label: string; icon: typeof LayoutDashboard }[] = [
  { key: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { key: 'curriculum', label: 'Curriculum (5–12)', icon: BookOpen },
  { key: 'videos', label: 'Video Pipeline', icon: Video },
  { key: 'assessments', label: 'Question Bank', icon: ClipboardCheck },
  { key: 'students', label: 'Students & Guardians', icon: Users },
  { key: 'rewards', label: 'Rewards & Orders', icon: Gift },
  { key: 'audit', label: 'Audit & Roles', icon: ShieldCheck },
];

export default function App() {
  const [active, setActive] = useState<ModuleKey>('dashboard');
  const [curriculum, setCurriculum] = useState(INITIAL_CURRICULUM);
  const [videos, setVideos] = useState(INITIAL_VIDEO_JOBS);
  const [orders, setOrders] = useState(INITIAL_ORDERS);
  const [products, setProducts] = useState(INITIAL_PRODUCTS);
  const [uploadOpen, setUploadOpen] = useState(false);
  const [uploadChapter, setUploadChapter] = useState<CurriculumItem | null>(null);
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((t) => window.clearTimeout(t));
    };
  }, []);

  const openUploadForChapter = (chapter: CurriculumItem | null) => {
    setUploadChapter(chapter);
    setUploadOpen(true);
  };

  const handleUploadVideo = (payload: UploadVideoPayload) => {
    const id = `VID-${908 + videos.length}`;
    const newJob: VideoJob = {
      id,
      chapterId: payload.chapterId,
      title: `Class ${payload.studentClass} ${payload.subject} • ${payload.chapterTitle} (${payload.lessonTitle})`,
      lessonTitle: payload.lessonTitle,
      board: payload.board,
      studentClass: payload.studentClass,
      subject: payload.subject,
      language: payload.language,
      provider: payload.provider,
      duration: payload.duration,
      resolution: payload.fileName ? 'Uploading source...' : 'Fetching HLS stream...',
      state: 'UPLOADING',
      updatedAt: 'Just now',
      isFree: payload.isFree,
      fileName: payload.fileName,
      playbackUrl: payload.playbackUrl,
    };

    setVideos((prev) => [newJob, ...prev]);
    setCurriculum((prev) =>
      prev.map((ch) =>
        ch.id === payload.chapterId
          ? {
              ...ch,
              lessonsCount: ch.lessonsCount + 1,
              freeLessons: ch.freeLessons + (payload.isFree ? 1 : 0),
              updatedAt: '2026-12-23',
            }
          : ch,
      ),
    );
    setActive('videos');

    const t1 = window.setTimeout(() => {
      setVideos((prev) =>
        prev.map((j) =>
          j.id === id
            ? { ...j, state: 'PROCESSING', resolution: 'Transcoding 720p/1080p HLS...', updatedAt: 'Just now' }
            : j,
        ),
      );
    }, 1200);

    const t2 = window.setTimeout(() => {
      setVideos((prev) =>
        prev.map((j) =>
          j.id === id
            ? { ...j, state: 'READY', resolution: '1080p HLS', updatedAt: 'Just now' }
            : j,
        ),
      );
    }, 3200);

    timersRef.current.push(t1, t2);
  };

  const handleRetryVideo = (id: string) => {
    setVideos((prev) =>
      prev.map((job) =>
        job.id === id
          ? { ...job, state: 'PROCESSING', resolution: 'Transcoding queued', updatedAt: 'Just now' }
          : job,
      ),
    );
  };

  const handleAdvanceOrder = (id: string, nextStatus: OrderStatus) => {
    setOrders((prev) =>
      prev.map((order) => (order.id === id ? { ...order, status: nextStatus } : order)),
    );
  };

  const handleToggleProduct = (id: string) => {
    setProducts((prev) =>
      prev.map((product) =>
        product.id === id ? { ...product, isActive: !product.isActive } : product,
      ),
    );
  };

  const meta = MODULE_META[active];

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      {/* Sidebar */}
      <aside
        style={{
          width: 240,
          flexShrink: 0,
          background: '#1E1B7A',
          color: '#FFFFFF',
          padding: 20,
          display: 'flex',
          flexDirection: 'column',
          gap: 8,
        }}
      >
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

      {/* Main Content */}
      <main style={{ flex: 1, padding: 28, maxWidth: 1280, minWidth: 0 }}>
        <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 16, marginBottom: 24 }}>
          <div>
            <h1 style={{ margin: 0, fontSize: 22, fontWeight: 800 }}>{meta.label}</h1>
            <p style={{ margin: '4px 0 0', fontSize: 13, color: '#6B7280' }}>{meta.subtitle}</p>
          </div>
          <span
            style={{
              background: '#EFEAFF',
              color: '#1E1B7A',
              padding: '6px 12px',
              borderRadius: 999,
              fontSize: 12,
              fontWeight: 700,
              whiteSpace: 'nowrap',
            }}
          >
            Role: Super Admin
          </span>
        </header>

        {active === 'dashboard' && (
          <DashboardView
            kpis={DASHBOARD_KPIS}
            videos={videos}
            orders={orders}
            students={INITIAL_STUDENTS}
            onNavigate={setActive}
          />
        )}
        {active === 'curriculum' && (
          <CurriculumView
            items={curriculum}
            onUploadForChapter={(chapter) => openUploadForChapter(chapter)}
          />
        )}
        {active === 'videos' && (
          <VideoPipelineView
            jobs={videos}
            onRetry={handleRetryVideo}
            onOpenUpload={() => openUploadForChapter(null)}
          />
        )}
        {active === 'assessments' && <AssessmentsView questions={INITIAL_QUESTIONS} />}
        {active === 'students' && <StudentsView students={INITIAL_STUDENTS} />}
        {active === 'rewards' && (
          <RewardsView
            products={products}
            orders={orders}
            onAdvanceOrder={handleAdvanceOrder}
            onToggleProduct={handleToggleProduct}
          />
        )}
        {active === 'audit' && <AuditView logs={AUDIT_LOGS} roles={ROLE_DEFINITIONS} />}
      </main>

      {uploadOpen && (
        <UploadVideoModal
          chapters={curriculum}
          initialChapter={uploadChapter}
          onClose={() => setUploadOpen(false)}
          onSubmit={handleUploadVideo}
        />
      )}
    </div>
  );
}
