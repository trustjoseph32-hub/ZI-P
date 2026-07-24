import React from 'react';

interface RolePreviewCardProps {
  title: string;
  description: string;
  icon?: React.ReactNode;
}

export const RolePreviewCard: React.FC<RolePreviewCardProps> = ({ title, description, icon }) => {
  return (
    <div className="p-8 rounded-2xl bg-zinc-900 border border-zinc-800 flex flex-col h-full">
      {icon && <div className="mb-6 text-emerald-500">{icon}</div>}
      <h3 className="text-xl font-medium text-zinc-50 mb-4">{title}</h3>
      <p className="text-zinc-400 text-sm leading-relaxed flex-grow">{description}</p>
    </div>
  );
};
