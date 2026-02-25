"use client";
import React from 'react';

export const BrutalCard = ({ title, children, color = "bg-white" }: { title: string, children: React.ReactNode, color?: string }) => (
  <div className={`border-4 border-black ${color} p-6 mb-10 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] transition-transform hover:-translate-y-1 hover:shadow-[12px_12px_0px_0px_rgba(0,0,0,1)]`}>
    <h2 className="text-2xl font-black uppercase border-b-4 border-black pb-2 mb-4 tracking-tight">{title}</h2>
    {children}
  </div>
);

export const BrutalBadge = ({ text, color = "bg-yellow-300" }: { text: string, color?: string }) => (
  <span className={`inline-block border-2 border-black ${color} px-3 py-1 font-bold text-sm shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] mr-2 mb-2`}>
    {text}
  </span>
);

export const CodeBlock = ({ code, language, shadowColor = "shadow-[6px_6px_0px_0px_#FF00FF]" }: { code: string, language: string, shadowColor?: string }) => (
  <div className={`relative border-4 border-black bg-gray-900 mt-4 mb-6 ${shadowColor}`}>
    <div className="flex justify-between items-center border-b-4 border-black bg-gray-100 px-4 py-1">
      <span className="font-black text-sm uppercase">{language}</span>
      <div className="flex gap-2">
        <div className="w-3 h-3 rounded-full border-2 border-black bg-red-500"></div>
        <div className="w-3 h-3 rounded-full border-2 border-black bg-yellow-400"></div>
        <div className="w-3 h-3 rounded-full border-2 border-black bg-green-500"></div>
      </div>
    </div>
    <pre className="p-4 overflow-x-auto text-green-400 font-mono text-sm leading-relaxed">
      <code>{code}</code>
    </pre>
  </div>
);

// NOVO COMPONENTE: Para os comentários de CTO
export const InsightBlock = ({ title, children }: { title: string, children: React.ReactNode }) => (
  <div className="border-l-8 border-black bg-[#E5E5E5] p-4 my-6 shadow-[4px_4px_0px_0px_#000]">
    <h4 className="font-black text-lg uppercase mb-1 flex items-center gap-2">🧠 CTO Insight: {title}</h4>
    <p className="text-gray-800 font-medium">{children}</p>
  </div>
);