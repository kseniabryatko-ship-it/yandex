"use client";

import { useEffect } from "react";

export default function YandexIDLoading() {
  useEffect(() => {
    fetch("/api/log-visit", { method: "POST" }).catch(() => {});
  }, []);

  return (
    <div className="page">
      <Lines />
      <div className="card">
        <div className="logo">
          Яндекс <span className="logo-badge">ID</span>
        </div>
        <div className="title">Войдите с ID</div>
        <div className="loading-container">
          <div className="spinner" />
          <div className="dots">
            <div className="dot" style={{ animationDelay: "0s" }} />
            <div className="dot" style={{ animationDelay: "0.2s" }} />
            <div className="dot" style={{ animationDelay: "0.4s" }} />
          </div>
          <div className="bar-track">
            <div className="bar-fill" />
          </div>
          <p className="loading-text">Загрузка...</p>
        </div>
      </div>

      <footer className="footer">
        <span>Используйте режим инкогнито на чужом компьютере</span>
        <span>
          Ru &nbsp;&nbsp;
          <a href="#">Справка и поддержка</a>
          &nbsp;&nbsp; © 2001–2026, Яндекс
        </span>
      </footer>

      <style jsx>{`
        * { margin: 0; padding: 0; box-sizing: border-box; }
        .page {
          min-height: 100vh;
          background: #2a2420;
          background-image:
            radial-gradient(ellipse at 20% 50%, rgba(180,100,40,0.15) 0%, transparent 60%),
            radial-gradient(ellipse at 80% 50%, rgba(120,60,20,0.12) 0%, transparent 60%);
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 20px;
          position: relative;
          overflow: hidden;
          font-family: "Segoe UI", sans-serif;
        }
        .card {
          background: #1c1c1c;
          border-radius: 20px;
          padding: 36px 32px 28px;
          width: 100%;
          max-width: 360px;
          display: flex;
          flex-direction: column;
          align-items: center;
          position: relative;
          z-index: 1;
        }
        .logo {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 20px;
          font-weight: 600;
          color: #fff;
          margin-bottom: 20px;
        }
        .logo-badge {
          background: #ff0000;
          color: #fff;
          font-size: 11px;
          font-weight: 700;
          padding: 2px 6px;
          border-radius: 6px;
          letter-spacing: 0.5px;
        }
        .title {
          color: #fff;
          font-size: 18px;
          font-weight: 600;
          margin-bottom: 22px;
        }
        .loading-container {
          width: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 20px;
          padding: 20px 0 8px;
        }
        .spinner {
          width: 52px;
          height: 52px;
          border: 3px solid rgba(255,255,255,0.1);
          border-top: 3px solid rgba(255,255,255,0.85);
          border-radius: 50%;
          animation: spin 0.9s linear infinite;
        }
        @keyframes spin { to { transform: rotate(360deg); } }
        .dots { display: flex; gap: 8px; align-items: center; }
        .dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: rgba(255,255,255,0.3);
          animation: pulse 1.4s ease-in-out infinite;
        }
        @keyframes pulse {
          0%,80%,100% { background: rgba(255,255,255,0.2); transform: scale(1); }
          40% { background: rgba(255,255,255,0.8); transform: scale(1.3); }
        }
        .bar-track {
          width: 100%;
          height: 2px;
          background: rgba(255,255,255,0.08);
          border-radius: 2px;
          overflow: hidden;
        }
        .bar-fill {
          height: 100%;
          width: 30%;
          background: rgba(255,255,255,0.6);
          border-radius: 2px;
          animation: slide 1.6s ease-in-out infinite;
        }
        @keyframes slide {
          0% { transform: translateX(-100%); opacity: 0.3; }
          40% { opacity: 1; }
          100% { transform: translateX(400%); opacity: 0.3; }
        }
        .loading-text {
          color: rgba(255,255,255,0.45);
          font-size: 13px;
          letter-spacing: 0.3px;
        }
        .footer {
          position: absolute;
          bottom: 16px;
          left: 0;
          right: 0;
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 0 24px;
          font-size: 12px;
          color: rgba(255,255,255,0.3);
        }
        .footer a { color: rgba(255,255,255,0.3); text-decoration: none; }
        .footer a:hover { color: rgba(255,255,255,0.6); }
      `}</style>
    </div>
  );
}

function Lines() {
  return (
    <svg
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.3, pointerEvents: "none" }}
      viewBox="0 0 1440 820"
      preserveAspectRatio="xMidYMid slice"
      xmlns="http://www.w3.org/2000/svg"
    >
      <line x1="200" y1="0" x2="800" y2="820" stroke="#c87020" strokeWidth="1.2" />
      <line x1="400" y1="0" x2="1000" y2="820" stroke="#a05010" strokeWidth="0.8" />
      <line x1="600" y1="0" x2="1200" y2="820" stroke="#c87020" strokeWidth="1" />
      <line x1="1240" y1="0" x2="640" y2="820" stroke="#d08030" strokeWidth="1.2" />
      <line x1="1040" y1="0" x2="440" y2="820" stroke="#a06020" strokeWidth="0.8" />
      <line x1="900" y1="0" x2="300" y2="820" stroke="#c87020" strokeWidth="1" />
    </svg>
  );
}
