import React from 'react';
import { getScoreStyles } from '../../utils';

interface ScoreCircleProps {
  score: number;
  label: string;
  sublabel: string;
}

const ScoreCircle: React.FC<ScoreCircleProps> = ({ score, label, sublabel }) => {
  const styles = getScoreStyles(score);

  return (
    <div className="flex items-center gap-3.5">
      <div
        className={`score-circle relative w-[68px] h-[68px] rounded-full flex items-center justify-center text-[22px] font-extrabold ${styles.bg} ${styles.text}`}
        style={{ '--gradient': styles.gradient } as React.CSSProperties}
      >
        {score}
      </div>
      <div className="flex flex-col gap-0.5">
        <div className="text-sm font-bold text-gray-900">{label}</div>
        <div className="text-[13px] text-gray-600 font-medium">{sublabel}</div>
      </div>
    </div>
  );
};

export default ScoreCircle;