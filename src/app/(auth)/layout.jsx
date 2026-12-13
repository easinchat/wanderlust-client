export default function AuthLayout({ children }) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100 p-4">
      <div>{children}</div>
    </div>
  );
}
