import React from 'react';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Candidate } from '../types';

interface ChartsProps {
  candidates: Candidate[];
}

export const Charts: React.FC<ChartsProps> = ({ candidates }) => {
  // Data for status distribution
  const statusData = [
    { name: 'OK', value: candidates.filter(c => c.statut === 'OK').length, color: '#10B981' },
    { name: 'NOK', value: candidates.filter(c => c.statut === 'NOK').length, color: '#EF4444' },
    { name: 'En cours', value: candidates.filter(c => c.statut === 'En cours').length, color: '#F59E0B' }
  ].filter(item => item.value > 0);

  // Data for average scores
  const avgScores = [
    { name: 'Expérience', score: candidates.reduce((sum, c) => sum + c.scoreExperience, 0) / candidates.length },
    { name: 'Compétence', score: candidates.reduce((sum, c) => sum + c.scoreCompetence, 0) / candidates.length },
    { name: 'Réalisation', score: candidates.reduce((sum, c) => sum + c.scoreRealisation, 0) / candidates.length },
    { name: 'Formation', score: candidates.reduce((sum, c) => sum + c.scoreFormation, 0) / candidates.length }
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Répartition des statuts</h3>
        <ResponsiveContainer width="100%" height={250}>
          <PieChart>
            <Pie
              data={statusData}
              cx="50%"
              cy="50%"
              outerRadius={80}
              dataKey="value"
              label={({ name, value }) => `${name}: ${value}`}
            >
              {statusData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>

      <div className="bg-white p-6 rounded-lg shadow-md">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Scores moyens par critère</h3>
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={avgScores}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis domain={[0, 10]} />
            <Tooltip formatter={(value: number) => [value.toFixed(1), 'Score']} />
            <Bar dataKey="score" fill="#3B82F6" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};