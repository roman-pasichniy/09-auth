import { api } from './api';
import type { User } from '@/types/user';
import type { Note } from '@/types/note';

export interface FetchNotesResponse {
  notes: Note[];
  totalPages: number;
}

async function getCookieHeader(): Promise<string> {
  const { cookies } = await import('next/headers');
  const cookieStore = await cookies();
  return cookieStore
    .getAll()
    .map(c => `${c.name}=${c.value}`)
    .join('; ');
}

export const fetchNotes = async (
  search = '',
  page = 1,
  perPage = 12,
  tag?: string
): Promise<FetchNotesResponse> => {
  const cookieHeader = await getCookieHeader();
  const params: Record<string, string | number> = { page, perPage };
  if (search.trim()) params.search = search.trim();
  if (tag) params.tag = tag;
  const { data } = await api.get<FetchNotesResponse>('/notes', {
    params,
    headers: { Cookie: cookieHeader },
  });
  return data;
};

export const fetchNoteById = async (id: string) => {
  const cookieHeader = await getCookieHeader();
  const { data } = await api.get<Note>(`/notes/${id}`, {
    headers: { Cookie: cookieHeader },
  });
  return data;
};

export const getMe = async () => {
  const cookieHeader = await getCookieHeader();
  const { data } = await api.get<User>('/users/me', {
    headers: { Cookie: cookieHeader },
  });
  return data;
};

export const checkSession = async (cookieHeader?: string) => {
  const header = cookieHeader || (await getCookieHeader());
  return await api.get<User | null>('/auth/session', {
    headers: { Cookie: header },
  });
};
