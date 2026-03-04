import React from 'react';
import Skeleton from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';

const CampaignListSkeleton = () => {
  return (
    <div>
      <Skeleton height="100%" width="100%" />
    </div>
  );
};

export default CampaignListSkeleton;