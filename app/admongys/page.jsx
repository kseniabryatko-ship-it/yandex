"use client";

import { useState, useEffect } from "react";

export default function AdminPage() {
  const [authed, setAuthed] = useState(false);
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [visits, setVisits] = useState([]);
  const [loading, setLoading] = useState(false);

  async function handleLogin(e) {
    e.preventDefault();
    setError("");
    const res = await fetch("/api/admin-auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    if (res.ok) {
      setAuthed(true);
      loadVisits();
    } else {
      setError("Неверный пароль");
    }
  }

  async function loadVisits() {
    setLoading(true);
    const res = await fetch("/api/visits");
    if (res.ok) {
      const data = await res.json();
      setVisits(data.visits);
    }
    setLoading(false);
  }

  useEffect(() => {
    fetch("/api/visits").then((r) => {
      if (r.ok) {
        r.json().then((d) => {
          setVisits(d.visits);
          setAuthed(true);
        });
      }
    });
  }, []);

  function formatDate(iso) {
    try {
      return new Date(iso).toLocaleString("ru-RU", {
        day: "2-digit", month: "2-digit", year: "numeric",
        hour: "2-digit", minute: "2-digit", second: "2-digit",
      });
    } catch {
      return iso;
    }
  }

  if (!authed) {
    return (
      <div className="page">
        <div className="card">
          <h1 className="heading">Админ-панель</h1>
          <form onSubmit={handleLogin} className="form">
            <input
              type="password"
              placeholder="Пароль"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="input"
              autoFocus
            />
            {error && <p className="error">{error}</p>}
            <button type="submit" className="btn">Войти</button>
          </form>
        </div>
        <style jsx>{`
          .page {
            min-height: 100vh; background: #0f0f0f;
            display: flex; align-items: center; justify-content: center;
            font-family: "Segoe UI", sans-serif;
          }
          .card {
            background: #1a1a1a; border: 1px solid #2a2a2a;
            border-radius: 16px; padding: 40px 36px; width: 100%; max-width: 340px;
          }
          .heading { color: #fff; font-size: 20px; font-weight: 600; margin-bottom: 24px; text-align: center; }
          .form { display: flex; flex-direction: column; gap: 12px; }
          .input {
            background: #111; border: 1px solid #333; border-radius: 10px;
            padding: 12px 14px; color: #fff; font-size: 14px; outline: none; transition: border-color 0.2s;
          }
          .input:focus { border-color: #555; }
          .error { color: #ff5555; font-size: 13px; text-align: center; }
          .btn {
            background: #fff; color: #000; border: none; border-radius: 10px;
            padding: 12px; font-size: 14px; font-weight: 600; cursor: pointer; transition: opacity 0.2s;
          }
          .btn:hover { opacity: 0.85; }
        `}</style>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="header">
        <h1 className="heading">Посетители</h1>
        <button onClick={loadVisits} className="refresh">
          {loading ? "Загрузка..." : "↻ Обновить"}
        </button>
      </div>
      <div className="table-wrap">
        <table className="table">
          <thead>
            <tr><th>#</th><th>IP-адрес</th><th>Время</th><th>User-Agent</th></tr>
          </thead>
          <tbody>
            {visits.length === 0 && (
              <tr><td colSpan={4} className="empty">Визитов пока нет</td></tr>
            )}
            {visits.map((v, i) => (
              <tr key={i}>
                <td className="num">{i + 1}</td>
                <td className="ip">{v.ip}</td>
                <td className="time">{formatDate(v.time)}</td>
                <td className="ua" title={v.ua}>{v.ua}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <style jsx>{`
        .page { min-height: 100vh; background: #0f0f0f; font-family: "Segoe UI", sans-serif; padding: 32px 24px; }
        .header {
          display: flex; align-items: center; justify-content: space-between;
          margin-bottom: 24px; max-width: 1100px; margin-left: auto; margin-right: auto;
        }
        .heading { color: #fff; font-size: 22px; font-weight: 600; }
        .refresh {
          background: #1e1e1e; border: 1px solid #333; border-radius: 8px;
          color: #aaa; padding: 8px 16px; font-size: 13px; cursor: pointer; transition: color 0.2s, border-color 0.2s;
        }
        .refresh:hover { color: #fff; border-color: #555; }
        .table-wrap { max-width: 1100px; margin: 0 auto; overflow-x: auto; border-radius: 12px; border: 1px solid #222; }
        .table { width: 100%; border-collapse: collapse; font-size: 13px; }
        .table th {
          background: #161616; color: #666; font-weight: 500;
          text-align: left; padding: 12px 16px; border-bottom: 1px solid #222; white-space: nowrap;
        }
        .table td { padding: 11px 16px; border-bottom: 1px solid #1a1a1a; color: #ccc; vertical-align: top; }
        .table tr:last-child td { border-bottom: none; }
        .table tr:hover td { background: #141414; }
        .num { color: #444 !important; width: 40px; }
        .ip { color: #7eb8f7 !important; font-family: monospace; white-space: nowrap; }
        .time { white-space: nowrap; color: #aaa !important; }
        .ua { color: #555 !important; font-size: 11px; max-width: 400px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
        .empty { text-align: center; color: #444 !important; padding: 40px !important; }
      `}</style>
    </div>
  );
}
