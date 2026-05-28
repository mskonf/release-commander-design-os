import { useState } from 'react';
import data from '@/../product/sections/active-release-management/data.json';
import { IssueDashboard, IssueDetail, CreateIssueModal } from './components';
import type { Issue, IssueStatus } from '@/../product/sections/active-release-management/types';

export default function ActiveReleaseManagementPreview() {
  const [selectedIssueId, setSelectedIssueId] = useState<string | null>(null);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const selectedIssue = data.issues.find(i => i.id === selectedIssueId) as Issue | undefined;

  return (
    <div className="relative h-full">
      {/* Dashboard View */}
      <div className={`${selectedIssueId || isCreateModalOpen ? 'opacity-20 pointer-events-none blur-sm' : ''} transition-all duration-300`}>
        <IssueDashboard
          stats={data.stats}
          issues={data.issues as any}
          activities={data.activities as any}
          onStatusChange={(id, status) => console.log(`Status changed for ${id}: ${status}`)}
          onAssign={(id, userId) => console.log(`Assigned ${id} to ${userId}`)}
          onCreateJiraTicket={(id) => console.log(`Creating JIRA ticket for ${id}`)}
          onPushToDiscord={(id) => console.log(`Pushing ${id} to Discord`)}
          onSearch={(query) => console.log(`Searching for: ${query}`)}
          onIssueSelect={(id) => setSelectedIssueId(id)}
          onReportBug={() => setIsCreateModalOpen(true)}
        />
      </div>

      {/* Create Issue Modal */}
      {isCreateModalOpen && (
        <CreateIssueModal 
          availableUsers={[
            { name: 'Sarah Miller', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah' },
            { name: 'Mike Thorne', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Mike' },
            { name: 'Alex Chen', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex' },
            { name: 'Jordan Doe', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Jordan' },
          ]}
          onClose={() => setIsCreateModalOpen(false)}
          onCreate={(issue, discord) => {
            console.log('Creating new issue:', issue, 'Push to Discord:', discord);
            setIsCreateModalOpen(false);
          }}
        />
      )}

      {/* Detail Overlay */}
      {selectedIssueId && selectedIssue && (
        <div className="absolute inset-0 z-50 flex items-center justify-center p-4 lg:p-12 bg-slate-950/40 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="w-full max-w-6xl h-full shadow-2xl">
            <IssueDetail
              issue={selectedIssue}
              activities={data.activities as any}
              onClose={() => setSelectedIssueId(null)}
              onStatusChange={(id, status) => console.log(`Detail update - Status for ${id}: ${status}`)}
              onAssign={(id, userId) => console.log(`Detail update - Assigned ${id} to ${userId}`)}
              onCreateJiraTicket={(id) => console.log(`Detail update - JIRA ticket for ${id}`)}
              onPushToDiscord={(id) => console.log(`Detail update - Discord push for ${id}`)}
            />
          </div>
        </div>
      )}

      {/* Logic to simulate opening the first issue if none selected (for preview visibility) */}
      {!selectedIssueId && !isCreateModalOpen && (
        <button 
          onClick={() => setSelectedIssueId(data.issues[0].id)}
          className="fixed bottom-8 right-8 bg-cyan-500/20 hover:bg-cyan-500/40 border border-cyan-500/30 text-cyan-400 px-4 py-2 rounded-full text-[10px] font-heading font-bold uppercase tracking-widest transition-all z-10"
        >
          Preview Detail View
        </button>
      )}
    </div>
  );
}
