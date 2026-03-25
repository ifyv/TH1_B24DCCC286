import React from 'react';
import { DiplomaList } from '../components/Diploma/DiplomaList';
import './Pages.css';

export const DiplomaManagement: React.FC = () => {
  return (
    <div className="page-container">
      <DiplomaList />
    </div>
  );
};