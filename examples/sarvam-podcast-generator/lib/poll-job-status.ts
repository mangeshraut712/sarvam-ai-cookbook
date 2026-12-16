export interface JobStatus<Result = unknown> {
  id: string;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  result?: Result;
  error?: string;
  createdAt: string;
  updatedAt: string;
}

export async function pollJobStatus<Result = unknown>(
  jobId: string,
  onStatusUpdate?: (status: JobStatus<Result>) => void,
  maxAttempts: number = 300,
  intervalMs: number = 3000
): Promise<JobStatus<Result>> {
  for (let attempt = 0; attempt < maxAttempts; attempt++) {
    const response = await fetch(`/api/job-status/${jobId}`);
    if (!response.ok) throw new Error(`Failed to check job status: ${response.statusText}`);

    const status: JobStatus<Result> = await response.json();
    onStatusUpdate?.(status);

    if (status.status === 'completed' || status.status === 'failed') {
      return status;
    }

    await new Promise(resolve => setTimeout(resolve, intervalMs));
  }

  throw new Error('Job polling timed out after maximum attempts');
}
