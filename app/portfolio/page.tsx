"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { BarChart3Icon, TrendingUpIcon, CheckIcon, XIcon, AlertTriangleIcon } from "@/components/Icons";
import { formatTimestamp } from "@/lib/formatters";
import { formatCurrencyNoDecimals } from "@/lib/formatters";
import FallingStickers from "@/components/FallingStickers";

export default function PortfolioPage() {
  const router = useRouter();
  const [applications, setApplications] = useState<any[]>([]);
  const [lastUpdated, setLastUpdated] = useState<string>("");

  const sectors = ["Technology", "Manufacturing", "Retail", "Healthcare", "Construction", "Services"];
  const statuses = ["APPROVED", "APPROVED", "APPROVED", "REVIEW", "REJECTED"];

  useEffect(() => {
    // Generate synthetic portfolio data
    const generatedApps = Array.from({ length: 50 }, (_, i) => ({
      id: i + 1,
      company: `Company ${String.fromCharCode(65 + (i % 26))}${i}`,
      sector: sectors[Math.floor(Math.random() * sectors.length)],
      amount: Math.floor(Math.random() * 800000) + 100000,
      score: Math.floor(Math.random() * 40) + 60,
      status: statuses[Math.floor(Math.random() * statuses.length)],
      date: new Date(Date.now() - Math.random() * 90 * 24 * 60 * 60 * 1000).toLocaleDateString(),
    }));
    
    setApplications(generatedApps);
    setLastUpdated(formatTimestamp(new Date()));
  }, []);

  const stats = {
    total: applications.length,
    approved: applications.filter(a => a.status === "APPROVED").length,
    review: applications.filter(a => a.status === "REVIEW").length,
    rejected: applications.filter(a => a.status === "REJECTED").length,
    avgScore: applications.length > 0 ? Math.round(applications.reduce((sum, a) => sum + a.score, 0) / applications.length) : 0,
  };

  const sectorData = sectors.reduce((acc, sector) => {
    acc[sector] = applications.filter(a => a.sector === sector).length;
    return acc;
  }, {} as Record<string, number>);

  const approvalRate = stats.total > 0 ? Math.round((stats.approved / stats.total) * 100) : 0;

  return (
    <div className="min-h-screen bg-[#f5f5f5] py-10 px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-10 relative z-10">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-4xl font-bold text-[#1a1a1a] mb-2">
                Portfolio Dashboard
              </h2>
              <p className="text-lg text-ab-gray mb-2">
                AI-powered credit application analysis overview
              </p>
              <p className="text-sm text-gray-500">
                Last updated: {lastUpdated}
              </p>
            </div>
            <button
              onClick={() => router.push("/")}
              className="px-5 py-2.5 bg-white border border-[#e5e7eb] rounded-xl text-sm font-medium text-[#1a1a1a] hover:bg-[#f9fafb] transition-all duration-200 shadow-sm relative z-10"
            >
              New Application
            </button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
          <div className="bg-white border border-[#e5e7eb] rounded-2xl p-6 shadow-lg relative z-10">
            <div className="flex items-center gap-3 mb-2">
              <BarChart3Icon className="w-5 h-5 text-[#0052ff]" />
              <span className="text-sm text-gray-500">Total Applications</span>
            </div>
            <p className="text-3xl font-bold text-[#1a1a1a]">{stats.total}</p>
          </div>
          <div className="bg-white border border-[#e5e7eb] rounded-2xl p-6 shadow-lg relative z-10">
            <div className="flex items-center gap-3 mb-2">
              <CheckIcon className="w-5 h-5 text-green-600" />
              <span className="text-sm text-gray-500">Approved</span>
            </div>
            <p className="text-3xl font-bold text-green-600">{stats.approved}</p>
            <p className="text-xs text-gray-500 mt-1">{approvalRate}% approval rate</p>
          </div>
          <div className="bg-white border border-[#e5e7eb] rounded-2xl p-6 shadow-lg relative z-10">
            <div className="flex items-center gap-3 mb-2">
              <AlertTriangleIcon className="w-5 h-5 text-yellow-600" />
              <span className="text-sm text-gray-500">Under Review</span>
            </div>
            <p className="text-3xl font-bold text-yellow-600">{stats.review}</p>
          </div>
          <div className="bg-white border border-[#e5e7eb] rounded-2xl p-6 shadow-lg relative z-10">
            <div className="flex items-center gap-3 mb-2">
              <XIcon className="w-5 h-5 text-red-600" />
              <span className="text-sm text-gray-500">Rejected</span>
            </div>
            <p className="text-3xl font-bold text-red-600">{stats.rejected}</p>
          </div>
          <div className="bg-white border border-[#e5e7eb] rounded-2xl p-6 shadow-lg relative z-10">
            <div className="flex items-center gap-3 mb-2">
              <TrendingUpIcon className="w-5 h-5 text-[#0052ff]" />
              <span className="text-sm text-gray-500">Avg Score</span>
            </div>
            <p className="text-3xl font-bold text-[#1a1a1a]">{stats.avgScore}</p>
          </div>
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Approval Rate by Sector */}
          <div className="bg-white border border-[#e5e7eb] rounded-2xl p-6 shadow-lg relative z-10">
            <h3 className="text-lg font-semibold text-[#1a1a1a] mb-6">Applications by Sector</h3>
            <div className="space-y-4">
              {Object.entries(sectorData).map(([sector, count]) => {
                const percentage = stats.total > 0 ? (count / stats.total) * 100 : 0;
                return (
                  <div key={sector}>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-gray-600">{sector}</span>
                      <span className="text-[#1a1a1a] font-medium">{count}</span>
                    </div>
                    <div className="w-full bg-[#e5e7eb] rounded-full h-3">
                      <div
                        className="bg-gradient-to-r from-[#0052ff] to-[#003dc4] h-3 rounded-full transition-all duration-500"
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Risk Score Distribution */}
          <div className="bg-white border border-[#e5e7eb] rounded-2xl p-6 shadow-lg relative z-10">
            <h3 className="text-lg font-semibold text-[#1a1a1a] mb-6">Risk Score Distribution</h3>
            <div className="space-y-4">
              {[
                { range: "90-100", count: applications.filter(a => a.score >= 90).length, color: "bg-green-500" },
                { range: "80-89", count: applications.filter(a => a.score >= 80 && a.score < 90).length, color: "bg-green-400" },
                { range: "70-79", count: applications.filter(a => a.score >= 70 && a.score < 80).length, color: "bg-yellow-400" },
                { range: "60-69", count: applications.filter(a => a.score >= 60 && a.score < 70).length, color: "bg-orange-400" },
                { range: "50-59", count: applications.filter(a => a.score >= 50 && a.score < 60).length, color: "bg-red-400" },
              ].map((item) => (
                <div key={item.range}>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-gray-600">{item.range}</span>
                    <span className="text-[#1a1a1a] font-medium">{item.count}</span>
                  </div>
                  <div className="w-full bg-[#e5e7eb] rounded-full h-3">
                    <div
                      className={`${item.color} h-3 rounded-full transition-all duration-500`}
                      style={{ width: `${stats.total > 0 ? (item.count / stats.total) * 100 : 0}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Heatmap */}
        <div className="bg-white border border-[#e5e7eb] rounded-2xl p-6 shadow-lg mb-8">
          <h3 className="text-lg font-semibold text-[#1a1a1a] mb-6">Risk Heatmap by Sector & Status</h3>
          <div className="grid grid-cols-6 gap-2">
            <div />
            {["APPROVED", "REVIEW", "REJECTED"].map((status) => (
              <div key={status} className="text-center text-xs text-gray-500 font-medium">
                {status}
              </div>
            ))}
            {Object.keys(sectorData).map((sector) => (
              <div key={sector} className="contents">
                <div className="text-xs text-gray-600 font-medium py-2">
                  {sector}
                </div>
                {["APPROVED", "REVIEW", "REJECTED"].map((status) => {
                  const count = applications.filter(a => a.sector === sector && a.status === status).length;
                  const intensity = count > 0 ? Math.min(count * 20, 100) : 0;
                  const bgColor = status === "APPROVED" ? "green" : status === "REVIEW" ? "yellow" : "red";
                  return (
                    <div
                      key={`${sector}-${status}`}
                      className={`bg-${bgColor}-${intensity > 0 ? (intensity > 80 ? 600 : intensity > 50 ? 500 : 400) : 50} rounded-lg flex items-center justify-center text-xs font-medium text-white`}
                      style={{ minHeight: "48px" }}
                    >
                      {count > 0 ? count : "-"}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>

        {/* Recent Applications Table */}
        <div className="bg-white border border-[#e5e7eb] rounded-2xl p-6 shadow-lg">
          <h3 className="text-lg font-semibold text-[#1a1a1a] mb-6">Recent Applications</h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-[#e5e7eb]">
                  <th className="text-left text-xs text-gray-500 uppercase tracking-wide py-3 px-4">Company</th>
                  <th className="text-left text-xs text-gray-500 uppercase tracking-wide py-3 px-4">Sector</th>
                  <th className="text-left text-xs text-gray-500 uppercase tracking-wide py-3 px-4">Amount</th>
                  <th className="text-left text-xs text-gray-500 uppercase tracking-wide py-3 px-4">Score</th>
                  <th className="text-left text-xs text-gray-500 uppercase tracking-wide py-3 px-4">Status</th>
                  <th className="text-left text-xs text-gray-500 uppercase tracking-wide py-3 px-4">Date</th>
                </tr>
              </thead>
              <tbody>
                {applications.slice(0, 10).map((app) => (
                  <tr key={app.id} className="border-b border-[#e5e7eb] hover:bg-[#f9fafb] transition-colors">
                    <td className="py-3 px-4 text-sm text-[#1a1a1a] font-medium">{app.company}</td>
                    <td className="py-3 px-4 text-sm text-gray-500">{app.sector}</td>
                    <td className="py-3 px-4 text-sm text-[#1a1a1a]">{formatCurrencyNoDecimals(app.amount)}</td>
                    <td className="py-3 px-4 text-sm text-[#1a1a1a] font-medium">{app.score}/100</td>
                    <td className="py-3 px-4">
                      <span className={`text-xs px-3 py-1 rounded-full ${
                        app.status === "APPROVED" ? "bg-green-50 text-green-600 border border-green-200" :
                        app.status === "REVIEW" ? "bg-yellow-50 text-yellow-600 border border-yellow-200" :
                        "bg-red-50 text-red-600 border border-red-200"
                      }`}>
                        {app.status}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-sm text-gray-500">{app.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Falling Stickers */}
        <FallingStickers />
      </div>
    </div>
  );
}
