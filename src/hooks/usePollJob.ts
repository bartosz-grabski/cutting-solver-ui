import { useEffect } from 'react';
import { useJob } from '../api/solve';
import { useAppStore } from '../store/useAppStore';

export function usePollJob() {
  const jobId = useAppStore((s) => s.jobId);
  const setResult = useAppStore((s) => s.setResult);
  const setJobId = useAppStore((s) => s.setJobId);
  const setJobStatus = useAppStore((s) => s.setJobStatus);

  const { data } = useJob(jobId);

  useEffect(() => {
    if (!data) return;
    setJobStatus(data.status);
    if (data.status === 'done' && data.result) {
      setResult(data.result);
      setJobId(null);
    }
    if (data.status === 'failed' || data.status === 'cancelled') {
      setJobId(null);
    }
  }, [data, setResult, setJobId, setJobStatus]);
}
