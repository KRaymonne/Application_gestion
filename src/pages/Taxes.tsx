import React, { useState, useMemo } from 'react';
import { 
  Plus, 
  Download,
  X,
  Save,
  Trash2,
  Edit,
  TrendingUp,
  FileText,
  Calendar,
  AlertCircle,
  CheckCircle,
  Clock,
  BarChart3,
  Landmark,
  Receipt,
  FileDown,
  PieChart,
  DollarSign,
  CalendarDays,
  Search
} from 'lucide-react';

// Données initiales des taxes
const initialTaxes = [
  { id: 'tax-1', type: 'Patentes, licences et taxes annexes', amount: 850000, dueDate: '31/12/2024', status: 'À payer' },
  { id: 'tax-2', type: 'Taxes sur appointements et salaires', amount: 1200000, dueDate: '15/01/2025', status: 'À payer' },
  { id: 'tax-3', type: 'Autres impôts et taxes directs', amount: 750000, dueDate: '28/02/2025', status: 'À payer' },
  { id: 'tax-4', type: 'DROITS D\'ENREGISTREMENT', amount: 450000, dueDate: '15/03/2025', status: 'À payer' },
  { id: 'tax-5', type: 'SOLDE DSF ', amount: 1200000, status: 'Soldé', dueDate: '-' },
  { id: 'tax-6', type: 'Acompte IR', amount: 1200000, status: 'Soldé', dueDate: '-' }
];

const formatCurrency = (amount) => {
  return new Intl.NumberFormat('fr-FR', {
    style: 'currency',
    currency: 'XAF',
    minimumFractionDigits: 0
  }).format(amount).replace('XAF', 'FCFA');
};

const getStatusClasses = (status) => {
  switch (status) {
    case 'Soldé':
      return 'bg-green-100 text-green-800';
    case 'À payer':
      return 'bg-yellow-100 text-yellow-800';
    case 'En retard':
      return 'bg-red-100 text-red-800';
    default:
      return 'bg-gray-100 text-gray-800';
  }
};

const getStatusIcon = (status) => {
  switch (status) {
    case 'Soldé':
      return <CheckCircle className="w-4 h-4" />;
    case 'À payer':
      return <Clock className="w-4 h-4" />;
    case 'En retard':
      return <AlertCircle className="w-4 h-4" />;
    default:
      return <Clock className="w-4 h-4" />;
  }
};

