import React from 'react';

export const Tabs: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="tabs-container">{children}</div>
);