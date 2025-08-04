import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';
import { Candidate, FilterState } from './types';
import { GoogleSheetsService } from './services/googleSheetsApi';
import { CandidateTable } from './components/CandidateTable';
import { FilterPanel } from './components/FilterPanel';
import { Charts } from './components/Charts';
import { TopCandidates } from './components/TopCandidates';
import { CandidateDetail } from './components/CandidateDetail';
import { Users, RefreshCw, AlertCircle } from 'lucide-react';

const Dashboard: React.FC = () => {
  const [candidates, setCandidates] = useState<Candidate[]>([]);
  const [filteredCandidates, setFilteredCandidates] = useState<Candidate[]>([]);
  const [selectedCandidate, setSelectedCandidate] = useState<Candidate | null>(null);
  const [filters, setFilters] = useState<FilterState>({ poste: '', statut: '', scoreMin: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  const googleSheetsService = new GoogleSheetsService();

  const loadCandidates = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await googleSheetsService.fetchCandidates();
      setCandidates(data);
      setFilteredCandidates(data);
    } catch (err) {
      setError('Erreur lors du chargement des données. Utilisation des données de démonstration.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCandidates();
    // Auto-refresh every 30 seconds
    const interval = setInterval(loadCandidates, 30000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    let filtered = candidates;

    if (filters.poste) {
      filtered = filtered.filter(c => c.poste === filters.poste);
    }
    if (filters.statut) {
      filtered = filtered.filter(c => c.statut === filters.statut);
    }
    if (filters.scoreMin > 0) {
      filtered = filtered.filter(c => c.scoreGlobal >= filters.scoreMin);
    }

    setFilteredCandidates(filtered);
  }, [candidates, filters]);

  const handleViewCandidate = (candidate: Candidate) => {
    setSelectedCandidate(candidate);
    navigate('/candidate');
  };

  const handleBackToList = () => {
    setSelectedCandidate(null);
    navigate('/');
  };

  const handleStatusUpdate = (candidateId: number, newStatus: 'OK' | 'NOK' | 'En cours') => {
    setCandidates(prevCandidates =>
      prevCandidates.map(c =>
        c.id === candidateId ? { ...c, statut: newStatus } : c
      )
    );
  };

  const uniquePostes = Array.from(new Set(candidates.map(c => c.poste))).filter(Boolean);

  if (selectedCandidate) {
    return (
      <CandidateDetail
        candidate={selectedCandidate}
        onBack={handleBackToList}
        onStatusUpdate={handleStatusUpdate}
      />
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center gap-3">
              <Users className="w-8 h-8 text-blue-600" />
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Dashboard RH</h1>
                <p className="text-gray-600">Gestion des candidatures</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <button
                onClick={loadCandidates}
                disabled={loading}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors disabled:opacity-50"
              >
                <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
                Actualiser
              </button>
              <div className="text-sm text-gray-600">
                {candidates.length} candidat{candidates.length > 1 ? 's' : ''}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {error && (
          <div className="mb-6 bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded-md">
            <div className="flex">
              <AlertCircle className="w-5 h-5 text-yellow-400 mr-2" />
              <p className="text-yellow-800">{error}</p>
            </div>
          </div>
        )}

        {loading ? (
          <div className="flex justify-center items-center py-12">
            <RefreshCw className="w-8 h-8 animate-spin text-blue-600" />
            <span className="ml-2 text-gray-600">Chargement des données...</span>
          </div>
        ) : (
          <>
            <FilterPanel
              filters={filters}
              postes={uniquePostes}
              onFilterChange={setFilters}
            />

            <Charts candidates={filteredCandidates} />

            <TopCandidates
              candidates={filteredCandidates}
              onViewCandidate={handleViewCandidate}
            />

            <div className="mb-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                Liste des candidats ({filteredCandidates.length})
              </h2>
              <CandidateTable
                candidates={filteredCandidates}
                onViewCandidate={handleViewCandidate}
              />
            </div>
          </>
        )}
      </div>
    </div>
  );
};

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/candidate" element={<Dashboard />} />
      </Routes>
    </Router>
  );
}

export default App;