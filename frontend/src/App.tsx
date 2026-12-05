import { Navigate, Outlet, Route, Routes } from "react-router";
import { authClient } from "./lib/auth-client";
import AuthPage from "./pages/AuthPage";
import StudyRecords from "./pages/StudyRecords";
import "./App.css";

function RequireAuth() {
  const { data: session, isPending, error, refetch } = authClient.useSession();

  if (isPending) return <p>読み込み中...</p>;
  if (error) {
    return (
      <div>
        <p role="alert">ログイン状態の確認に失敗しました</p>
        <button onClick={() => refetch()}>再試行</button>
      </div>
    );
  }

  return session ? <Outlet /> : <Navigate to="/login" replace />;
}

function App() {
  return (
    <Routes>
      <Route path="/login" element={<AuthPage key="login" mode="login" />} />
      <Route path="/signup" element={<AuthPage key="signup" mode="signup" />} />
      <Route element={<RequireAuth />}>
        <Route path="/" element={<StudyRecords />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
