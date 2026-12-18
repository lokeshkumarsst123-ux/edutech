import { useState } from 'react';
import {
  BookOpen,
  ClipboardCheck,
  Gift,
  LayoutDashboard,
  ShieldCheck,
  Users,
  Video,
} from 'lucide-react';

type ModuleKey =
  | 'dashboard'
  | 'curriculum'
  | 'videos'
  | 'assessments'
  | 'students'
  | 'rewards'
  | 'audit';

const NAV_ITEMS: { key: ModuleKey; label: string; icon: typeof LayoutDashboard }[] = [
  { key: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { key: 'curriculum', label: 'Curriculum (5–12)', icon: BookOpen },
  { key: 'videos', label: 'Video Pipeline', icon: Video },
  { key: 'assessments', label: 'Question Bank', icon: ClipboardCheck },
  { key: 'students', label: 'Students & Guardians', icon: Users },
  { key: 'rewards', label: 'Rewards & Orders', icon: Gift },
  { key: 'audit', label: 'Audit & Roles', icon: ShieldCheck },
];

const KPI_CARDS = [
  { label: 'Active Students (5–12)', value: '12,480', delta: '+8.2% this week' },
  { label: 'Published Lessons', value: '1,420', delta: '94% video READY' },
  { label: 'Tests Passed Today', value: '3,190', delta: '78% avg pass rate' },
  { label: 'Pending Shipments', value: '46', delta: '12 dispatched today' },
];

const VIDEO_JOBS = [
  { id: 'VID-901', title: 'Class 6 Maths • Whole Numbers (L2)', state: 'READY', duration: '14:20' },
  { id: 'VID-902', title: 'Class 8 Science • Force & Pressure', state: 'PROCESSING', duration: '18:05' },
  { id: 'VID-903', title: 'Class 10 Maths • Quadratic Equations', state: 'UPLOADING', duration: '22:10' },
  { id: 'VID-904', title: 'Class 7 English • Active & Passive', state: 'FAILED', duration: '11:40' },
];

export default function App() {
  const [active, setActive] = useState<ModuleKey>('dashboard');

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      {/* Sidebar */}
      <aside
        style={{
          width: 240,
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
      <main style={{ flex: 1, padding: 28, maxWidth: 1200 }}>
        <header style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 24 }}>
          <div>
            <h1 style={{ margin: 0, fontSize: 22, fontWeight: 800 }}>
              {NAV_ITEMS.find((n) => n.key === active)?.label}
            </h1>
            <p style={{ margin: '4px 0 0', fontSize: 13, color: '#6B7280' }}>
              EduSpark Operations & Content Management
            </p>
          </div>
          <span
            style={{
              alignSelf: 'center',
              background: '#EFEAFF',
              color: '#1E1B7A',
              padding: '6px 12px',
              borderRadius: 999,
              fontSize: 12,
              fontWeight: 700,
            }}
          >
            Role: Super Admin
          </span>
        </header>

        {/* KPI Grid */}
        <section
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: 16,
            marginBottom: 24,
          }}
        >
          {KPI_CARDS.map((kpi) => (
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
              <div style={{ fontSize: 11, color: '#15803D', marginTop: 4 }}>{kpi.delta}</div>
            </div>
          ))}
        </section>

        {/* Video Pipeline Table */}
        <section
          style={{
            background: '#FFFFFF',
            borderRadius: 14,
            padding: 20,
            border: '1px solid #E5E7EB',
          }}
        >
          <h2 style={{ margin: '0 0 14px', fontSize: 16, fontWeight: 700 }}>
            Recent Video Upload & Transcoding Queue
          </h2>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
            <thead>
              <tr style={{ textAlign: 'left', borderBottom: '1px solid #E5E7EB', color: '#6B7280' }}>
                <th style={{ padding: '10px 8px' }}>Asset ID</th>
                <th style={{ padding: '10px 8px' }}>Lesson</th>
                <th style={{ padding: '10px 8px' }}>Duration</th>
                <th style={{ padding: '10px 8px' }}>State</th>
              </tr>
            </thead>
            <tbody>
              {VIDEO_JOBS.map((job) => (
                <tr key={job.id} style={{ borderBottom: '1px solid #F3F4F6' }}>
                  <td style={{ padding: '12px 8px', fontWeight: 700 }}>{job.id}</td>
                  <td style={{ padding: '12px 8px' }}>{job.title}</td>
                  <td style={{ padding: '12px 8px', color: '#6B7280' }}>{job.duration}</td>
                  <td style={{ padding: '12px 8px' }}>
                    <span
                      style={{
                        padding: '3px 8px',
                        borderRadius: 999,
                        fontSize: 11,
                        fontWeight: 700,
                        background:
                          job.state === 'READY'
                            ? '#DCFCE7'
                            : job.state === 'FAILED'
                              ? '#FEE2E2'
                              : '#FEF3C7',
                        color:
                          job.state === 'READY'
                            ? '#15803D'
                            : job.state === 'FAILED'
                              ? '#DC2626'
                              : '#92400E',
                      }}
                    >
                      {job.state}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </main>
    </div>
  );
}
