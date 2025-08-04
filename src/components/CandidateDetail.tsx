import React, { useState } from 'react';
import { Candidate } from '../types';
import { ArrowLeft, Mail, User, Briefcase, Star, Save, Loader } from 'lucide-react';
import { GoogleSheetsService } from '../services/googleSheetsApi';

interface CandidateDetailProps {
  candidate: Candidate;
  onBack: () => void;
  onStatusUpdate: (candidateId: number, newStatus: 'OK' | 'NOK' | 'En cours') => void;
}

export const CandidateDetail: React.FC<CandidateDetailProps> = ({
  candidate,
  onBack,
  onStatusUpdate
}) => {
  const [currentStatus, setCurrentStatus] = useState(candidate.statut);
  const [isUpdating, setIsUpdating] = useState(false);
  const googleSheetsService = new GoogleSheetsService();

  const handleStatusChange = async (newStatus: 'OK' | 'NOK' | 'En cours') => {
    setIsUpdating(true);
    try {
      const success = await googleSheetsService.updateCandidateStatus(candidate.email, newStatus);
      if (success) {
        setCurrentStatus(newStatus);
        onStatusUpdate(candidate.id, newStatus);
      }
    } catch (error) {
      console.error('Erreur lors de la mise à jour:', error);
    } finally {
      setIsUpdating(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'OK': return 'bg-green-500 hover:bg-green-600';
      case 'NOK': return 'bg-red-500 hover:bg-red-600';
      case 'En cours': return 'bg-yellow-500 hover:bg-yellow-600';
      default: return 'bg-gray-500 hover:bg-gray-600';
    }
  };

  const scoreCategories = [
    { label: 'Expérience', value: candidate.scoreExperience, color: 'bg-blue-500' },
    { label: 'Compétence', value: candidate.scoreCompetence, color: 'bg-green-500' },
    { label: 'Réalisation', value: candidate.scoreRealisation, color: 'bg-purple-500' },
    { label: 'Formation', value: candidate.scoreFormation, color: 'bg-orange-500' }
  ];

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-lg shadow-md">
        {/* Header */}
        <div className="p-6 border-b border-gray-200">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-blue-600 hover:text-blue-800 mb-4 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Retour à la liste
          </button>
          
          <div className="flex flex-col md:flex-row md:items-center md:justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                {candidate.prenom} {candidate.nom}
              </h1>
              <p className="text-gray-600 flex items-center gap-2 mt-1">
                <Briefcase className="w-4 h-4" />
                {candidate.poste}
              </p>
            </div>
            <div className="mt-4 md:mt-0 flex items-center gap-4">
              <div className="flex items-center gap-2">
                <Star className="w-5 h-5 text-yellow-400" />
                <span className="text-xl font-bold text-gray-900">
                  {candidate.scoreGlobal.toFixed(1)}/10
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Left Column */}
            <div className="space-y-6">
              {/* Contact Info */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Informations contact</h3>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="flex items-center gap-2">
                    <Mail className="w-4 h-4 text-gray-600" />
                    <a href={`mailto:${candidate.email}`} className="text-blue-600 hover:underline">
                      {candidate.email}
                    </a>
                  </div>
                </div>
              </div>

              {/* Status Management */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Gestion du statut</h3>
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <span>Statut actuel:</span>
                    <span className={`px-2 py-1 rounded-full text-white text-xs ${getStatusColor(currentStatus).split(' ')[0]}`}>
                      {currentStatus}
                    </span>
                  </div>
                  <div className="flex gap-2">
                    {(['OK', 'NOK', 'En cours'] as const).map((status) => (
                      <button
                        key={status}
                        onClick={() => handleStatusChange(status)}
                        disabled={isUpdating || currentStatus === status}
                        className={`px-4 py-2 rounded-md text-white font-medium transition-colors disabled:opacity-50 flex items-center gap-2 ${
                          currentStatus === status ? getStatusColor(status) + ' opacity-50' : getStatusColor(status)
                        }`}
                      >
                        {isUpdating && currentStatus !== status ? (
                          <Loader className="w-4 h-4 animate-spin" />
                        ) : (
                          <Save className="w-4 h-4" />
                        )}
                        {status}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column */}
            <div className="space-y-6">
              {/* Detailed Scores */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Scores détaillés</h3>
                <div className="space-y-4">
                  {scoreCategories.map((category) => (
                    <div key={category.label}>
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-sm font-medium text-gray-700">{category.label}</span>
                        <span className="text-sm font-bold text-gray-900">{category.value.toFixed(1)}/10</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className={`h-2 rounded-full ${category.color}`}
                          style={{ width: `${(category.value / 10) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* AI Resume */}
          <div className="mt-8">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Résumé IA</h3>
            <div className="bg-blue-50 p-6 rounded-lg border-l-4 border-blue-400">
              <p className="text-gray-800 leading-relaxed">
                {candidate.resumeIA || 'Aucun résumé IA disponible pour ce candidat.'}
              </p>
            </div>
          </div>

          {/* Optional Email Button */}
          <div className="mt-6 pt-6 border-t border-gray-200">
            <button className="bg-blue-600 text-white px-6 py-3 rounded-md hover:bg-blue-700 transition-colors flex items-center gap-2">
              <Mail className="w-4 h-4" />
              Envoyer un email IA personnalisé
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};