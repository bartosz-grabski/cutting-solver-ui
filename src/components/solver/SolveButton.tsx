import { useEffect } from 'react';
import { useAppStore } from '../../store/useAppStore';
import { useSolve, useCreateJob, useJob } from '../../api/solve';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import type { CuttingProfile } from '../../api/types';

export function SolveButton() {
  const sheets = useAppStore((s) => s.sheets);
  const pieces = useAppStore((s) => s.pieces);
  const params = useAppStore((s) => s.params);
  const mode = useAppStore((s) => s.mode);
  const setResult = useAppStore((s) => s.setResult);
  const jobId = useAppStore((s) => s.jobId);
  const setJobId = useAppStore((s) => s.setJobId);
  const setJobStatus = useAppStore((s) => s.setJobStatus);

  const solveMut = useSolve();
  const createJobMut = useCreateJob();
  const jobQuery = useJob(jobId);

  useEffect(() => {
    const job = jobQuery.data;
    if (!job) return;
    setJobStatus(job.status);
    if (job.status === 'done' && job.result) {
      setResult(job.result);
      setJobId(null);
    }
    if (job.status === 'failed') {
      setJobId(null);
    }
  }, [jobQuery.data, setResult, setJobId, setJobStatus]);

  const profiles: CuttingProfile[] = sheets.map((sheet) => ({ sheet }));
  const canSolve = sheets.length > 0 && pieces.length > 0;

  const handleSolve = () => {
    if (!canSolve) return;
    const req = { profiles, pieces, params };

    if (mode === 'sync') {
      solveMut.mutate(req, {
        onSuccess: (result) => setResult(result),
      });
    } else {
      createJobMut.mutate(req, {
        onSuccess: (data) => {
          setJobId(data.job_id);
          setJobStatus('pending');
        },
      });
    }
  };

  const isBusy = solveMut.isPending || createJobMut.isPending || !!jobId;
  const error = solveMut.error?.message ?? createJobMut.error?.message;

  const jobStatus = jobQuery.data?.status;

  return (
    <div className="flex items-center gap-3">
      <Button
        variant="primary"
        size="lg"
        onClick={handleSolve}
        disabled={!canSolve || isBusy}
        loading={isBusy}
      >
        {isBusy ? 'Solving…' : 'Solve'}
      </Button>

      {!canSolve && (
        <span className="text-xs text-gray-400">Add at least one sheet and one piece to solve.</span>
      )}

      {jobId && jobStatus && (
        <Badge variant={jobStatus === 'running' ? 'info' : 'default'}>
          Job: {jobStatus}
        </Badge>
      )}

      {error && <span className="text-xs text-red-500">{error}</span>}
    </div>
  );
}
