import UsersTable from './components/UsersTable';
import AuditSection from './components/AuditSection';

export default function DashboardPage() {
  return (
    <main className="max-w-7xl mx-auto px-6 py-8">
      <h1 className="text-2xl font-bold mb-8">Dashboard</h1>
      <UsersTable />
      <AuditSection />
    </main>
  );
}
