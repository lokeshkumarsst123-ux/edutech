const API_BASE = (import.meta as any).env?.VITE_API_URL ?? 'http://localhost:4000/v1';

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || `HTTP ${res.status}`);
  }
  return res.json() as Promise<T>;
}

export const adminApi = {
  getOverview: () => request<{ students: number; lessons: number; assessments: number; products: number; orders: number }>('/admin/overview'),

  listSubjects: (board?: string, cls?: number) => {
    const params = new URLSearchParams();
    if (board) params.set('board', board);
    if (cls) params.set('class', String(cls));
    return request<any[]>(`/admin/subjects?${params.toString()}`);
  },
  createSubject: (body: any) => request('/admin/subjects', { method: 'POST', body: JSON.stringify(body) }),
  deleteSubject: (id: string) => request(`/admin/subjects/${id}`, { method: 'DELETE' }),

  listChapters: (subjectId?: string) =>
    request<any[]>(`/admin/chapters${subjectId ? `?subjectId=${subjectId}` : ''}`),
  createChapter: (body: any) => request('/admin/chapters', { method: 'POST', body: JSON.stringify(body) }),
  deleteChapter: (id: string) => request(`/admin/chapters/${id}`, { method: 'DELETE' }),

  listLessons: (cls?: number) =>
    request<any[]>(`/admin/lessons${cls ? `?class=${cls}` : ''}`),
  createLesson: (body: any) => request('/admin/lessons', { method: 'POST', body: JSON.stringify(body) }),
  deleteLesson: (id: string) => request(`/admin/lessons/${id}`, { method: 'DELETE' }),

  listQuestions: () => request<any[]>('/admin/questions'),
  createQuestion: (body: any) => request('/admin/questions', { method: 'POST', body: JSON.stringify(body) }),
  deleteQuestion: (id: string) => request(`/admin/questions/${id}`, { method: 'DELETE' }),

  listResults: () => request<any[]>('/admin/results'),

  listProducts: () => request<any[]>('/admin/products'),
  createProduct: (body: any) => request('/admin/products', { method: 'POST', body: JSON.stringify(body) }),
  deleteProduct: (id: string) => request(`/admin/products/${id}`, { method: 'DELETE' }),

  listOrders: () => request<any[]>('/admin/orders'),
  updateOrderStatus: (id: string, status: string) =>
    request(`/admin/orders/${id}`, { method: 'PATCH', body: JSON.stringify({ status }) }),
};
