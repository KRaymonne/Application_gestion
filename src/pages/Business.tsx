import React, { useState } from 'react';
import { PageHeader } from '../components/Common/PageHeader';
import { Card } from '../components/Common/Card';
import { Table } from '../components/Common/Table';
import { Button } from '../components/Common/Button';
import { useApp } from '../context/AppContext';
import { Business } from '../types';
import { Plus, Edit, Trash2, Search as SearchIcon, Download, FileText, FileSpreadsheet, Briefcase, TrendingUp, Save, X } from 'lucide-react';

export function BusinessPage() {
  const { state, addBusiness, deleteBusiness } = useApp();
  const [activeTab, setActiveTab] = useState('search');
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [isDeleting, setIsDeleting] = useState<string | null>(null);
  
  // État pour le formulaire de création
  const [businessForm, setBusinessForm] = useState({
    businessId: '',
    name: '',
    status: '',
    client: '',
    contact: '',
    startDate: '',
    endDate: '',
    estimatedCost: '',
    salePrice: '',
    comment: '',
    progress: 0
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setBusinessForm(prev => ({ ...prev, [name]: value }));
  };

  const handleDeleteBusiness = async (id: string) => {
    if (!window.confirm('Êtes-vous sûr de vouloir supprimer cette affaire ?')) return;
    
    setIsDeleting(id);
    try {
      await deleteBusiness(id);
    } catch (error) {
      console.error('Erreur lors de la suppression:', error);
    } finally {
      setIsDeleting(null);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Générer une nouvelle affaire
    const newBusiness = {
      id: Date.now().toString(),
      name: businessForm.name,
      client: businessForm.client,
      value: parseFloat(businessForm.salePrice) || 0,
      status: businessForm.status as 'prospect' | 'negotiation' | 'won' | 'lost',
      progress: parseInt(businessForm.progress.toString()) || 0,
      startDate: businessForm.startDate || new Date().toISOString().split('T')[0],
      expectedCloseDate: businessForm.endDate || new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      createdAt: new Date().toISOString()
    };
    
    addBusiness(newBusiness);
    
    // Réinitialiser le formulaire
    setBusinessForm({
      businessId: '',
      name: '',
      status: '',
      client: '',
      contact: '',
      startDate: '',
      endDate: '',
      estimatedCost: '',
      salePrice: '',
      comment: '',
      progress: 0
    });
    
    // Revenir à l'onglet recherche
    setActiveTab('search');
  };

  // Les données d'affaires filtrées pour la table de résultats
  const filteredBusinesses = state.businesses.filter(business => {
    const matchesSearch = business.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      business.client.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || business.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  const totalValue = state.businesses.reduce((sum, business) => sum + business.value, 0);
  const wonDeals = state.businesses.filter(b => b.status === 'won');
  const activeDeals = state.businesses.filter(b => b.status === 'negotiation' || b.status === 'prospect');

  const columns = [
    {
      key: 'name',
      title: 'Affaire',
      render: (_: any, record: Business) => (
        <div className="flex items-center">
          <Briefcase className="w-8 h-8 text-blue-600 mr-3" />
          <div>
            <div className="font-medium">{record.name}</div>
            <div className="text-sm text-gray-500">{record.client}</div>
          </div>
        </div>
      ),
    },
    {
      key: 'value',
      title: 'Valeur',
      render: (value: number) => `€${value.toLocaleString()}`,
    },
    {
      key: 'status',
      title: 'Statut',
      render: (value: string) => {
        const statusColors = {
          prospect: 'bg-yellow-100 text-yellow-800',
          negotiation: 'bg-blue-100 text-blue-800',
          won: 'bg-green-100 text-green-800',
          lost: 'bg-red-100 text-red-800',
        };
        
        const statusLabels = {
          prospect: 'Prospect',
          negotiation: 'Négociation',
          won: 'Gagnée',
          lost: 'Perdue',
        };
        
        return (
          <span className={`px-2 py-1 text-xs font-medium rounded-full ${statusColors[value as keyof typeof statusColors]}`}>
            {statusLabels[value as keyof typeof statusLabels]}
          </span>
        );
      },
    },
    {
      key: 'progress',
      title: 'Progression',
      render: (value: number) => (
        <div className="w-full">
          <div className="w-full bg-gray-200 rounded-full h-2 mb-1">
            <div 
              className="bg-blue-600 h-2 rounded-full transition-all duration-300" 
              style={{ width: `${value}%` }}
            ></div>
          </div>
          <span className="text-xs text-gray-600">{value}%</span>
        </div>
      ),
    },
    {
      key: 'startDate',
      title: 'Date de début',
      render: (value: string) => new Date(value).toLocaleDateString('fr-FR'),
    },
    {
      key: 'expectedCloseDate',
      title: 'Clôture prévue',
      render: (value: string) => new Date(value).toLocaleDateString('fr-FR'),
    },
    {
      key: 'actions',
      title: 'Actions',
      render: (_: any, record: Business) => (
        <div className="flex space-x-2">
          <Button variant="secondary" size="sm" icon={Edit}>
            Modifier
          </Button>
          <Button 
            variant="danger" 
            size="sm" 
            icon={Trash2}
            onClick={() => handleDeleteBusiness(record.id)}
            disabled={isDeleting === record.id}
            loading={isDeleting === record.id}
          >
            {isDeleting === record.id ? 'Suppression...' : 'Supprimer'}
          </Button>
        </div>
      ),
    },
  ];

  const renderContent = () => {
    if (activeTab === 'search') {
      return (
        <div className="p-6">
          <h2 className="text-xl font-semibold text-gray-700 mb-4">Rechercher une affaire</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            <div>
              <label htmlFor="searchTerm" className="block text-sm font-medium text-gray-700 mb-1">Recherche</label>
              <input 
                type="text" 
                id="searchTerm" 
                placeholder="Nom d'affaire ou client..."
                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div>
              <label htmlFor="statusFilter" className="block text-sm font-medium text-gray-700 mb-1">Statut de l'affaire</label>
              <select 
                id="statusFilter" 
                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <option value="all">Tous les statuts</option>
                <option value="prospect">Prospect</option>
                <option value="negotiation">Négociation</option>
                <option value="won">Gagnée</option>
                <option value="lost">Perdue</option>
              </select>
            </div>
          </div>
          <div className="mt-8">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold text-gray-700">Résultats de recherche</h2>
              <span className="text-sm text-gray-500">
                {filteredBusinesses.length} affaire(s) trouvée(s)
              </span>
            </div>
            
            {filteredBusinesses.length > 0 ? (
              <>
                <Table
                  data={filteredBusinesses}
                  columns={columns}
                />
                <div className="flex justify-end mt-4 space-x-2">
                  <Button variant="secondary" icon={FileText}>PDF</Button>
                  <Button variant="secondary" icon={FileSpreadsheet}>EXCEL</Button>
                  <Button variant="secondary" icon={Download}>CSV</Button>
                </div>
              </>
            ) : (
              <div className="text-center py-8 bg-gray-50 rounded-lg">
                <Briefcase className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500">Aucune affaire trouvée</p>
                <Button 
                  variant="primary" 
                  className="mt-4"
                  icon={Plus}
                  onClick={() => setActiveTab('creation')}
                >
                  Créer une affaire
                </Button>
              </div>
            )}
          </div>
        </div>
      );
    }

    if (activeTab === 'creation') {
      return (
        <div className="p-6">
          <h2 className="text-xl font-semibold text-gray-700 mb-6">Créer une nouvelle affaire</h2>
          <form onSubmit={handleSubmit}>
            <div className="flex justify-end space-x-4 mb-6">
              <Button type="submit" variant="primary" icon={Save}>Enregistrer</Button>
              <Button type="button" variant="secondary" onClick={() => setActiveTab('search')} icon={X}>Annuler</Button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">N° d'ID Affaire</label>
                  <input 
                    type="text" 
                    name="businessId"
                    value={businessForm.businessId}
                    onChange={handleInputChange}
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500" 
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Nom de l'affaire <span className="text-red-500">*</span></label>
                  <input 
                    type="text" 
                    name="name"
                    value={businessForm.name}
                    onChange={handleInputChange}
                    required
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500" 
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Statut de l'affaire <span className="text-red-500">*</span></label>
                  <select 
                    name="status"
                    value={businessForm.status}
                    onChange={handleInputChange}
                    required
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="">Choisir</option>
                    <option value="prospect">Prospect</option>
                    <option value="negotiation">Négociation</option>
                    <option value="won">Gagnée</option>
                    <option value="lost">Perdue</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Client <span className="text-red-500">*</span></label>
                  <select 
                    name="client"
                    value={businessForm.client}
                    onChange={handleInputChange}
                    required
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="">Choisir</option>
                    <option value="Client 1">Client 1</option>
                    <option value="Client 2">Client 2</option>
                    <option value="Client 3">Client 3</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Contact</label>
                  <select 
                    name="contact"
                    value={businessForm.contact}
                    onChange={handleInputChange}
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="">Choisir</option>
                    <option value="Contact 1">Contact 1</option>
                    <option value="Contact 2">Contact 2</option>
                    <option value="Contact 3">Contact 3</option>
                  </select>
                </div>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Date de début</label>
                  <input 
                    type="date" 
                    name="startDate"
                    value={businessForm.startDate}
                    onChange={handleInputChange}
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500" 
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Date de fin prévue</label>
                  <input 
                    type="date" 
                    name="endDate"
                    value={businessForm.endDate}
                    onChange={handleInputChange}
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500" 
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Progression (%)</label>
                  <input 
                    type="range" 
                    name="progress"
                    min="0"
                    max="100"
                    value={businessForm.progress}
                    onChange={handleInputChange}
                    className="mt-1 block w-full"
                  />
                  <span className="text-sm text-gray-600">{businessForm.progress}%</span>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Coût estimé (CFA)</label>
                  <input 
                    type="number" 
                    name="estimatedCost"
                    value={businessForm.estimatedCost}
                    onChange={handleInputChange}
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500" 
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Prix de vente (CFA) <span className="text-red-500">*</span></label>
                  <input 
                    type="number" 
                    name="salePrice"
                    value={businessForm.salePrice}
                    onChange={handleInputChange}
                    required
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500" 
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Commentaire</label>
                  <textarea 
                    name="comment"
                    value={businessForm.comment}
                    onChange={handleInputChange}
                    rows={3}
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                  ></textarea>
                </div>
              </div>
            </div>
          </form>
        </div>
      );
    }
  };

  return (
    <div>
      <PageHeader 
        title="Suivi des Affaires"
        subtitle="Gérez vos opportunités commerciales et leur progression"
        actions={
          <Button 
            icon={Plus} 
            onClick={() => setActiveTab('creation')}
            variant="primary"
          >
            Nouvelle affaire
          </Button>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
        <Card>
          <div className="text-center p-4">
            <div className="text-2xl font-bold text-blue-600">
              {activeDeals.length}
            </div>
            <div className="text-sm text-gray-600">Affaires actives</div>
          </div>
        </Card>
        <Card>
          <div className="text-center p-4">
            <div className="text-2xl font-bold text-green-600">
              {wonDeals.length}
            </div>
            <div className="text-sm text-gray-600">Affaires gagnées</div>
          </div>
        </Card>
        <Card>
          <div className="text-center p-4">
            <div className="text-2xl font-bold text-purple-600">
              €{totalValue.toLocaleString()}
            </div>
            <div className="text-sm text-gray-600">Valeur totale</div>
          </div>
        </Card>
        <Card>
          <div className="text-center p-4">
            <div className="text-2xl font-bold text-orange-600 flex items-center justify-center">
              <TrendingUp className="w-6 h-6 mr-1" />
              {state.businesses.length > 0 ? Math.round((wonDeals.length / state.businesses.length) * 100) : 0}%
            </div>
            <div className="text-sm text-gray-600">Taux de réussite</div>
          </div>
        </Card>
      </div>

      <Card>
        <div className="flex border-b border-gray-200">
          <button className={`px-4 py-2 font-medium ${activeTab === 'search' ? 'border-b-2 border-blue-600 text-blue-600' : 'text-gray-500 hover:text-gray-700'}`} onClick={() => setActiveTab('search')}>
            Recherche
          </button>
          <button className={`px-4 py-2 font-medium ${activeTab === 'creation' ? 'border-b-2 border-blue-600 text-blue-600' : 'text-gray-500 hover:text-gray-700'}`} onClick={() => setActiveTab('creation')}>
            Création
          </button>
        </div>
        {renderContent()}
      </Card>
    </div>
  );
}