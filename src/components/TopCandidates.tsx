import React from 'react';
import { Candidate } from '../types';
import { Trophy, Star } from 'lucide-react';

interface TopCandidatesProps {
  candidates: Candidate[];
  onViewCandidate: (candidate: Candidate) => void;
}

export const TopCandidates: React.FC<TopCandidatesProps> = ({
  candidates,
  onViewCandidate
}) => {
  const topCandidates = [...candidates]
    .sort((a, b) => b.scoreGlobal - a.scoreGlobal)
    .slice(0, 10);

  const getRankIcon = (index: number) => {
    if (index === 0) return '🥇';
    if (index === 1) return '🥈';
    if (index === 2) return '🥉';
    return `${index + 1}`;
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-6">
      <div className="flex items-center gap-2 mb-4">
        <Trophy className="w-5 h-5 text-yellow-500" />
        <h3 className="text-lg font-semibold text-gray-900">Top 10 des meilleurs candidats</h3>
      </div>
      
      <div className="space-y-3">
        {topCandidates.map((candidate, index) => (
          <div
            key={candidate.id}
            className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
            onClick={() => onViewCandidate(candidate)}
          >
            <div className="flex items-center gap-3">
              <div className="text-lg font-bold text-gray-600 w-8 text-center">
                {getRankIcon(index)}
              </div>
              <div>
                <div className="font-medium text-gray-900">
                  {candidate.prenom} {candidate.nom}
                </div>
                <div className="text-sm text-gray-500">{candidate.poste}</div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Star className="w-4 h-4 text-yellow-400" />
              <span className="font-semibold text-gray-900">
                {candidate.scoreGlobal.toFixed(1)}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};