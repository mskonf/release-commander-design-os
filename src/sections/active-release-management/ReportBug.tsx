import { CreateIssueModal } from './components/CreateIssueModal';
import { AppShell } from '@/shell/components/AppShell';

export default function ReportBugPreview() {
  const availableUsers = [
    { name: 'Sarah Miller', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah' },
    { name: 'Mike Thorne', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Mike' },
    { name: 'Alex Chen', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex' },
    { name: 'Jordan Doe', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Jordan' },
  ];

  const navigationItems = [
    { label: 'Overview', href: '/overview' },
    { label: 'Active Release', href: '/active-release', isActive: true },
    { label: 'Bug Backlog', href: '/bug-backlog' },
    { label: 'Releases', href: '/releases' },
  ];

  return (
    <AppShell
      navigationItems={navigationItems}
      user={{ name: 'Operator_01' }}
    >
      <div className="flex flex-col gap-6 blur-sm pointer-events-none opacity-40">
        <h1 className="text-3xl font-heading font-bold text-slate-100 uppercase">Active Release Management</h1>
        <div className="h-96 bg-slate-900/40 border border-slate-800 rounded-xl" />
      </div>

      <CreateIssueModal 
        availableUsers={availableUsers}
        onClose={() => console.log('Modal closed')}
        onCreate={(issue, discord) => console.log('Issue created:', issue, 'Discord sync:', discord)}
      />
    </AppShell>
  );
}
