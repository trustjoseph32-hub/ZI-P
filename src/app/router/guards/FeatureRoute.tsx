import React from 'react';
import { Navigate } from 'react-router-dom';
import { featureFlags } from '../../config/featureFlags';
import { appConfig } from '../../config/appConfig';

interface FeatureRouteProps {
  flag: keyof typeof featureFlags;
  children: React.ReactNode;
}

export const FeatureRoute: React.FC<FeatureRouteProps> = ({ flag, children }) => {
  const isEnabled = featureFlags[flag];
  if (!isEnabled && appConfig.environment !== 'demo') {
    return <Navigate to="/" replace />;
  }
  
  if (!isEnabled && appConfig.environment === 'demo') {
    return (
      <div className="flex flex-col items-center justify-center p-12 text-center border-2 border-dashed border-brand-border m-8 rounded-brand-md">
        <h3 className="text-h4 mb-2">Раздел отключен</h3>
        <p className="text-brand-text-secondary">Для доступа к этому разделу включите флаг <strong>{flag}</strong></p>
      </div>
    );
  }

  return <>{children}</>;
};
