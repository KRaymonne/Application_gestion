import React, { useState } from 'react';
import { 
  FileText, 
  Plus, 
  User,
  Download,
  X,
  Save,
  Edit,
  Trash2,
  BarChart3,
  Search,
  CreditCard,
  Filter,
  Droplet,
  Zap,
  Fuel,
  Wrench,
  Phone,
  Shield,
  Truck,
  Folder,
  Package
} from 'lucide-react';

export function Invoices() {
  const [selectedPeriod, setSelectedPeriod] = useState('2024');
  const [selectedMonth, setSelectedMonth] = useState('January');
  const [showModal, setShowModal] = useState(false);
  const [invoiceType, setInvoiceType] = useState('service');
  const [formData, setFormData] = useState({});
  const [editingId, setEditingId] = useState(null);
  const [activeMainTab, setActiveMainTab] = useState('search'); // Nouvel état pour les onglets principaux
  const [activeSearchTab, setActiveSearchTab] = useState('services'); // Onglet de recherche actif
  const [activeCreationTab, setActiveCreationTab] = useState('services'); // Onglet de création actif
  const [searchTerm, setSearchTerm] = useState('');
  const [showCheckModal, setShowCheckModal] = useState(false);
  const [selectedInvoice, setSelectedInvoice] = useState(null);
  const [checkData, setCheckData] = useState({
    checkNumber: '',
    bank: '',
    emissionDate: '',
    amount: ''
  });

  // Catégories avec icônes et montants par défaut
  const expenseCategories = [
    { id: 'cleaning', name: 'Produits d\'entretien', icon: Package, defaultAmount: 450000 },
    { id: 'water', name: 'Fournitures non stockables - Eau', icon: Droplet, defaultAmount: 180000 },
    { id: 'electricity', name: 'Fournitures non stockables - Électricité', icon: Zap, defaultAmount: 680000 },
    { id: 'fuel', name: 'Fournitures non stockables – Autres énergies CARBURANT', icon: Fuel, defaultAmount: 0 },
    { id: 'tools', name: 'Achats de petit matériel et outillage', icon: Wrench, defaultAmount: 0 },
    { id: 'bank', name: 'Frais bancaires', icon: Shield, defaultAmount: 85000 },
    { id: 'phone', name: 'Frais téléphone MTN', icon: Phone, defaultAmount: 125000 },
    { id: 'customs', name: 'Douane', icon: Shield, defaultAmount: 340000 },
    { id: 'transport', name: 'TRANSPORT Transport Express', icon: Truck, defaultAmount: 780000 },
    { id: 'files', name: 'DOSSIERS AO', icon: Folder, defaultAmount: 0 }
  ];

  // Données des factures avec IDs pour la gestion
  const [services, setServices] = useState([
    { id: 1, service: 'Redevance logiciel comptable', amount: 120000, provider: 'SAGE', date: '2024-01-15', invoiceNumber: 'FAC-2024-001', status: 'paid' },
    { id: 2, service: 'Honoraire', amount: 650000, provider: 'Cabinet Juridique', date: '2024-01-20', invoiceNumber: 'FAC-2024-002', status: 'pending' },
    { id: 3, service: 'BILLET D\'AVION', amount: 850000, provider: 'Air France', date: '2024-01-25', invoiceNumber: 'FAC-2024-003', status: 'paid' },
    { id: 4, service: 'Location de bâtiment', amount: 2200000, provider: 'SCI Immobilier', date: '2024-01-05', invoiceNumber: 'FAC-2024-004', status: 'paid' },
    { id: 5, service: 'Internet', amount: 95000, provider: 'Orange Cameroun', date: '2024-01-10', invoiceNumber: 'FAC-2024-005', status: 'overdue' },
    { id: 6, service: 'Mission', amount: 450000, provider: 'Divers', date: '2024-01-18', invoiceNumber: 'FAC-2024-006', status: 'pending' },
    { id: 7, service: 'Entretien et réparation des biens mobiliers', amount: 380000, provider: 'Maintenance Pro', date: '2024-01-22', invoiceNumber: 'FAC-2024-007', status: 'paid' },
    { id: 8, service: 'Réceptions', amount: 220000, provider: 'Traiteur Elite', date: '2024-01-28', invoiceNumber: 'FAC-2024-008', status: 'overdue' }
  ]);

  const [personnel, setPersonnel] = useState([
    { id: 1, type: 'Appointements salaires et commissions', amount: 4500000, month: 'Décembre 2024', employeeNumber: 'EMP-001', status: 'paid' },
    { id: 2, type: 'Charges sociales sur rémunération du personnel national', amount: 1350000, month: 'Décembre 2024', employeeNumber: 'EMP-002', status: 'paid' },
    { id: 3, type: 'Personnel détaché ou prêté à l\'entreprise MANUTENTION', amount: 800000, month: 'Décembre 2024', employeeNumber: 'PREST-001', status: 'pending' },
    { id: 4, type: 'Prestataire 1', amount: 800000, month: 'Décembre 2024', employeeNumber: 'PREST-002', status: 'paid' },
    { id: 5, type: 'Prestataire 2', amount: 800000, month: 'Décembre 2024', employeeNumber: 'PREST-003', status: 'overdue' }
  ]);

  const [expenses, setExpenses] = useState([
    { id: 1, category: 'cleaning', description: 'Produits de nettoyage mensuels', amount: 450000, date: '2024-01-10', invoiceNumber: 'EXP-2024-001', status: 'paid' },
    { id: 2, category: 'water', description: 'Facture eau janvier', amount: 180000, date: '2024-01-15', invoiceNumber: 'EXP-2024-002', status: 'paid' },
    { id: 3, category: 'electricity', description: 'Facture électricité janvier', amount: 680000, date: '2024-01-18', invoiceNumber: 'EXP-2024-003', status: 'paid' },
    { id: 4, category: 'bank', description: 'Frais de tenue de compte', amount: 85000, date: '2024-01-05', invoiceNumber: 'EXP-2024-004', status: 'paid' },
    { id: 5, category: 'phone', description: 'Facture téléphone MTN', amount: 125000, date: '2024-01-12', invoiceNumber: 'EXP-2024-005', status: 'paid' },
    { id: 6, category: 'customs', description: 'Droits de douane importation', amount: 340000, date: '2024-01-20', invoiceNumber: 'EXP-2024-006', status: 'pending' },
    { id: 7, category: 'transport', description: 'Transport express marchandises', amount: 780000, date: '2024-01-25', invoiceNumber: 'EXP-2024-007', status: 'pending' }
  ]);

  // Filtrer les données en fonction du terme de recherche
  const filteredServices = services.filter(item => 
    item.service.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.provider.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.invoiceNumber.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredPersonnel = personnel.filter(item => 
    item.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (item.name && item.name.toLowerCase().includes(searchTerm.toLowerCase())) ||
    item.employeeNumber.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredExpenses = expenses.filter(item => {
    const category = expenseCategories.find(cat => cat.id === item.category);
    const categoryName = category ? category.name.toLowerCase() : '';
    return (
      categoryName.includes(searchTerm.toLowerCase()) ||
      (item.description && item.description.toLowerCase().includes(searchTerm.toLowerCase())) ||
      item.invoiceNumber.toLowerCase().includes(searchTerm.toLowerCase())
    );
  });

  // Calculer les statistiques
  const calculateStats = (data) => {
    return {
      paid: data.filter(item => item.status === 'paid').length,
      pending: data.filter(item => item.status === 'pending').length,
      overdue: data.filter(item => item.status === 'overdue').length,
      total: data.length,
      totalAmount: data.reduce((sum, item) => sum + item.amount, 0)
    };
  };

  const serviceStats = calculateStats(services);
  const personnelStats = calculateStats(personnel);
  const expensesStats = calculateStats(expenses);
  
  const globalStats = {
    paid: serviceStats.paid + personnelStats.paid + expensesStats.paid,
    pending: serviceStats.pending + personnelStats.pending + expensesStats.pending,
    overdue: serviceStats.overdue + personnelStats.overdue + expensesStats.overdue,
    total: serviceStats.total + personnelStats.total + expensesStats.total,
    totalAmount: serviceStats.totalAmount + personnelStats.totalAmount + expensesStats.totalAmount
  };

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

  const handleCheckInputChange = (field, value) => {
    setCheckData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const resetForm = () => {
    setFormData({});
    setEditingId(null);
  };

  const handleEdit = (item, type) => {
    setInvoiceType(type);
    setFormData(item);
    setEditingId(item.id);
    setShowModal(true);
  };

  const handleDelete = (id, type) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer cet élément ?')) {
      if (type === 'service') {
        setServices(services.filter(item => item.id !== id));
      } else if (type === 'personnel') {
        setPersonnel(personnel.filter(item => item.id !== id));
      } else {
        setExpenses(expenses.filter(item => item.id !== id));
      }
    }
  };

  const handleCreateCheck = (item, type) => {
    setSelectedInvoice({...item, type});
    setCheckData({
      checkNumber: `CHK-${Math.floor(1000 + Math.random() * 9000)}`,
      bank: '',
      emissionDate: new Date().toISOString().split('T')[0],
      amount: item.amount
    });
    setShowCheckModal(true);
  };

  const handleSubmitCheck = () => {
    alert(`Chèque ${checkData.checkNumber} créé avec succès pour la facture ${selectedInvoice.invoiceNumber || selectedInvoice.type}`);
    setShowCheckModal(false);
    
    // Mettre à jour le statut de la facture
    if (selectedInvoice.type === 'service') {
      setServices(services.map(item => 
        item.id === selectedInvoice.id ? { ...item, status: 'paid' } : item
      ));
    } else if (selectedInvoice.type === 'personnel') {
      setPersonnel(personnel.map(item => 
        item.id === selectedInvoice.id ? { ...item, status: 'paid' } : item
      ));
    } else {
      setExpenses(expenses.map(item => 
        item.id === selectedInvoice.id ? { ...item, status: 'paid' } : item
      ));
    }
  };

  const handleSubmit = () => {
    if (invoiceType === 'service') {
      if (editingId) {
        // Modification
        setServices(services.map(item => 
          item.id === editingId ? { ...formData, id: editingId } : item
        ));
      } else {
        // Nouvel élément
        const newItem = {
          ...formData,
          id: Math.max(...services.map(s => s.id), 0) + 1,
          status: 'pending'
        };
        setServices([...services, newItem]);
      }
    } else if (invoiceType === 'personnel') {
      if (editingId) {
        // Modification
        setPersonnel(personnel.map(item => 
          item.id === editingId ? { ...formData, id: editingId } : item
        ));
      } else {
        // Nouvel élément
        const newItem = {
          ...formData,
          id: Math.max(...personnel.map(p => p.id), 0) + 1,
          status: 'pending'
        };
        setPersonnel([...personnel, newItem]);
      }
    } else {
      if (editingId) {
        // Modification
        setExpenses(expenses.map(item => 
          item.id === editingId ? { ...formData, id: editingId } : item
        ));
      } else {
        // Nouvel élément
        const newItem = {
          ...formData,
          id: Math.max(...expenses.map(e => e.id), 0) + 1,
          status: 'pending'
        };
        setExpenses([...expenses, newItem]);
      }
    }
    
    setShowModal(false);
    resetForm();
  };

  const getStatusBadge = (status) => {
    const statusConfig = {
      paid: { color: 'bg-green-100 text-green-800', label: 'Payée' },
      pending: { color: 'bg-yellow-100 text-yellow-800', label: 'En attente' },
      overdue: { color: 'bg-red-100 text-red-800', label: 'En retard' }
    };
    
    const config = statusConfig[status] || statusConfig.pending;
    return (
      <span className={`px-2 py-1 rounded-full text-xs font-medium ${config.color}`}>
        {config.label}
      </span>
    );
  };

  const renderFormFields = () => {
    if (invoiceType === 'service') {
      return (
        <>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Service *
            </label>
            <select
              required
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              value={formData.service || ''}
              onChange={(e) => handleInputChange('service', e.target.value)}
            >
              <option value="">Sélectionner un service</option>
              <option value="Redevance logiciel comptable">Redevance logiciel comptable</option>
              <option value="Honoraire">Honoraire</option>
              <option value="BILLET D'AVION">BILLET D'AVION</option>
              <option value="Location de bâtiment">Location de bâtiment</option>
              <option value="Internet">Internet</option>
              <option value="Mission">Mission</option>
              <option value="Entretien et réparation des biens mobiliers">Entretien et réparation des biens mobiliers</option>
              <option value="Réceptions">Réceptions</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Fournisseur *
            </label>
            <input
              type="text"
              required
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              placeholder="Ex: SAGE"
              value={formData.provider || ''}
              onChange={(e) => handleInputChange('provider', e.target.value)}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Montant (FCFA) *
            </label>
            <input
              type="number"
              required
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              placeholder="120000"
              value={formData.amount || ''}
              onChange={(e) => handleInputChange('amount', parseInt(e.target.value))}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Date de facturation
            </label>
            <input
              type="date"
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              value={formData.date || ''}
              onChange={(e) => handleInputChange('date', e.target.value)}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Numéro de facture
            </label>
            <input
              type="text"
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              placeholder="FAC-2024-001"
              value={formData.invoiceNumber || ''}
              onChange={(e) => handleInputChange('invoiceNumber', e.target.value)}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Statut
            </label>
            <select
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              value={formData.status || 'pending'}
              onChange={(e) => handleInputChange('status', e.target.value)}
            >
              <option value="paid">Payée</option>
              <option value="pending">En attente</option>
              <option value="overdue">En retard</option>
            </select>
          </div>
        </>
      );
    } else if (invoiceType === 'personnel') {
      return (
        <>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Type deCharge Entreprise *
            </label>
            <select
              required
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              value={formData.type || ''}
              onChange={(e) => handleInputChange('type', e.target.value)}
            >
              <option value="">Sélectionner un type</option>
              <option value="Appointements salaires et commissions">Appointements salaires et commissions</option>
              <option value="Charges sociales sur rémunération du personnel national">Charges sociales sur rémunération</option>
              <option value="Personnel détaché ou prêté à l'entreprise MANUTENTION">Personnel détaché ou prêté</option>
              <option value="Prestataire">Prestataire externe</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Nom/Description *
            </label>
            <input
              type="text"
              required
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Ex: Prestataire 3"
              value={formData.name || ''}
              onChange={(e) => handleInputChange('name', e.target.value)}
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
              placeholder="800000"
              value={formData.amount || ''}
              onChange={(e) => handleInputChange('amount', parseInt(e.target.value))}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Mois de paie *
            </label>
            <select
              required
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              value={formData.month || ''}
              onChange={(e) => handleInputChange('month', e.target.value)}
            >
              <option value="">Sélectionner un mois</option>
              <option value="Janvier 2024">Janvier 2024</option>
              <option value="Février 2024">Février 2024</option>
              <option value="Mars 2024">Mars 2024</option>
              <option value="Avril 2024">Avril 2024</option>
              <option value="Mai 2024">Mai 2024</option>
              <option value="Juin 2024">Juin 2024</option>
              <option value="Juillet 2024">Juillet 2024</option>
              <option value="Août 2024">Août 2024</option>
              <option value="Septembre 2024">Septembre 2024</option>
              <option value="Octobre 2024">Octobre 2024</option>
              <option value="Novembre 2024">Novembre 2024</option>
              <option value="Décembre 2024">Décembre 2024</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Numéro d'employé (optionnel)
            </label>
            <input
              type="text"
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="EMP-001"
              value={formData.employeeNumber || ''}
              onChange={(e) => handleInputChange('employeeNumber', e.target.value)}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Statut
            </label>
            <select
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              value={formData.status || 'pending'}
              onChange={(e) => handleInputChange('status', e.target.value)}
            >
              <option value="paid">Payée</option>
              <option value="pending">En attente</option>
              <option value="overdue">En retard</option>
            </select>
          </div>
        </>
      );
    } else {
      return (
        <>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Catégorie de dépense *
            </label>
            <select
              required
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              value={formData.category || ''}
              onChange={(e) => {
                handleInputChange('category', e.target.value);
                const category = expenseCategories.find(cat => cat.id === e.target.value);
                if (category) {
                  handleInputChange('amount', category.defaultAmount);
                }
              }}
            >
              <option value="">Sélectionner une catégorie</option>
              {expenseCategories.map(category => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Description
            </label>
            <input
              type="text"
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              placeholder="Description de la dépense"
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
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              placeholder="0"
              value={formData.amount || ''}
              onChange={(e) => handleInputChange('amount', parseInt(e.target.value))}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Date de dépense
            </label>
            <input
              type="date"
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              value={formData.date || ''}
              onChange={(e) => handleInputChange('date', e.target.value)}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Numéro de facture
            </label>
            <input
              type="text"
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              placeholder="EXP-2024-001"
              value={formData.invoiceNumber || ''}
              onChange={(e) => handleInputChange('invoiceNumber', e.target.value)}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Statut
            </label>
            <select
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              value={formData.status || 'pending'}
              onChange={(e) => handleInputChange('status', e.target.value)}
            >
              <option value="paid">Payée</option>
              <option value="pending">En attente</option>
              <option value="overdue">En retard</option>
            </select>
          </div>
        </>
      );
    }
  };

  const renderTable = () => {
    let data, columns;
    
    if (activeSearchTab === 'services') {
      data = filteredServices;
      columns = ['Service', 'Fournisseur', 'Montant', 'Date', 'N° Facture', 'Statut', 'Actions'];
    } else if (activeSearchTab === 'personnel') {
      data = filteredPersonnel;
      columns = ['Type', 'Description', 'Montant', 'Mois', 'N° Employé', 'Statut', 'Actions'];
    } else {
      data = filteredExpenses;
      columns = ['Catégorie', 'Description', 'Montant', 'Date', 'N° Facture', 'Statut', 'Actions'];
    }
    
    return (
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                {columns.map((column, index) => (
                  <th 
                    key={index}
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                  >
                    {column}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {data.map((item) => (
                <tr key={item.id} className="hover:bg-gray-50">
                  {activeSearchTab === 'services' ? (
                    <>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                        {item.service}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {item.provider}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {formatCurrency(item.amount)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {item.date}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {item.invoiceNumber}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {getStatusBadge(item.status)}
                      </td>
                    </>
                  ) : activeSearchTab === 'personnel' ? (
                    <>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                        {item.type}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {item.name || '-'}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {formatCurrency(item.amount)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {item.month}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {item.employeeNumber || '-'}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {getStatusBadge(item.status)}
                      </td>
                    </>
                  ) : (
                    <>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                        <div className="flex items-center">
                          {(() => {
                            const category = expenseCategories.find(cat => cat.id === item.category);
                            const IconComponent = category ? category.icon : FileText;
                            return <IconComponent className="w-4 h-4 mr-2" />;
                          })()}
                          {(() => {
                            const category = expenseCategories.find(cat => cat.id === item.category);
                            return category ? category.name : 'Inconnue';
                          })()}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {item.description || '-'}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {formatCurrency(item.amount)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {item.date}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {item.invoiceNumber || '-'}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {getStatusBadge(item.status)}
                      </td>
                    </>
                  )}
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => handleEdit(item, activeSearchTab)}
                        className="text-blue-600 hover:text-blue-900 p-1 rounded"
                        title="Modifier"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(item.id, activeSearchTab)}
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
          {data.length === 0 && (
            <div className="text-center py-8 text-gray-500">
              Aucune donnée trouvée
            </div>
          )}
        </div>
      </div>
    );
  };

  const renderSearchContent = () => {
    return (
      <div>
        {/* Sous-onglets pour la recherche */}
        <div className="flex border-b border-gray-200 mb-6">
          <button 
            className={`px-4 py-2 font-medium ${activeSearchTab === 'services' ? 'border-b-2 border-purple-600 text-purple-600' : 'text-gray-500 hover:text-gray-700'}`} 
            onClick={() => setActiveSearchTab('services')}
          >
            Services Professionnels
          </button>
          <button 
            className={`px-4 py-2 font-medium ${activeSearchTab === 'personnel' ? 'border-b-2 border-blue-600 text-blue-600' : 'text-gray-500 hover:text-gray-700'}`} 
            onClick={() => setActiveSearchTab('personnel')}
          >
           Charges Entreprise
          </button>
          <button 
            className={`px-4 py-2 font-medium ${activeSearchTab === 'expenses' ? 'border-b-2 border-green-600 text-green-600' : 'text-gray-500 hover:text-gray-700'}`} 
            onClick={() => setActiveSearchTab('expenses')}
          >
            Autres Dépenses
          </button>
        </div>

        {/* Barre de recherche */}
        <div className="bg-white p-4 rounded-lg shadow flex items-center mb-6">
          <Search className="text-gray-400 w-5 h-5 mr-2" />
          <input
            type="text"
            placeholder="Rechercher par description, fournisseur, numéro de facture..."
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

        {renderTable()}
      </div>
    );
  };

  const renderCreationContent = () => {
    return (
      <div>
        {/* Sous-onglets pour la création */}
        <div className="flex border-b border-gray-200 mb-6">
          <button 
            className={`px-4 py-2 font-medium ${activeCreationTab === 'services' ? 'border-b-2 border-purple-600 text-purple-600' : 'text-gray-500 hover:text-gray-700'}`} 
            onClick={() => setActiveCreationTab('services')}
          >
            Services Professionnels
          </button>
          <button 
            className={`px-4 py-2 font-medium ${activeCreationTab === 'personnel' ? 'border-b-2 border-blue-600 text-blue-600' : 'text-gray-500 hover:text-gray-700'}`} 
            onClick={() => setActiveCreationTab('personnel')}
          >
           Charges Entreprise
          </button>
          <button 
            className={`px-4 py-2 font-medium ${activeCreationTab === 'expenses' ? 'border-b-2 border-green-600 text-green-600' : 'text-gray-500 hover:text-gray-700'}`} 
            onClick={() => setActiveCreationTab('expenses')}
          >
            Autres Dépenses
          </button>
        </div>

        {/* Formulaire de création */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-6">
            Ajouter une nouvelle dépense
          </h2>
          
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Type de dépense
            </label>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <button
                type="button"
                onClick={() => setInvoiceType('service')}
                className={`p-4 border rounded-lg text-left ${
                  invoiceType === 'service'
                    ? 'border-purple-500 bg-purple-50 text-purple-700'
                    : 'border-gray-300 hover:border-gray-400'
                }`}
              >
                <div className="font-medium">Service Professionnel</div>
                <div className="text-sm text-gray-600">Fournisseurs, prestations</div>
              </button>
              <button
                type="button"
                onClick={() => setInvoiceType('personnel')}
                className={`p-4 border rounded-lg text-left ${
                  invoiceType === 'personnel'
                    ? 'border-blue-500 bg-blue-50 text-blue-700'
                    : 'border-gray-300 hover:border-gray-400'
                }`}
              >
                <div className="font-medium">Charge Entreprise</div>
                <div className="text-sm text-gray-600">Salaires, charges sociales</div>
              </button>
              <button
                type="button"
                onClick={() => setInvoiceType('expense')}
                className={`p-4 border rounded-lg text-left ${
                  invoiceType === 'expense'
                    ? 'border-green-500 bg-green-50 text-green-700'
                    : 'border-gray-300 hover:border-gray-400'
                }`}
              >
                <div className="font-medium">Autre Dépense</div>
                <div className="text-sm text-gray-600">Fournitures, frais divers</div>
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
                resetForm();
              }}
              className="px-4 py-2 text-gray-600 hover:text-gray-800"
            >
              Annuler
            </button>
            <button
              type="button"
              onClick={handleSubmit}
              className={`px-6 py-2 text-white rounded-lg flex items-center space-x-2 ${
                invoiceType === 'service' 
                  ? 'bg-purple-600 hover:bg-purple-700' 
                  : invoiceType === 'personnel'
                  ? 'bg-blue-600 hover:bg-blue-700'
                  : 'bg-green-600 hover:bg-green-700'
              }`}
            >
              <Save className="w-4 h-4" />
              <span>Enregistrer</span>
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <div className="bg-white shadow-sm border-b px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <h1 className="text-2xl font-bold text-gray-900">Gestion des Dépenses</h1>
            <select 
              value={selectedMonth} 
              onChange={(e) => setSelectedMonth(e.target.value)}
              className="px-3 py-1 border rounded text-sm"
            >
              <option>January</option>
              <option>February</option>
              <option>March</option>
            </select>
            <select 
              value={selectedPeriod} 
              onChange={(e) => setSelectedPeriod(e.target.value)}
              className="px-3 py-1 border rounded text-sm"
            >
              <option>2024</option>
              <option>2023</option>
              <option>2022</option>
            </select>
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
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
              <div className="text-center p-4 bg-green-50 rounded">
                <div className="text-2xl font-bold text-green-600">{globalStats.paid}</div>
                <div className="text-sm text-gray-600">Dépenses payées</div>
                <div className="text-xs text-gray-500 mt-1">{formatCurrency(globalStats.totalAmount)}</div>
              </div>
              <div className="text-center p-4 bg-yellow-50 rounded">
                <div className="text-2xl font-bold text-yellow-600">{globalStats.pending}</div>
                <div className="text-sm text-gray-600">En attente</div>
              </div>
              <div className="text-center p-4 bg-red-50 rounded">
                <div className="text-2xl font-bold text-red-600">{globalStats.overdue}</div>
                <div className="text-sm text-gray-600">En retard</div>
              </div>
              <div className="text-center p-4 bg-blue-50 rounded">
                <div className="text-2xl font-bold text-blue-600">{globalStats.total}</div>
                <div className="text-sm text-gray-600">Total dépenses</div>
              </div>
              <div className="text-center p-4 bg-purple-50 rounded">
                <div className="text-2xl font-bold text-purple-600">{formatCurrency(globalStats.totalAmount)}</div>
                <div className="text-sm text-gray-600">Montant total</div>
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
      
      {/* Modal pour création de chèque */}
      {showCheckModal && selectedInvoice && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-md w-full">
            <div className="p-6 border-b flex justify-between items-center">
              <h2 className="text-xl font-bold text-gray-900">
                Créer un chèque
              </h2>
              <button
                onClick={() => setShowCheckModal(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            
            <div className="p-6">
              <div className="mb-4 p-4 bg-gray-50 rounded">
                <div className="font-medium">
                  Facture: {selectedInvoice.invoiceNumber || selectedInvoice.service || selectedInvoice.type || 
                    (() => {
                      const category = expenseCategories.find(cat => cat.id === selectedInvoice.category);
                      return category ? category.name : 'Dépense';
                    })()}
                </div>
                <div className="text-sm text-gray-600">Montant: {formatCurrency(selectedInvoice.amount)}</div>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Numéro de chèque *
                  </label>
                  <input
                    type="text"
                    required
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="CHK-0001"
                    value={checkData.checkNumber}
                    onChange={(e) => handleCheckInputChange('checkNumber', e.target.value)}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Banque *
                  </label>
                  <input
                    type="text"
                    required
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Nom de la banque"
                    value={checkData.bank}
                    onChange={(e) => handleCheckInputChange('bank', e.target.value)}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Date d'émission *
                  </label>
                  <input
                    type="date"
                    required
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    value={checkData.emissionDate}
                    onChange={(e) => handleCheckInputChange('emissionDate', e.target.value)}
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
                    value={checkData.amount}
                    onChange={(e) => handleCheckInputChange('amount', parseInt(e.target.value))}
                  />
                </div>
              </div>
              <div className="flex justify-end space-x-4 mt-6 pt-6 border-t">
                <button
                  type="button"
                  onClick={() => setShowCheckModal(false)}
                  className="px-4 py-2 text-gray-600 hover:text-gray-800"
                >
                  Annuler
                </button>
                <button
                  type="button"
                  onClick={handleSubmitCheck}
                  className="px-6 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg flex items-center space-x-2"
                >
                  <CreditCard className="w-4 h-4" />
                  <span>Créer le chèque</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}