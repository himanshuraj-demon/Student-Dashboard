import ProtectedRoute from "../../../context/ProtectedRoute";

export default function ProtectedWorkspaceLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <ProtectedRoute>{children}</ProtectedRoute>;
}
