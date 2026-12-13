import React from 'react';
import './WorkPermit.css';
import { getWorkPermit } from '../queries/getWorkPermit';
import { useDatoCMSData } from '../hooks/useDatoCMSData';
const WorkPermit: React.FC = () => {
  const { data: workPermitData, error, loading } = useDatoCMSData(getWorkPermit);
  if (loading) return <div>Loading...</div>;
  if (error) return <div role="alert">Could not load work-permit information: {error}</div>;
  if (!workPermitData) return <div>Add work-permit information in DatoCMS.</div>;

  return (
    <div className="work-permit-container">
      <div className="work-permit-card">
        <h2 className="work-permit-headline">🎓 Work Permit</h2>
        <p className="work-permit-summary">{workPermitData.summary}</p>
        <p className="additional-info">{workPermitData.additionalInfo}</p>
      </div>
    </div>
  );
};

export default WorkPermit;
