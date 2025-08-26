import React, { useState } from 'react';
import { 
  Wallet, 
  Plus, 
  User,
  Download,
  X,
  Save,
  ArrowUpCircle,
  ArrowDownCircle,
  Search,
  BarChart3,
  Edit,
  Trash2,
  Package,
  Droplet,
  Zap,
  Fuel,
  Wrench,
  Phone,
  Shield,
  Truck,
  Folder,
  FileText
} from 'lucide-react';

export function CashRegisters() {
  const [selectedPeriod, setSelectedPeriod] = useState('2024');
  const [exportFormat, setExportFormat] = useState('pdf');
  const [showModal, setShowModal] = useState(false);
  const [showCaisseModal, setShowCaisseModal] = useState(false);
  const [transactionType, setTransactionType] = useState('fourniture');
  const [selectedCaisse, setSelectedCaisse] = useState(null);
  const [selectedMovementType, setSelectedMovementType] = useState(null);
  const [formData, setFormData] = useState({});
  const [newCaisseData, setNewCaisseData] = useState({
    name: '',
    location: '',
    initialBalance: ''
  });
  
  // États pour les onglets principaux
  const [activeMainTab, setActiveMainTab] = useState('search');
  const [activeCreationTab, setActiveCreationTab] = useState('caisse');
  const [searchTerm, setSearchTerm] = useState('');

  // Données des caisses
  const [cashAccounts, setCashAccounts] = useState([
    { id: 1, name: 'Caisse principale', balance: 850000, currency: 'FCFA', location: 'Bureau principal' },
    { id: 2, name: 'Caisse chantier', balance: 320000, currency: 'FCFA', location: 'Site A' },
    { id: 3, name: 'Petite caisse', balance: 75000, currency: 'FCFA', location: 'Administration' }
  ]);

  // Catégories avec icônes
  const expenseCategories = [
    { id: 'cleaning', name: 'Produits d\'entretien', icon: Package, defaultAmount: 450000 },
    { id: 'water', name: 'Fournitures non stockables - Eau', icon: Droplet, defaultAmount: 180000 },
    { id: 'electricity', name: 'Fournitures non stockables - Électricité', icon: Zap, defaultAmount: 680000 },
    { id: 'fuel', name: 'Fournitures non stockables – Autres énergies CARBURANT', icon: Fuel, defaultAmount: 1250000 },
    { id: 'tools', name: 'Achats de petit matériel et outillage', icon: Wrench, defaultAmount: 320000 },
    { id: 'phone', name: 'Frais téléphone MTN', icon: Phone, defaultAmount: 125000 },
    { id: 'customs', name: 'Douane', icon: Shield, defaultAmount: 340000 },
    { id: 'transport', name: 'TRANSPORT Transport Express', icon: Truck, defaultAmount: 780000 },
    { id: 'files', name: 'DOSSIERS AO', icon: Folder, defaultAmount: 150000 },
    { id: 'publicity', name: 'PUBLICITÉ (Réseaux sociaux)', icon: FileText, defaultAmount: 180000 },
    { id: 'insurance', name: 'ASSURANCE', icon: Shield, defaultAmount: 650000 },
    { id: 'divers', name: 'Divers frais', icon: FileText, defaultAmount: 95000 }
  ];

  const fournitures = [
    { id: 1, category: 'cleaning', amount: 450000, date: '2024-01-10' },
    { id: 2, category: 'water', amount: 180000, date: '2024-01-15' },
    { id: 3, category: 'electricity', amount: 680000, date: '2024-01-18' },
    { id: 4, category: 'fuel', amount: 1250000, date: '2024-01-20' },
    { id: 5, category: 'tools', amount: 320000, date: '2024-01-22' }
  ];

  const fraisDivers = [
    { id: 7, type: 'phone', amount: 125000, provider: 'MTN', date: '2024-01-12' },
    { id: 8, type: 'customs', amount: 340000, provider: 'Port de Douala', date: '2024-01-18' },
    { id: 9, type: 'transport', amount: 780000, provider: 'Transport Express', date: '2024-01-25' },
    { id: 10, type: 'files', amount: 150000, status: 'En cours', date: '2024-01-28' },
    { id: 11, type: 'divers', amount: 95000, description: 'Frais administratifs', date: '2024-01-30' },
    { id: 12, type: 'publicity', amount: 180000, provider: 'Meta/Google', date: '2024-02-01' },
    { id: 13, type: 'insurance', amount: 650000, provider: 'SAAR Assurance', date: '2024-02-05' }
  ];

  // Combiner toutes les données pour le tableau unique
  const getCombinedData = () => {
    const combined = [];
    
    // Ajouter les caisses
    cashAccounts.forEach(caisse => {
      combined.push({
        id: `caisse-${caisse.id}`,
        type: 'caisse',
        name: caisse.name,
        description: caisse.location,
        amount: caisse.balance,
        currency: caisse.currency,
        date: '',
        status: '',
        originalData: caisse
      });
    });
    
    // Ajouter les fournitures
    fournitures.forEach(fourniture => {
      const category = expenseCategories.find(cat => cat.id === fourniture.category);
      combined.push({
        id: `fourniture-${fourniture.id}`,
        type: 'fourniture',
        name: category ? category.name : 'Inconnue',
        description: '',
        amount: fourniture.amount,
        currency: 'FCFA',
        date: fourniture.date,
        status: '',
        originalData: fourniture
      });
    });
    
    // Ajouter les frais divers
    fraisDivers.forEach(frais => {
      const type = expenseCategories.find(cat => cat.id === frais.type);
      combined.push({
        id: `frais-${frais.id}`,
        type: 'frais',
        name: type ? type.name : 'Inconnu',
        description: frais.provider || frais.description || '',
        amount: frais.amount,
        currency: 'FCFA',
        date: frais.date,
        status: frais.status || '',
        originalData: frais
      });
    });
    
    return combined;
  };

  // Filtrer les données combinées
  const filteredData = getCombinedData().filter(item => {
    const searchLower = searchTerm.toLowerCase();
    return (
      item.name.toLowerCase().includes(searchLower) ||
      item.description.toLowerCase().includes(searchLower) ||
      item.type.toLowerCase().includes(searchLower) ||
      (item.date && item.date.includes(searchTerm)) ||
      (item.status && item.status.toLowerCase().includes(searchLower))
    );
  });

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: 'XAF',
      minimumFractionDigits: 0
    }).format(amount).replace('XAF', 'FCFA');
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleCaisseInputChange = (field, value) => {
    setNewCaisseData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmit = () => {
    console.log('Nouvelle transaction:', { type: transactionType, ...formData });
    setShowModal(false);
    setFormData({});
  };

  const handleCreateCaisse = () => {
    if (newCaisseData.name && newCaisseData.location && newCaisseData.initialBalance) {
      const newCaisse = {
        id: cashAccounts.length + 1,
        name: newCaisseData.name,
        balance: parseInt(newCaisseData.initialBalance),
        currency: 'FCFA',
        location: newCaisseData.location
      };
      
      setCashAccounts([...cashAccounts, newCaisse]);
      setShowCaisseModal(false);
      setNewCaisseData({ name: '', location: '', initialBalance: '' });
    }
  };

  const handleEdit = (item) => {
    console.log('Éditer:', item);
    // Implémenter la logique d'édition
  };

  const handleDelete = (id) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer cet élément ?')) {
      // Implémenter la logique de suppression
      console.log('Supprimer:', id);
    }
  };

  const renderFormFields = () => {
    if (transactionType === 'fourniture') {
      return (
        <>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Caisse *
            </label>
            <select
              required
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              value={formData.cashAccount || ''}
              onChange={(e) => handleInputChange('cashAccount', e.target.value)}
            >
              <option value="">Sélectionner une caisse</option>
              {cashAccounts.map((caisse) => (
                <option key={caisse.id} value={caisse.id}>
                  {caisse.name} - {caisse.location}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Type de fourniture *
            </label>
            <select
              required
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              value={formData.fournitureType || ''}
              onChange={(e) => handleInputChange('fournitureType', e.target.value)}
            >
              <option value="">Sélectionner un type</option>
              {expenseCategories.filter(cat => ['cleaning', 'water', 'electricity', 'fuel', 'tools'].includes(cat.id)).map(category => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Description *
            </label>
            <input
              type="text"
              required
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Ex: Achat produits de nettoyage"
              value={formData.description || ''}
              onChange={(e) => handleInputChange('description', e.target.value)}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Montant (FCFA) *
            </label>
            <input
              type="number"
              required
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="450000"
              value={formData.amount || ''}
              onChange={(e) => handleInputChange('amount', e.target.value)}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Fournisseur
            </label>
            <input
              type="text"
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Ex: Société ABC"
              value={formData.supplier || ''}
              onChange={(e) => handleInputChange('supplier', e.target.value)}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Date de transaction
            </label>
            <input
              type="date"
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              value={formData.date || ''}
              onChange={(e) => handleInputChange('date', e.target.value)}
            />
          </div>
        </>
      );
    } else {
      return (
        <>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Caisse *
            </label>
            <select
              required
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              value={formData.cashAccount || ''}
              onChange={(e) => handleInputChange('cashAccount', e.target.value)}
            >
              <option value="">Sélectionner une caisse</option>
              {cashAccounts.map((caisse) => (
                <option key={caisse.id} value={caisse.id}>
                  {caisse.name} - {caisse.location}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Type de frais *
            </label>
            <select
              required
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              value={formData.expenseType || ''}
              onChange={(e) => handleInputChange('expenseType', e.target.value)}
            >
              <option value="">Sélectionner un type</option>
              {expenseCategories.filter(cat => !['cleaning', 'water', 'electricity', 'fuel', 'tools'].includes(cat.id)).map(category => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Description *
            </label>
            <input
              type="text"
              required
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              placeholder="Ex: Frais de virement bancaire"
              value={formData.description || ''}
              onChange={(e) => handleInputChange('description', e.target.value)}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Montant (FCFA) *
            </label>
            <input
              type="number"
              required
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              placeholder="85000"
              value={formData.amount || ''}
              onChange={(e) => handleInputChange('amount', e.target.value)}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Prestataire/Organisme
            </label>
            <input
              type="text"
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              placeholder="Ex: UBA, MTN, etc."
              value={formData.provider || ''}
              onChange={(e) => handleInputChange('provider', e.target.value)}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Date de transaction
            </label>
            <input
              type="date"
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              value={formData.date || ''}
              onChange={(e) => handleInputChange('date', e.target.value)}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Numéro de référence
            </label>
            <input
              type="text"
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              placeholder="Ex: REF-2024-001"
              value={formData.reference || ''}
              onChange={(e) => handleInputChange('reference', e.target.value)}
            />
          </div>
        </>
      );
    }
  };

  const renderSearchContent = () => {
    return (
      <div>
        {/* Barre de recherche */}
        <div className="bg-white p-4 rounded-lg shadow flex items-center mb-6">
          <Search className="text-gray-400 w-5 h-5 mr-2" />
          <input
            type="text"
            placeholder="Rechercher par nom, description, type..."
            className="w-full p-2 border-none focus:outline-none"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          {searchTerm && (
            <button
              onClick={() => setSearchTerm('')}
              className="text-gray-400 hover:text-gray-600"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Tableau unique regroupant tous les éléments */}
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Nom</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Description</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Montant</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Devise</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Statut</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredData.map((item) => (
                  <tr key={item.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {item.type === 'caisse' && 'Caisse'}
                      {item.type === 'fourniture' && 'Fourniture'}
                      {item.type === 'frais' && 'Frais'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {item.name}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {item.description || '-'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {formatCurrency(item.amount)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {item.currency}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {item.date || '-'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {item.status || '-'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => handleEdit(item)}
                          className="text-blue-600 hover:text-blue-900 p-1 rounded"
                          title="Modifier"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(item.id)}
                          className="text-red-600 hover:text-red-900 p-1 rounded"
                          title="Supprimer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {filteredData.length === 0 && (
              <div className="text-center py-8 text-gray-500">
                Aucune donnée trouvée
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  const renderCreationContent = () => {
    return (
      <div>
        {/* Sous-onglets pour la création */}
        <div className="flex border-b border-gray-200 mb-6">
          <button 
            className={`px-4 py-2 font-medium ${activeCreationTab === 'caisse' ? 'border-b-2 border-blue-600 text-blue-600' : 'text-gray-500 hover:text-gray-700'}`} 
            onClick={() => setActiveCreationTab('caisse')}
          >
            Nouvelle Caisse
          </button>
          <button 
            className={`px-4 py-2 font-medium ${activeCreationTab === 'transaction' ? 'border-b-2 border-blue-600 text-blue-600' : 'text-gray-500 hover:text-gray-700'}`} 
            onClick={() => setActiveCreationTab('transaction')}
          >
            Nouvelle Transaction
          </button>
        </div>

        {/* Contenu des sous-onglets de création */}
        {activeCreationTab === 'caisse' && (
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-6">
              Créer une nouvelle caisse
            </h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nom de la caisse *
                </label>
                <input
                  type="text"
                  required
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Ex: Caisse principale"
                  value={newCaisseData.name}
                  onChange={(e) => handleCaisseInputChange('name', e.target.value)}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Emplacement *
                </label>
                <input
                  type="text"
                  required
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Ex: Bureau principal"
                  value={newCaisseData.location}
                  onChange={(e) => handleCaisseInputChange('location', e.target.value)}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Solde initial (FCFA) *
                </label>
                <input
                  type="number"
                  required
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="500000"
                  value={newCaisseData.initialBalance}
                  onChange={(e) => handleCaisseInputChange('initialBalance', e.target.value)}
                />
              </div>
            </div>
            
            <div className="flex justify-end space-x-4 mt-6 pt-6 border-t">
              <button
                type="button"
                onClick={() => {
                  setNewCaisseData({ name: '', location: '', initialBalance: '' });
                }}
                className="px-4 py-2 text-gray-600 hover:text-gray-800"
              >
                Annuler
              </button>
              <button
                type="button"
                onClick={handleCreateCaisse}
                className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg flex items-center space-x-2"
              >
                <Save className="w-4 h-4" />
                <span>Créer</span>
              </button>
            </div>
          </div>
        )}

        {activeCreationTab === 'transaction' && (
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-6">
              Enregistrer une nouvelle transaction
            </h2>
            
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Type de transaction
              </label>
              <div className="grid grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => setTransactionType('fourniture')}
                  className={`p-4 border rounded-lg text-left ${
                    transactionType === 'fourniture'
                      ? 'border-blue-500 bg-blue-50 text-blue-700'
                      : 'border-gray-300 hover:border-gray-400'
                  }`}
                >
                  <div className="flex items-center space-x-2">
                    <ArrowDownCircle className="w-5 h-5" />
                    <div className="font-medium">Fournitures & Matériel</div>
                  </div>
                  <div className="text-sm text-gray-600">Achats, équipements</div>
                </button>
                <button
                  type="button"
                  onClick={() => setTransactionType('frais')}
                  className={`p-4 border rounded-lg text-left ${
                    transactionType === 'frais'
                      ? 'border-orange-500 bg-orange-50 text-orange-700'
                      : 'border-gray-300 hover:border-gray-400'
                  }`}
                >
                  <div className="flex items-center space-x-2">
                    <ArrowDownCircle className="w-5 h-5" />
                    <div className="font-medium">Frais & Services</div>
                  </div>
                  <div className="text-sm text-gray-600">Charges diverses</div>
                </button>
              </div>
            </div>
            
            <div className="space-y-4">
              {renderFormFields()}
            </div>
            
            <div className="flex justify-end space-x-4 mt-6 pt-6 border-t">
              <button
                type="button"
                onClick={() => {
                  setFormData({});
                }}
                className="px-4 py-2 text-gray-600 hover:text-gray-800"
              >
                Annuler
              </button>
              <button
                type="button"
                onClick={handleSubmit}
                className={`px-6 py-2 text-white rounded-lg flex items-center space-x-2 ${
                  transactionType === 'fourniture' 
                    ? 'bg-blue-600 hover:bg-blue-700' 
                    : 'bg-orange-600 hover:bg-orange-700'
                }`}
              >
                <Save className="w-4 h-4" />
                <span>Enregistrer</span>
              </button>
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <div className="bg-white shadow-sm border-b px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <h1 className="text-2xl font-bold text-gray-900">Gestion des Caisses</h1>
             <select 
              value={selectedPeriod} 
              onChange={(e) => setSelectedPeriod(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-red-500"
            >
              <option value="2024">2024</option>
              <option value="2023">2023</option>
              <option value="2022">2022</option>
            </select>
          </div>
          <div className="flex items-center space-x-4">
            <select 
              value={exportFormat}
              onChange={(e) => setExportFormat(e.target.value)}
              className="border rounded-md px-3 py-2 text-sm"
            >
              <option value="pdf">PDF</option>
              <option value="excel">Excel</option>
              <option value="csv">CSV</option>
            </select>
            <button className="flex items-center space-x-2 px-3 py-2 bg-gray-100 rounded">
              <Download className="w-4 h-4" />
              <span>Export</span>
            </button>
          </div>
        </div>
      </div>
      
      {/* Content */}
      <div className="p-6">
        {/* Statistiques en haut */}
        <div className="bg-white rounded-lg shadow mb-6">
          <div className="p-6 border-b flex items-center">
            <BarChart3 className="w-5 h-5 mr-2 text-blue-600" />
            <h4 className="font-semibold">Statistiques Globales</h4>
          </div>
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="text-center p-4 bg-green-50 rounded">
                <div className="text-2xl font-bold text-green-600">{cashAccounts.length}</div>
                <div className="text-sm text-gray-600">Caisses actives</div>
                <div className="text-xs text-gray-500 mt-1">
                  {formatCurrency(cashAccounts.reduce((sum, caisse) => sum + caisse.balance, 0))}
                </div>
              </div>
              <div className="text-center p-4 bg-blue-50 rounded">
                <div className="text-2xl font-bold text-blue-600">{fournitures.length}</div>
                <div className="text-sm text-gray-600">Types de fournitures</div>
                <div className="text-xs text-gray-500 mt-1">
                  {formatCurrency(fournitures.reduce((sum, item) => sum + item.amount, 0))}
                </div>
              </div>
              <div className="text-center p-4 bg-orange-50 rounded">
                <div className="text-2xl font-bold text-orange-600">{fraisDivers.length}</div>
                <div className="text-sm text-gray-600">Types de frais</div>
                <div className="text-xs text-gray-500 mt-1">
                  {formatCurrency(fraisDivers.reduce((sum, item) => sum + item.amount, 0))}
                </div>
              </div>
              <div className="text-center p-4 bg-purple-50 rounded">
                <div className="text-2xl font-bold text-purple-600">
                  {formatCurrency(
                    cashAccounts.reduce((sum, caisse) => sum + caisse.balance, 0) +
                    fournitures.reduce((sum, item) => sum + item.amount, 0) +
                    fraisDivers.reduce((sum, item) => sum + item.amount, 0)
                  )}
                </div>
                <div className="text-sm text-gray-600">Total général</div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Navigation principale */}
        <div className="flex border-b border-gray-200 mb-6">
          <button 
            className={`px-6 py-3 font-medium ${activeMainTab === 'search' ? 'border-b-2 border-blue-600 text-blue-600' : 'text-gray-500 hover:text-gray-700'}`} 
            onClick={() => setActiveMainTab('search')}
          >
            Recherche
          </button>
          <button 
            className={`px-6 py-3 font-medium ${activeMainTab === 'creation' ? 'border-b-2 border-blue-600 text-blue-600' : 'text-gray-500 hover:text-gray-700'}`} 
            onClick={() => setActiveMainTab('creation')}
          >
            Création
          </button>
        </div>
        
        {activeMainTab === 'search' ? renderSearchContent() : renderCreationContent()}
      </div>
      
      {/* Modal pour nouvelle transaction */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b flex justify-between items-center">
              <h2 className="text-xl font-bold text-gray-900">Nouvelle Transaction</h2>
              <button
                onClick={() => setShowModal(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            
            <div className="p-6">
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Type de transaction
                </label>
                <div className="grid grid-cols-2 gap-4">
                  <button
                    type="button"
                    onClick={() => setTransactionType('fourniture')}
                    className={`p-4 border rounded-lg text-left ${
                      transactionType === 'fourniture'
                        ? 'border-blue-500 bg-blue-50 text-blue-700'
                        : 'border-gray-300 hover:border-gray-400'
                    }`}
                  >
                    <div className="flex items-center space-x-2">
                      <ArrowDownCircle className="w-5 h-5" />
                      <div className="font-medium">Fournitures & Matériel</div>
                    </div>
                    <div className="text-sm text-gray-600">Achats, équipements</div>
                  </button>
                  <button
                    type="button"
                    onClick={() => setTransactionType('frais')}
                    className={`p-4 border rounded-lg text-left ${
                      transactionType === 'frais'
                        ? 'border-orange-500 bg-orange-50 text-orange-700'
                        : 'border-gray-300 hover:border-gray-400'
                    }`}
                  >
                    <div className="flex items-center space-x-2">
                      <ArrowDownCircle className="w-5 h-5" />
                      <div className="font-medium">Frais & Services</div>
                    </div>
                    <div className="text-sm text-gray-600">Charges diverses</div>
                  </button>
                </div>
              </div>
              <div className="space-y-4">
                {renderFormFields()}
              </div>
              <div className="flex justify-end space-x-4 mt-6 pt-6 border-t">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 text-gray-600 hover:text-gray-800"
                >
                  Annuler
                </button>
                <button
                  type="button"
                  onClick={handleSubmit}
                  className={`px-6 py-2 text-white rounded-lg flex items-center space-x-2 ${
                    transactionType === 'fourniture' 
                      ? 'bg-blue-600 hover:bg-blue-700' 
                      : 'bg-orange-600 hover:bg-orange-700'
                  }`}
                >
                  <Save className="w-4 h-4" />
                  <span>Enregistrer</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      
      {/* Modal pour nouvelle caisse */}
      {showCaisseModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-md w-full">
            <div className="p-6 border-b flex justify-between items-center">
              <h2 className="text-xl font-bold text-gray-900">Nouvelle Caisse</h2>
              <button
                onClick={() => setShowCaisseModal(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            
            <div className="p-6">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Nom de la caisse *
                  </label>
                  <input
                    type="text"
                    required
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Ex: Caisse principale"
                    value={newCaisseData.name}
                    onChange={(e) => handleCaisseInputChange('name', e.target.value)}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Emplacement *
                  </label>
                  <input
                    type="text"
                    required
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Ex: Bureau principal"
                    value={newCaisseData.location}
                    onChange={(e) => handleCaisseInputChange('location', e.target.value)}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Solde initial (FCFA) *
                  </label>
                  <input
                    type="number"
                    required
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="500000"
                    value={newCaisseData.initialBalance}
                    onChange={(e) => handleCaisseInputChange('initialBalance', e.target.value)}
                  />
                </div>
              </div>
              <div className="flex justify-end space-x-4 mt-6 pt-6 border-t">
                <button
                  type="button"
                  onClick={() => setShowCaisseModal(false)}
                  className="px-4 py-2 text-gray-600 hover:text-gray-800"
                >
                  Annuler
                </button>
                <button
                  type="button"
                  onClick={handleCreateCaisse}
                  className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg flex items-center space-x-2"
                >
                  <Save className="w-4 h-4" />
                  <span>Créer</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}