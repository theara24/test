'use client';

import React, { FC } from 'react';

interface WorksCardProps {
  title?: string;
  description?: string;
  variant?: 'default' | 'hover';
  index?: number; // to show card number
}

const WorksCard: FC<WorksCardProps> = ({
  title = 'PU Card 1',
  description = 'Description 1',
  variant = 'default',
  index = 1,
}) => {
  return (
    <div
      className={`
        w-[300px] h-[240px] rounded-[8px] overflow-hidden shadow-lg
        bg-white border border-gray-200
        flex flex-col justify-between items-center
        pt-[12px] pr-[50px] pb-[12px] pl-[50px]
        mt-[18px] ml-[9px]
      `}
    >
      {/* Number indicator */}
      <div
        className={`
          flex items-center justify-center w-18 h-18 rounded-lg my-[25px]
          bg-accent text-white
          text-hero-subtitle
        `}
      >
        {index}
      </div>

      {/* Content */}
      <div className="text-center">
        <h3 className="text-subheadings text-primary mb-2">{title}</h3>
        <p className="text-base text-discription-color">{description}</p>
      </div>
    </div>
  );
};

export default WorksCard;
