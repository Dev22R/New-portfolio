import React, { useState } from "react";
import {
  Code,
  Terminal as TerminalIcon,
  Copy,
  Check,
  Server,
  Activity,
  Cpu
} from "lucide-react";

export default function CodeWorkspace() {
  const [activeTab, setActiveTab] = useState("controller");
  const [copied, setCopied] = useState(false);

  const tabs = [
    { id: "controller", name: "OrderController.js", index: "01", icon: Server },
    { id: "profile", name: "SystemSpec.json", index: "02", icon: Code },
    { id: "terminal", name: "Production.sh", index: "03", icon: TerminalIcon }
  ];

  const codeSnippets = {
    controller: `// API Gateway Controller — Order & Webhook Pipeline
import { Router } from "express";
import { verifyJwt, enforceRbac } from "./middleware/security.js";
import { OrderService } from "./services/order.service.js";

const router = Router();

router.post("/api/v1/orders/checkout",
  verifyJwt,
  enforceRbac(["client", "admin"]),
  async (req, res) => {
    const { items, paymentMethod } = req.body;
    
    // Atomic reservation & Razorpay order initialization
    const order = await OrderService.createAtomicOrder({
      userId: req.user.id,
      items,
      gateway: paymentMethod
    });

    return res.status(201).json({
      status: "SUCCESS",
      data: order,
      timestamp: Date.now()
    });
  }
);`,
    profile: `{
  "engineer": {
    "name": "Devendra Mukati",
    "role": "Full Stack Web Developer & MERN Architect",
    "location": "India [IST // UTC+5:30]",
    "coreStack": [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Redis",
      "Tailwind CSS"
    ],
    "principles": [
      "Stateless REST API Standards",
      "Strict JWT & RBAC Access Controls",
      "Clean Component Composition",
      "Sub-100ms API Response Envelopes"
    ],
    "availability": "Open for Full-Time Roles"
  }
}`,
    terminal: `$ node --max-old-space-size=2048 server.js

[18:14:02.102] INFO  (cluster-main): Starting 4 worker threads...
[18:14:02.241] OK    (db-service): MongoDB Atlas connection established [cluster-0]
[18:14:02.289] OK    (cache-service): Redis in-memory cache ready (port 6379)
[18:14:02.310] OK    (socket-gateway): Socket.IO & WebRTC signaling online
[18:14:02.340] READY (api-gateway): HTTP/2 server listening on 0.0.0.0:5000
[18:14:02.341] STATS Memory heap: 42.1MB | Active connections: 1,420`
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(codeSnippets[activeTab]);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative w-full max-w-xl mx-auto lg:max-w-none">
      {/* Outer Swiss Frame */}
      <div className="relative border-2 border-[var(--border-primary)] bg-[var(--code-workspace-bg)] text-[#E7E9EF] shadow-[var(--shadow-offset)]">
        {/* Header bar */}
        <div className="flex items-center justify-between px-4 py-2.5 bg-[var(--code-workspace-header)] border-b border-[var(--border-secondary)]">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5 font-mono text-xs text-[#E7E9EF]">
              <span className="w-2 h-2 rounded-full bg-[var(--highlight-lime)] animate-pulse" />
              <span className="font-semibold text-xs tracking-wider">DEV.WORKSPACE // RUNTIME</span>
            </div>
            <span className="hidden sm:inline font-mono text-[10px] text-[#A0A8B4] border-l border-[var(--border-secondary)] pl-2">
              NODE v20.12
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopy}
              className="flex items-center gap-1.5 px-2.5 py-1 font-mono text-[11px] bg-[var(--code-workspace-bg)] hover:bg-[var(--accent-primary)] text-[#E7E9EF] hover:text-white border border-[var(--border-secondary)] hover:border-[var(--accent-primary)] transition-colors cursor-pointer"
              title="Copy snippet"
            >
              {copied ? (
                <>
                  <Check className="w-3 h-3 text-[var(--highlight-lime)]" />
                  <span className="text-[var(--highlight-lime)]">COPIED</span>
                </>
              ) : (
                <>
                  <Copy className="w-3 h-3" />
                  <span>COPY</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center bg-[var(--code-workspace-header)] border-b border-[var(--border-secondary)] overflow-x-auto scrollbar-none">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-2.5 font-mono text-xs border-r border-[var(--border-secondary)] transition-colors cursor-pointer whitespace-nowrap ${
                  isActive
                    ? "bg-[var(--code-workspace-bg)] text-[#FFFFFF] font-bold border-t-2 border-t-[var(--accent-primary)]"
                    : "text-[#A0A8B4] hover:text-[#FFFFFF] hover:bg-[var(--code-workspace-header)]"
                }`}
              >
                <span className="text-[10px] text-[#A0A8B4]/60">[{tab.index}]</span>
                <Icon className="w-3.5 h-3.5 text-[var(--accent-primary)]" />
                <span>{tab.name}</span>
              </button>
            );
          })}
        </div>

        {/* Code Content */}
        <div className="p-4 sm:p-5 font-mono text-xs sm:text-[13px] leading-relaxed overflow-x-auto max-h-[360px] bg-[var(--code-workspace-bg)]">
          <pre className="text-[#E7E9EF]">
            <code>
              {codeSnippets[activeTab].split("\n").map((line, idx) => (
                <div key={idx} className="table-row">
                  <span className="table-cell pr-4 text-[#525B6A] select-none text-right w-6">
                    {idx + 1}
                  </span>
                  <span className="table-cell">
                    {line.startsWith("//") ? (
                      <span className="text-[#727D90] italic">{line}</span>
                    ) : line.startsWith("[") || line.startsWith(">") || line.startsWith("$") ? (
                      <span className="text-[var(--highlight-lime)] font-semibold">{line}</span>
                    ) : (
                      line
                        .replace(/import|from|const|async|await|return|function/g, (m) => `§k${m}§`)
                        .replace(/true|false|null/g, (m) => `§b${m}§`)
                        .split("§")
                        .map((part, i) => {
                          if (part.startsWith("k")) {
                            return <span key={i} className="text-[#38BDF8]">{part.slice(1)}</span>;
                          }
                          if (part.startsWith("b")) {
                            return <span key={i} className="text-[var(--highlight-lime)]">{part.slice(1)}</span>;
                          }
                          return part;
                        })
                    )}
                  </span>
                </div>
              ))}
            </code>
          </pre>
        </div>

        {/* System Bar */}
        <div className="px-4 py-2 bg-[var(--code-workspace-header)] border-t border-[var(--border-secondary)] flex items-center justify-between text-[11px] font-mono text-[#A0A8B4]">
          <div className="flex items-center gap-3">
            <span className="text-[var(--highlight-lime)]">● MONGODB READY</span>
            <span className="text-[#525B6A]">|</span>
            <span className="text-[var(--accent-primary)]">REST 200 OK</span>
          </div>
          <div className="hidden sm:flex items-center gap-2">
            <span>SOCKET.IO // ACTIVE</span>
          </div>
        </div>
      </div>
    </div>
  );
}
