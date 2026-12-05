import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import type { RecordType } from "../types/RecordType";
import { RecordCard } from "../components/RecordCard";
import { authClient, BASE_URL } from "../lib/auth-client";

function StudyRecords() {
  const navigate = useNavigate();
  const [records, setRecords] = useState<RecordType[]>([]);
  const [title, setTitle] = useState("");
  const [time, setTime] = useState<number | "">("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  useEffect(() => {
    let active = true;
    const fetchData = async () => {
      try {
        const data = await fetch(`${BASE_URL}/records`, {
          credentials: "include",
        });
        if (!active) return;
        if (data.status === 401) {
          navigate("/login", { replace: true });
          return;
        }
        if (!data.ok) throw new Error("Failed to fetch records");
        const records = await data.json();
        if (active) setRecords(records);
      } catch {
        if (active) setError("学習記録の取得に失敗しました");
      }
    };
    fetchData();
    return () => {
      active = false;
    };
  }, [navigate]);

  const handleClick = async () => {
    if (title === "" || time === 0 || time === "") {
      setError("入力されていない項目があります");
    } else {
      setIsSubmitting(true);
      try {
        const response = await fetch(`${BASE_URL}/records`, {
          method: "POST",
          credentials: "include",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ title, time }),
        });
        if (response.status === 401) {
          navigate("/login", { replace: true });
          return;
        }
        if (!response.ok) throw new Error("Failed to create record");
        const record: RecordType = await response.json();
        setRecords((records) => [...records, record]);
        setTitle("");
        setTime(0);
        setError("");
      } catch {
        setError("登録に失敗しました");
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  const handleLogout = async () => {
    try {
      const { error } = await authClient.signOut();
      if (error) throw new Error("Failed to sign out");
      navigate("/login", { replace: true });
    } catch {
      setError("ログアウトに失敗しました");
    }
  };

  return (
    <div>
      <button onClick={handleLogout}>ログアウト</button>
      <div>
        <div style={{ display: "flex" }}>
          <p>学習内容</p>
          <input value={title} onChange={(e) => setTitle(e.target.value)} />
        </div>
        <div style={{ display: "flex" }}>
          <p>学習時間</p>
          <input
            type="number"
            value={time}
            onChange={(e) => {
              const value = e.target.value;
              setTime(value === "" ? "" : Number(value));
            }}
          />
          {error ? <p role="alert">{error}</p> : null}
        </div>
        <button onClick={handleClick} disabled={isSubmitting}>登録</button>
      </div>
      {records.map((record) => (
        <RecordCard key={record.id} title={record.title} time={record.time} />
      ))}
    </div>
  );
}

export default StudyRecords;
