import { useQuery, useMutation } from '@tanstack/react-query';
import { apiFetch } from './client';
import type { SolveRequest, SolveResult, Job } from './types';

export const postSolve = (req: SolveRequest) =>
  apiFetch<SolveResult>('/v1/solve', { method: 'POST', body: JSON.stringify(req) });

export const createJob = (req: SolveRequest) =>
  apiFetch<{ job_id: string; status: string }>('/v1/jobs', { method: 'POST', body: JSON.stringify(req) });

export const getJob = (id: string) =>
  apiFetch<Job>(`/v1/jobs/${id}`);

export const cancelJob = (id: string) =>
  apiFetch<void>(`/v1/jobs/${id}`, { method: 'DELETE' });

export function useSolve() {
  return useMutation({ mutationFn: postSolve });
}

export function useCreateJob() {
  return useMutation({ mutationFn: createJob });
}

const TERMINAL: string[] = ['done', 'failed', 'cancelled'];

export function useJob(jobId: string | null) {
  return useQuery({
    queryKey: ['job', jobId],
    queryFn: () => getJob(jobId!),
    enabled: !!jobId,
    refetchInterval: (query) => {
      const status = query.state.data?.status;
      return status && TERMINAL.includes(status) ? false : 2000;
    },
  });
}