export function Taxes() {
  const [selectedPeriod, setSelectedPeriod] = useState('2024');
  const [exportFormat, setExportFormat] = useState('pdf');
  const [taxes, setTaxes] = useState(initialTaxes);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [formData, setFormData] = useState({
    type: '',
    amount: '',
    dueDate: '',
    status: 'À payer',
  });

  // Filtrer les taxes en fonction du terme de recherche
  const filteredTaxes = useMemo(() => {
    if (!searchTerm) return taxes;
    
    return taxes.filter(tax => 
      tax.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tax.status.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tax.dueDate.toLowerCase().includes(searchTerm.toLowerCase()) ||
      formatCurrency(tax.amount).includes(searchTerm)
    );
  }, [taxes, searchTerm]);

  const handleOpenModal = (tax = null) => {
    if (tax) {
      setEditingId(tax.id);
      setFormData({
        type: tax.type,
        amount: tax.amount,
        dueDate: tax.dueDate,
        status: tax.status,
      });
    } else {
      setEditingId(null);
      setFormData({
        type: '',
        amount: '',
        dueDate: '',
        status: 'À payer',
      });
    }
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingId(null);
    setFormData({
      type: '',
      amount: '',
      dueDate: '',
      status: 'À payer',
    });
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSaveTax = (e) => {
    e.preventDefault();
    if (formData.type && formData.amount) {
      if (editingId) {
        setTaxes(prevTaxes => prevTaxes.map(tax => 
          tax.id === editingId 
            ? { ...tax, ...formData, amount: parseFloat(formData.amount) } 
            : tax
        ));
      } else {
        const newTax = {
          id: `tax-${Date.now()}`,
          ...formData,
          amount: parseFloat(formData.amount),
        };
        setTaxes(prevTaxes => [...prevTaxes, newTax]);
      }
      handleCloseModal();
    }
  };

  const handleDeleteTax = (id) => {
    setTaxes(prevTaxes => prevTaxes.filter(tax => tax.id !== id));
  };
  
  // Calculs des statistiques
  const totalAmount = taxes.reduce((sum, tax) => sum + (tax.amount || 0), 0);
  const totalPaid = taxes.filter(t => t.status === 'Soldé').reduce((sum, tax) => sum + tax.amount, 0);
  const totalPending = taxes.filter(t => t.status === 'À payer').reduce((sum, tax) => sum + tax.amount, 0);
  const totalLate = taxes.filter(t => t.status === 'En retard').reduce((sum, tax) => sum + tax.amount, 0);
  
  const paidCount = taxes.filter(t => t.status === 'Soldé').length;
  const pendingCount = taxes.filter(t => t.status === 'À payer').length;
  const lateCount = taxes.filter(t => t.status === 'En retard').length;
  const totalCount = taxes.length;
  const paymentProgress = totalAmount > 0 ? (totalPaid / totalAmount) * 100 : 0;
  
  // Résumé fiscal détaillé
  const fiscalSummary = {
    totalTaxes: totalAmount,
    taxesPaid: totalPaid,
    taxesPending: totalPending,
    taxesLate: totalLate,
    paymentProgress: paymentProgress,
    upcomingPayments: taxes.filter(t => t.status === 'À payer' && t.dueDate !== '-'),
    recentPayments: taxes.filter(t => t.status === 'Soldé').slice(0, 3)
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="bg-red-100 p-2 rounded-lg">
              <Landmark className="w-6 h-6 text-red-600" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Gestion des Impôts et Taxes</h1>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <select 
              value={selectedPeriod} 
              onChange={(e) => setSelectedPeriod(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-red-500"
            >
              <option value="2024">2024</option>
              <option value="2023">2023</option>
              <option value="2022">2022</option>
            </select>
            <select 
              value={exportFormat}
              onChange={(e) => setExportFormat(e.target.value)}
              className="border rounded-md px-3 py-2 text-sm"
            >
              <option value="pdf">PDF</option>
              <option value="excel">Excel</option>
              <option value="csv">CSV</option>
            </select>
            <button className="flex items-center space-x-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">
              <Download className="w-4 h-4" />
              <span className="hidden sm:inline">Exporter</span>
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 space-y-6">
        {/* Section Résumé Fiscal */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Résumé Fiscal Détail */}
          <div className="lg:col-span-2 bg-white rounded-xl shadow-lg p-6 border border-gray-200">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900 flex items-center">
                <BarChart3 className="w-6 h-6 mr-2 text-red-500" />
                Résumé Fiscal {selectedPeriod}
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h3 className="font-semibold text-gray-800">Répartition des Taxes</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
                    <span className="text-sm font-medium">Payées</span>
                    <span className="font-bold text-green-600">{formatCurrency(totalPaid)}</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-yellow-50 rounded-lg">
                    <span className="text-sm font-medium">En attente</span>
                    <span className="font-bold text-yellow-600">{formatCurrency(totalPending)}</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-red-50 rounded-lg">
                    <span className="text-sm font-medium">En retard</span>
                    <span className="font-bold text-red-600">{formatCurrency(totalLate)}</span>
                  </div>
                </div>
              </div>
              <div className="space-y-4">
                <h3 className="font-semibold text-gray-800">Prochaines Échéances</h3>
                <div className="space-y-2">
                  {fiscalSummary.upcomingPayments.slice(0, 3).map((tax, index) => (
                    <div key={index} className="flex justify-between items-center p-2 bg-blue-50 rounded">
                      <div>
                        <div className="text-sm font-medium">{tax.type}</div>
                        <div className="text-xs text-gray-600">Échéance: {tax.dueDate}</div>
                      </div>
                      <span className="font-bold text-blue-600">{formatCurrency(tax.amount)}</span>
                    </div>
                  ))}
                  {fiscalSummary.upcomingPayments.length === 0 && (
                    <div className="text-center text-gray-500 py-4">
                      <CheckCircle className="w-8 h-8 mx-auto text-green-400 mb-2" />
                      <p className="text-sm">Aucune échéance à venir</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Calendrier Fiscal */}
          <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
            <h2 className="text-xl font-bold text-gray-900 flex items-center mb-6">
              <CalendarDays className="w-6 h-6 mr-2 text-red-500" />
              Calendrier Fiscal
            </h2>
            <div className="space-y-4">
              <div className="p-3 bg-red-50 border-l-4 border-red-400 rounded-r">
                <div className="flex justify-between items-center">
                  <div>
                    <div className="font-semibold text-red-800">TVA Mensuelle</div>
                    <div className="text-sm text-red-600">Chaque 15 du mois</div>
                  </div>
                  <div className="bg-red-100 text-red-800 px-2 py-1 rounded text-sm font-bold">15</div>
                </div>
              </div>
              <div className="p-3 bg-orange-50 border-l-4 border-orange-400 rounded-r">
                <div className="flex justify-between items-center">
                  <div>
                    <div className="font-semibold text-orange-800">Impôt sur les sociétés</div>
                    <div className="text-sm text-orange-600">Trimestriel</div>
                  </div>
                  <div className="bg-orange-100 text-orange-800 px-2 py-1 rounded text-sm font-bold">31/03</div>
                </div>
              </div>
              <div className="p-3 bg-yellow-50 border-l-4 border-yellow-400 rounded-r">
                <div className="flex justify-between items-center">
                  <div>
                    <div className="font-semibold text-yellow-800">Taxe foncière</div>
                    <div className="text-sm text-yellow-600">Annuel</div>
                  </div>
                  <div className="bg-yellow-100 text-yellow-800 px-2 py-1 rounded text-sm font-bold">30/06</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Section Taxes à Gérer */}
        <div className="bg-white rounded-xl shadow-lg border border-gray-200">
          <div className="p-6 border-b flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <h2 className="text-xl font-bold text-gray-900 flex items-center">
              <FileText className="w-6 h-6 mr-2 text-red-500" />
              Taxes et Impôts à Gérer
            </h2>
            <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  type="text"
                  placeholder="Rechercher une taxe..."
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <button 
                onClick={() => handleOpenModal()}
                className="bg-red-600 text-white px-4 py-2 rounded-lg flex items-center justify-center space-x-2 transition-colors hover:bg-red-700 whitespace-nowrap"
              >
                <Plus className="w-4 h-4" />
                <span>Nouvelle déclaration</span>
              </button>
            </div>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type de taxe</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Montant</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Échéance</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Statut</th>
                  <th className="px-6 py-4 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredTaxes.length > 0 ? (
                  filteredTaxes.map((tax) => (
                    <tr key={tax.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4 font-medium text-gray-900">
                        <div className="flex items-center">
                          <Receipt className="w-4 h-4 mr-2 text-gray-400" />
                          {tax.type}
                        </div>
                      </td>
                      <td className="px-6 py-4 font-bold text-red-600">
                        {formatCurrency(tax.amount)}
                      </td>
                      <td className="px-6 py-4 text-gray-600">
                        {tax.dueDate}
                      </td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${getStatusClasses(tax.status)}`}>
                          {getStatusIcon(tax.status)}
                          <span className="ml-1">{tax.status}</span>
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex space-x-2 justify-center">
                          <button 
                            onClick={() => handleOpenModal(tax)}
                            className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                            title="Modifier"
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                          <button 
                            onClick={() => handleDeleteTax(tax.id)}
                            className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                            title="Supprimer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={5} className="px-6 py-12 text-center">
                      <div className="flex flex-col items-center justify-center">
                        <Search className="w-12 h-12 text-gray-300 mb-4" />
                        <p className="text-gray-500 text-lg mb-2">Aucune taxe trouvée</p>
                        <p className="text-gray-400 text-sm mb-4">Essayez de modifier vos critères de recherche</p>
                        <button 
                          onClick={() => setSearchTerm('')}
                          className="text-red-600 hover:text-red-800 font-medium"
                        >
                          Réinitialiser la recherche
                        </button>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          
          {/* Afficher le nombre de résultats */}
          <div className="px-6 py-4 bg-gray-50 border-t border-gray-200 text-sm text-gray-500">
            Affichage de {filteredTaxes.length} sur {taxes.length} taxes
          </div>
        </div>
      </div>

      {/* Modale pour une nouvelle déclaration */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl max-w-md w-full max-h-[90vh] overflow-y-auto animate-fade-in-up">
            <div className="p-6 border-b flex justify-between items-center">
              <h2 className="text-xl font-bold text-gray-900 flex items-center">
                {editingId ? <Edit className="w-5 h-5 mr-2" /> : <Plus className="w-5 h-5 mr-2" />}
                {editingId ? 'Modifier la déclaration' : 'Nouvelle Déclaration'}
              </h2>
              <button
                onClick={handleCloseModal}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            <form onSubmit={handleSaveTax}>
              <div className="p-6 space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Type de taxe *</label>
                  <input
                    type="text"
                    name="type"
                    value={formData.type}
                    onChange={handleInputChange}
                    required
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent transition-colors"
                    placeholder="Ex: Taxe sur appointements, TVA"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Montant (FCFA) *</label>
                  <input
                    type="number"
                    name="amount"
                    value={formData.amount}
                    onChange={handleInputChange}
                    required
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent transition-colors"
                    placeholder="Ex: 500000"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Date d'échéance</label>
                  <input
                    type="date"
                    name="dueDate"
                    value={formData.dueDate}
                    onChange={handleInputChange}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Statut</label>
                  <select
                    name="status"
                    value={formData.status}
                    onChange={handleInputChange}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent transition-colors"
                  >
                    <option value="À payer">À payer</option>
                    <option value="Soldé">Soldé</option>
                    <option value="En retard">En retard</option>
                  </select>
                </div>
              </div>
              <div className="flex justify-end space-x-4 p-6 border-t bg-gray-50 rounded-b-xl">
                <button
                  type="button"
                  onClick={handleCloseModal}
                  className="px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 bg-red-600 text-white rounded-lg flex items-center space-x-2 hover:bg-red-700 transition-colors"
                >
                  <Save className="w-4 h-4" />
                  <span>{editingId ? 'Modifier' : 'Enregistrer'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}