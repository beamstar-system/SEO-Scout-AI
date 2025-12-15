import React from 'react';
import { Lead } from '../types';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

interface LeadCardProps {
  lead: Lead;
  onGenerateOutreach: (lead: Lead) => void;
}

export const LeadCard: React.FC<LeadCardProps> = ({ lead, onGenerateOutreach }) => {
  // Data for the mini gauge chart
  const data = [
    { name: 'Score', value: lead.seoScore },
    { name: 'Gap', value: 100 - lead.seoScore },
  ];
  
  const getColor = (score: number) => {
    if (score >= 80) return '#22c55e'; // green
    if (score >= 50) return '#eab308'; // yellow
    return '#ef4444'; // red
  };

  const scoreColor = getColor(lead.seoScore);

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-md transition-shadow flex flex-col h-full">
      <div className="p-6 flex-1">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h3 className="text-lg font-bold text-slate-800 line-clamp-1" title={lead.name}>{lead.name}</h3>
            <a 
              href={lead.url !== "No Website" ? lead.url : "#"} 
              target="_blank" 
              rel="noreferrer"
              className={`text-sm ${lead.url === "No Website" ? "text-red-500 italic" : "text-indigo-600 hover:underline"}`}
            >
              {lead.url}
            </a>
            <p className="text-xs text-slate-500 mt-1 flex items-center">
              <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              {lead.location}
            </p>
          </div>
          <div className="relative w-16 h-16 flex-shrink-0">
             <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={data}
                    cx="50%"
                    cy="50%"
                    innerRadius={18}
                    outerRadius={25}
                    startAngle={90}
                    endAngle={-270}
                    dataKey="value"
                    stroke="none"
                  >
                    <Cell fill={scoreColor} />
                    <Cell fill="#f1f5f9" />
                  </Pie>
                </PieChart>
             </ResponsiveContainer>
             <div className="absolute inset-0 flex items-center justify-center">
               <span className="text-xs font-bold text-slate-700">{lead.seoScore}</span>
             </div>
          </div>
        </div>

        <div className="mb-4">
          <p className="text-sm text-slate-600 italic">"{lead.opportunitySummary}"</p>
        </div>

        <div className="flex flex-wrap gap-2 mb-4">
          {lead.painPoints.slice(0, 3).map((point, idx) => (
            <span key={idx} className="px-2 py-1 bg-slate-100 text-slate-600 text-xs rounded-md border border-slate-200">
              {point}
            </span>
          ))}
          {lead.painPoints.length > 3 && (
            <span className="px-2 py-1 bg-slate-100 text-slate-600 text-xs rounded-md border border-slate-200">
              +{lead.painPoints.length - 3} more
            </span>
          )}
        </div>
      </div>

      <div className="p-4 bg-slate-50 border-t border-slate-200">
        <button
          onClick={() => onGenerateOutreach(lead)}
          className="w-full py-2 px-4 bg-white border border-indigo-200 text-indigo-700 rounded-lg hover:bg-indigo-50 font-medium text-sm transition-colors flex items-center justify-center gap-2"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
          </svg>
          Generate Outreach
        </button>
      </div>
    </div>
  );
};