export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <style>{`.admin-root, .admin-root * { cursor: auto !important; }`}</style>
      <div className="admin-root">{children}</div>
    </>
  );
}
