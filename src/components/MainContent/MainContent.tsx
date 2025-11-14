import React from 'react';
import type { Analysis } from '../../types';
import { sampleMetrics, sampleIssues } from '../../data';
import ScoreCircle from './ScoreCircle';
import MetricCard from './MetricCard';
import Section from './Section';

interface MainContentProps {
  analysis: Analysis | undefined;
}

const MainContent: React.FC<MainContentProps> = ({ analysis }) => {
  if (!analysis) {
    return (
      <div className="flex-1 flex items-center justify-center bg-gray-50">
        <div className="text-center text-gray-500 p-12">
          <div className="text-6xl mb-6 opacity-30">⚡</div>
          <div className="text-xl font-semibold text-gray-900 mb-2">
            No Analysis Selected
          </div>
          <div className="text-sm">Enter a URL and run an analysis to get started</div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-gray-50">
      <div className="px-10 py-8 bg-white border-b border-gray-200">
        <div className="text-sm text-gray-600 mb-2 flex items-center gap-2">
          <span>Analyzing:</span>
          <span className="bg-gray-100 px-2.5 py-1 rounded font-mono text-[13px]">
            {analysis.fullUrl}
          </span>
        </div>
        <h1 className="text-[28px] font-extrabold text-gray-900 mb-5">
          {analysis.title}
        </h1>

        <div className="flex gap-7">
          <ScoreCircle
            score={analysis.scores.overall}
            label="Overall Score"
            sublabel="Needs Improvement"
          />
          <ScoreCircle
            score={analysis.scores.performance}
            label="Performance"
            sublabel="Poor"
          />
          <ScoreCircle score={analysis.scores.seo} label="SEO" sublabel="Good" />
          <ScoreCircle
            score={analysis.scores.accessibility}
            label="Accessibility"
            sublabel="Very Good"
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-10 py-8">
        <div className="grid grid-cols-4 gap-5 mb-8">
          {sampleMetrics.map((metric, index) => (
            <MetricCard key={index} metric={metric} />
          ))}
        </div>

        <Section
          title="Performance Issues"
          subtitle="4 issues found requiring attention"
          icon="⚡"
          score={analysis.scores.performance}
          issues={sampleIssues.performance}
          iconBg="bg-gradient-to-br from-indigo-500 to-purple-600"
        />

        <Section
          title="SEO Optimization"
          subtitle="3 opportunities to improve search visibility"
          icon="🔍"
          score={analysis.scores.seo}
          issues={sampleIssues.seo}
          iconBg="bg-gradient-to-br from-green-500 to-green-600"
        />

        <Section
          title="Accessibility"
          subtitle="2 issues affecting user experience"
          icon="♿"
          score={analysis.scores.accessibility}
          issues={sampleIssues.accessibility}
          iconBg="bg-gradient-to-br from-orange-500 to-orange-600"
        />

        <Section
          title="Best Practices"
          subtitle="General web development standards"
          icon="✓"
          score={82}
          issues={sampleIssues.bestPractices}
          iconBg="bg-gradient-to-br from-blue-500 to-blue-600"
        />
      </div>
    </div>
  );
};

export default MainContent;