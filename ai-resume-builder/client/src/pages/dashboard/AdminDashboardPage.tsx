import { useEffect, useState } from "react";
import { Users, FileText, Mail, Activity, Trash2, ShieldCheck } from "lucide-react";
import { Card, Skeleton } from "../../components/ui/Card";
import { Button } from "../../components/ui/Button";
import { Input } from "../../components/ui/Input";
import { adminService, AdminStats, ActivityLogEntry } from "../../services/adminService";
import { User } from "../../types";
import { useAuth } from "../../context/AuthContext";

export default function AdminDashboardPage() {
  const { user: currentUser } = useAuth();
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [users, setUsers] = useState<User[]>([]);
  const [logs, setLogs] = useState<ActivityLogEntry[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [forbidden, setForbidden] = useState(false);

  const load = () => {
    setLoading(true);
    Promise.all([adminService.getStats(), adminService.listUsers({ search }), adminService.listActivity()])
      .then(([s, u, l]) => {
        setStats(s);
        setUsers(u.users);
        setLogs(l.logs);
      })
      .catch((err) => {
        if (err?.response?.status === 403) setForbidden(true);
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    const t = setTimeout(load, 300);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search]);

  const toggleRole = async (u: User) => {
    const newRole = u.role === "admin" ? "user" : "admin";
    const updated = await adminService.updateUserRole(u.id, newRole);
    setUsers((prev) => prev.map((x) => (x.id === u.id ? updated : x)));
  };

  const removeUser = async (u: User) => {
    if (!confirm(`Delete ${u.fullName}'s account and all their data? This can't be undone.`)) return;
    await adminService.deleteUser(u.id);
    setUsers((prev) => prev.filter((x) => x.id !== u.id));
  };

  if (forbidden) {
    return (
      <Card className="py-16 text-center text-sm text-slate-500 dark:text-slate-400">
        You need admin access to view this page.
      </Card>
    );
  }

  const statCards = [
    { label: "Total Users", value: stats?.totalUsers, icon: Users },
    { label: "Resumes Generated", value: stats?.totalResumes, icon: FileText },
    { label: "Cover Letters Generated", value: stats?.totalCoverLetters, icon: Mail },
    { label: "AI Requests (24h)", value: stats?.aiRequests24h, icon: Activity },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Admin Dashboard</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">Platform-wide usage and activity overview.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {statCards.map(({ label, value, icon: Icon }) => (
          <Card key={label} className="flex items-center gap-4">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-50 text-primary dark:bg-primary/10">
              <Icon className="h-5 w-5" />
            </div>
            <div>
              <p className="text-2xl font-bold text-slate-900 dark:text-white">{loading ? "—" : value ?? 0}</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">{label}</p>
            </div>
          </Card>
        ))}
      </div>

      <Card>
        <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="font-semibold text-slate-900 dark:text-white">Users</h2>
          <Input placeholder="Search users..." value={search} onChange={(e) => setSearch(e.target.value)} className="sm:w-64" />
        </div>
        {loading ? (
          <div className="space-y-2">{Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} className="h-10 w-full" />)}</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-xs uppercase text-slate-500 dark:border-slate-800 dark:text-slate-400">
                  <th className="py-2 pr-4">Name</th>
                  <th className="py-2 pr-4">Email</th>
                  <th className="py-2 pr-4">Role</th>
                  <th className="py-2 pr-4">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {users.map((u) => (
                  <tr key={u.id}>
                    <td className="py-2.5 pr-4 font-medium text-slate-800 dark:text-slate-100">{u.fullName}</td>
                    <td className="py-2.5 pr-4 text-slate-500 dark:text-slate-400">{u.email}</td>
                    <td className="py-2.5 pr-4">
                      <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${u.role === "admin" ? "bg-primary-50 text-primary dark:bg-primary/10" : "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300"}`}>
                        {u.role}
                      </span>
                    </td>
                    <td className="py-2.5 pr-4">
                      <div className="flex gap-2">
                        <Button variant="secondary" onClick={() => toggleRole(u)} className="px-2.5 py-1 text-xs">
                          <ShieldCheck className="h-3.5 w-3.5" /> {u.role === "admin" ? "Revoke Admin" : "Make Admin"}
                        </Button>
                        {u.id !== currentUser?.id && (
                          <Button variant="danger" onClick={() => removeUser(u)} className="px-2.5 py-1 text-xs">
                            <Trash2 className="h-3.5 w-3.5" />
                          </Button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      <Card>
        <h2 className="mb-4 font-semibold text-slate-900 dark:text-white">Recent Activity</h2>
        {loading ? (
          <div className="space-y-2">{Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} className="h-8 w-full" />)}</div>
        ) : logs.length === 0 ? (
          <p className="text-sm text-slate-500 dark:text-slate-400">No activity recorded yet.</p>
        ) : (
          <ul className="divide-y divide-slate-100 text-sm dark:divide-slate-800">
            {logs.map((l) => (
              <li key={l._id} className="flex items-center justify-between py-2.5">
                <span className="text-slate-700 dark:text-slate-300">
                  <span className="font-medium">{l.user?.fullName || "Unknown user"}</span> — {l.action}
                </span>
                <span className="text-xs text-slate-400">{new Date(l.createdAt).toLocaleString()}</span>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </div>
  );
}
