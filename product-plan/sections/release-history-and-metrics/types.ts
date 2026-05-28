export type ReleaseStatus = 'Active' | 'Completed' | 'Rolled Back' | 'In Testing';

export interface ReleaseRecord {
  version: string;
  status: ReleaseStatus;
  releaseDate: string;
  issueCount: number;
}

export interface TrendPoint {
  release: string;
  hours?: number;
  count?: number;
}

export interface ReleaseHistoryAndMetricsProps {
  metrics: {
    releasesCompleted: number;
    avgCycleTime: string;
    successRate: string;
    rollbacks: number;
  };
  releases: ReleaseRecord[];
  trends: {
    blockerResolutionTime: TrendPoint[];
    bugsPerSprint: TrendPoint[];
  };
  
  /**
   * Callback to create a new release.
   */
  onCreateRelease?: (version: string, notes: string) => void;
  
  /**
   * Callback to view the detailed issue list for a release.
   */
  onViewDetails?: (version: string) => void;
  
  /**
   * Callback to set a release as the currently Active one.
   */
  onSetActive?: (version: string) => void;
  
  /**
   * Callback to mark a release as successfully completed.
   */
  onMarkCompleted?: (version: string) => void;
  
  /**
   * Callback for version-based search.
   */
  onSearch?: (version: string) => void;
  
  /**
   * Callback for status filtering.
   */
  onStatusFilter?: (status: ReleaseStatus | 'All') => void;
}
