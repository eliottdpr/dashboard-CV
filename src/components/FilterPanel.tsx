import React from 'react';
import { FilterState } from '../types';
import { Filter } from 'lucide-react';

interface FilterPanelProps {
  filters: FilterState;
  postes: string[];
  onFilterChange: (filters: FilterState) => void;
}

export const FilterPanel: React.FC<FilterPanelProps> = ({
  filters,
  postes,
  onFilterChange
}) => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md mb-6">
      <div className="flex items-center gap-2 mb-4">
        <Filter className="w-5 h-5 text-gray-600" />
        <h3 className="text-lg font-semibold text-gray-900">Filtres</h3>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Poste
          </label>
          <select
            value={filters.poste}
            onChange={(e) => onFilterChange({ ...filters, poste: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="">Tous les postes</option>
            {postes.map(poste => (
              <option key={poste} value={poste}>{poste}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Statut
          </label>
          <select
            value={filters.statut}
            onChange={(e) => onFilterChange({ ...filters, statut: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="">Tous les statuts</option>
            <option value="OK">OK</option>
            <option value="NOK">NOK</option>
            <option value="En cours">En cours</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Score minimum
          </label>
          <input
            type="number"
            min="0"
            max="10"
            step="0.1"
            value={filters.scoreMin}
            onChange={(e) => onFilterChange({ ...filters, scoreMin: parseFloat(e.target.value) || 0 })}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>

        <div className="flex items-end">
          <button
            onClick={() => onFilterChange({ poste: '', statut: '', scoreMin: 0 })}
            className="w-full px-4 py-2 bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200 transition-colors"
          >
            Réinitialiser
          </button>
        </div>
      </div>
    </div>
  );
};