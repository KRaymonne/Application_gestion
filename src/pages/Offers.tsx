import React, { useState, useEffect } from 'react';
import { PageHeader } from '../components/Common/PageHeader';
import { Card } from '../components/Common/Card';
import { Table } from '../components/Common/Table';
import { Button } from '../components/Common/Button';
import { useApp } from '../context/AppContext';
import { Offer } from '../types';
import { Plus, Edit, Trash2, Search as SearchIcon, Download, FileText, FileSpreadsheet, Package, Eye, Save, X } from 'lucide-react';

export function Offers() {
  const { state, addOffer, deleteOffer } = useApp();
  const [activeTab, setActiveTab] = useState('ami');
  const [activeSubTab, setActiveSubTab] = useState('recherche');
  const [searchTerm, setSearchTerm] = useState('');
  const [isDeleting, setIsDeleting] = useState<string | null>(null);
  
  // États pour les formulaires
  const [amiForm, setAmiForm] = useState({
    activityCode: '',
    depositDate: '',
    name: '',
    client: '',
    contact: '',
    submissionDate: '',
    object: '',
    status: '',
    comment: ''
  });
  
  const [daoForm, setDaoForm] = useState({
    activityCode: '',
    transmissionDate: '',
    daoNumber: '',
    client: '',
    contact: '',
    submissionDate: '',
    submissionType: '',
    object: '',
    status: '',
    conversionRate: '',
    comment: ''
  });
  
  const [devisForm, setDevisForm] = useState({
    indexNumber: '',
    status: '',
    client: '',
    amount: '',
    validityDate: '',
    description: ''
  });

  // Données fictives pour les tableaux
  const [amiData, setAmiData] = useState<Offer[]>([]);
  const [daoData, setDaoData] = useState<Offer[]>([]);
  const [devisData, setDevisData] = useState<Offer[]>([]);

  // Initialiser les données fictives
  useEffect(() => {
    // Données fictives AMI
    setAmiData([
      {
        id: '1',
        activityCode: 'AMI-001',
        depositDate: '2023-01-15',
        name: 'Construction Bâtiment A',
        client: 'Société Immobilière',
        contact: 'Jean Dupont',
        submissionDate: '2023-02-20',
        object: 'Construction dun immeuble de bureaux',
        status: 'Candidature',
        comment: 'En attente de réponse',
        category: 'AMI',
        createdAt: '2023-01-10T00:00:00.000Z'
      },
      {
        id: '2',
        activityCode: 'AMI-002',
        depositDate: '2023-02-10',
        name: 'Réseau Routier',
        client: 'Ministère des Transports',
        contact: 'Marie Martin',
        submissionDate: '2023-03-15',
        object: 'Aménagement dune route nationale',
        status: 'Retenue',
        comment: 'Offre sélectionnée',
        category: 'AMI',
        createdAt: '2023-02-05T00:00:00.000Z'
      },
      {
        id: '3',
        activityCode: 'AMI-003',
        depositDate: '2023-03-05',
        name: 'Équipement Hospitalier',
        client: 'CHU Régional',
        contact: 'Pierre Bernard',
        submissionDate: '2023-04-10',
        object: 'Fourniture déquipements médicaux',
        status: 'En Etude',
        comment: 'En cours dévaluation',
        category: 'AMI',
        createdAt: '2023-03-01T00:00:00.000Z'
      }
    ]);

    // Données fictives DAO
    setDaoData([
      {
        id: '4',
        activityCode: 'DAO-001',
        transmissionDate: '2023-01-20',
        daoNumber: 'DAO-2023-001',
        client: 'FER',
        contact: 'contact1',
        submissionDate: '2023-02-25',
        submissionType: 'TTC',
        object: 'Construction dun pont',
        status: 'Candidature',
        conversionRate: '30%',
        comment: 'Projet en cours',
        category: 'DAO',
        createdAt: '2023-01-15T00:00:00.000Z'
      },
      {
        id: '5',
        activityCode: 'DAO-002',
        transmissionDate: '2023-02-15',
        daoNumber: 'DAO-2023-002',
        client: 'KIDI COTE D\'IVOIRE',
        contact: 'contact2',
        submissionDate: '2023-03-20',
        submissionType: 'Groupement',
        object: 'Aménagement urbain',
        status: 'Retenue',
        conversionRate: '80%',
        comment: 'Offre acceptée',
        category: 'DAO',
        createdAt: '2023-02-10T00:00:00.000Z'
      },
      {
        id: '6',
        activityCode: 'DAO-003',
        transmissionDate: '2023-03-10',
        daoNumber: 'DAO-2023-003',
        client: 'BTP CONTRACTING CI',
        contact: 'contact3',
        submissionDate: '2023-04-15',
        submissionType: 'TTC',
        object: 'Construction d\'un complexe sportif',
        status: 'Soumission',
        conversionRate: '50%',
        comment: 'En attente de décision',
        category: 'DAO',
        createdAt: '2023-03-05T00:00:00.000Z'
      }
    ]);

    // Données fictives Devis
    setDevisData([
      {
        id: '7',
        indexNumber: 'DEV-001',
        client: 'Client A',
        amount: '15000',
        validityDate: '2023-06-30',
        status: 'En cours',
        description: 'Travaux de rénovation',
        category: 'DEVIS',
        createdAt: '2023-04-01T00:00:00.000Z'
      },
      {
        id: '8',
        indexNumber: 'DEV-002',
        client: 'Client B',
        amount: '25000',
        validityDate: '2023-07-15',
        status: 'Accepté',
        description: 'Construction d\'une extension',
        category: 'DEVIS',
        createdAt: '2023-04-10T00:00:00.000Z'
      },
      {
        id: '9',
        indexNumber: 'DEV-003',
        client: 'Client C',
        amount: '8000',
        validityDate: '2023-05-20',
        status: 'Refusé',
        description: 'Installation électrique',
        category: 'DEVIS',
        createdAt: '2023-04-15T00:00:00.000Z'
      }
    ]);
  }, []);

  // Colonnes spécifiques AMI
  const amiColumns = [
    { key: 'activityCode', title: 'Code activité' },
    { key: 'depositDate', title: 'Date dépôt' },
    { key: 'name', title: 'Nom' },
    { key: 'client', title: 'Client' },
    { key: 'contact', title: 'Contact' },
    { key: 'submissionDate', title: 'Date soumission' },
    { key: 'object', title: 'Objet' },
    { key: 'status', title: 'État' },
    { key: 'comment', title: 'Commentaire' },
    {
      key: 'actions',
      title: 'Actions',
      render: (_: any, record: Offer) => (
        <div className="flex space-x-2">
          <Button variant="secondary" size="sm" icon={Edit}>Modifier</Button>
          <Button
            variant="danger"
            size="sm"
            icon={Trash2}
            onClick={() => handleDeleteOffer(record.id)}
            disabled={isDeleting === record.id}
            loading={isDeleting === record.id}
          >
            {isDeleting === record.id ? 'Suppression...' : 'Supprimer'}
          </Button>
        </div>
      ),
    },
  ];

  // Colonnes spécifiques DAO
  const daoColumns = [
    { key: 'activityCode', title: 'Code activité' },
    { key: 'transmissionDate', title: 'Date transmission' },
    { key: 'daoNumber', title: 'N° DAO' },
    { key: 'client', title: 'Client' },
    { key: 'contact', title: 'Contact' },
    { key: 'submissionDate', title: 'Date soumission' },
    { key: 'submissionType', title: 'Type soumission' },
    { key: 'object', title: 'Objet' },
    { key: 'status', title: 'État' },
    { key: 'conversionRate', title: 'Taux de transformation' },
    { key: 'comment', title: 'Commentaire' },
    {
      key: 'actions',
      title: 'Actions',
      render: (_: any, record: Offer) => (
        <div className="flex space-x-2">
          <Button variant="secondary" size="sm" icon={Edit}>Modifier</Button>
          <Button
            variant="danger"
            size="sm"
            icon={Trash2}
            onClick={() => handleDeleteOffer(record.id)}
            disabled={isDeleting === record.id}
            loading={isDeleting === record.id}
          >
            {isDeleting === record.id ? 'Suppression...' : 'Supprimer'}
          </Button>
        </div>
      ),
    },
  ];

  // Colonnes spécifiques Devis
  const devisColumns = [
    { key: 'indexNumber', title: 'N° Index' },
    { key: 'client', title: 'Client' },
    { key: 'amount', title: 'Montant (€)' },
    { key: 'validityDate', title: 'Date validité' },
    { key: 'status', title: 'État' },
    { key: 'description', title: 'Description' },
    {
      key: 'actions',
      title: 'Actions',
      render: (_: any, record: Offer) => (
        <div className="flex space-x-2">
          <Button variant="secondary" size="sm" icon={Edit}>Modifier</Button>
          <Button
            variant="danger"
            size="sm"
            icon={Trash2}
            onClick={() => handleDeleteOffer(record.id)}
            disabled={isDeleting === record.id}
            loading={isDeleting === record.id}
          >
            {isDeleting === record.id ? 'Suppression...' : 'Supprimer'}
          </Button>
        </div>
      ),
    },
  ];

  // Gestionnaires d'événements pour les formulaires
  const handleAmiInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setAmiForm(prev => ({ ...prev, [name]: value }));
  };

  const handleDaoInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setDaoForm(prev => ({ ...prev, [name]: value }));
  };

  const handleDevisInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setDevisForm(prev => ({ ...prev, [name]: value }));
  };

  // Suppression d'une offre
  const handleDeleteOffer = async (id: string) => {
    if (!window.confirm('Êtes-vous sûr de vouloir supprimer cette offre ?')) return;
    
    setIsDeleting(id);
    try {
      await deleteOffer(id);
      // Supprimer également des données fictives
      if (activeTab === 'ami') {
        setAmiData(prev => prev.filter(item => item.id !== id));
      } else if (activeTab === 'dao') {
        setDaoData(prev => prev.filter(item => item.id !== id));
      } else if (activeTab === 'devis') {
        setDevisData(prev => prev.filter(item => item.id !== id));
      }
    } catch (error) {
      console.error('Erreur lors de la suppression:', error);
    } finally {
      setIsDeleting(null);
    }
  };

  // Réinitialisation des formulaires
  const resetForms = () => {
    setAmiForm({
      activityCode: '',
      depositDate: '',
      name: '',
      client: '',
      contact: '',
      submissionDate: '',
      object: '',
      status: '',
      comment: ''
    });
    
    setDaoForm({
      activityCode: '',
      transmissionDate: '',
      daoNumber: '',
      client: '',
      contact: '',
      submissionDate: '',
      submissionType: '',
      object: '',
      status: '',
      conversionRate: '',
      comment: ''
    });
    
    setDevisForm({
      indexNumber: '',
      status: '',
      client: '',
      amount: '',
      validityDate: '',
      description: ''
    });
  };

  // Soumission des formulaires
  const handleSubmit = (e: React.FormEvent, formType: string) => {
    e.preventDefault();
    
    // Création de la nouvelle offre selon le type
    let newOffer;
    
    if (formType === 'ami') {
      newOffer = {
        id: Date.now().toString(),
        activityCode: amiForm.activityCode,
        depositDate: amiForm.depositDate,
        name: amiForm.name,
        client: amiForm.client,
        contact: amiForm.contact,
        submissionDate: amiForm.submissionDate,
        object: amiForm.object,
        status: amiForm.status,
        comment: amiForm.comment,
        category: 'AMI',
        createdAt: new Date().toISOString()
      };
      // Ajouter aux données fictives
      setAmiData(prev => [...prev, newOffer]);
    } else if (formType === 'dao') {
      newOffer = {
        id: Date.now().toString(),
        activityCode: daoForm.activityCode,
        transmissionDate: daoForm.transmissionDate,
        daoNumber: daoForm.daoNumber,
        client: daoForm.client,
        contact: daoForm.contact,
        submissionDate: daoForm.submissionDate,
        submissionType: daoForm.submissionType,
        object: daoForm.object,
        status: daoForm.status,
        conversionRate: daoForm.conversionRate,
        comment: daoForm.comment,
        category: 'DAO',
        createdAt: new Date().toISOString()
      };
      // Ajouter aux données fictives
      setDaoData(prev => [...prev, newOffer]);
    } else {
      newOffer = {
        id: Date.now().toString(),
        indexNumber: devisForm.indexNumber,
        client: devisForm.client,
        amount: parseFloat(devisForm.amount) || 0,
        validityDate: devisForm.validityDate,
        status: devisForm.status,
        description: devisForm.description,
        category: 'DEVIS',
        createdAt: new Date().toISOString()
      };
      // Ajouter aux données fictives
      setDevisData(prev => [...prev, newOffer]);
    }
    
    addOffer(newOffer);
    resetForms();
    setActiveSubTab('recherche');
  };

  // Filtrage des offres
  const getFilteredOffers = () => {
    let data;
    if (activeTab === 'ami') {
      data = amiData;
    } else if (activeTab === 'dao') {
      data = daoData;
    } else {
      data = devisData;
    }
    
    if (!searchTerm) return data;
    
    return data.filter(offer => {
      return Object.values(offer).some(value => 
        String(value).toLowerCase().includes(searchTerm.toLowerCase())
      );
    });
  };

  const filteredOffers = getFilteredOffers();

  // Contenu de l'onglet recherche
  const renderSearchContent = () => {
    const categoryLabel = activeTab === 'ami' ? 'AMI' : activeTab === 'dao' ? 'DAO' : 'DEVIS';
    const searchPlaceholder = `Rechercher un ${categoryLabel}...`;
    
    // Sélection des colonnes selon le type actif
    const currentColumns = activeTab === 'ami' 
      ? amiColumns 
      : activeTab === 'dao' 
        ? daoColumns 
        : devisColumns;

    return (
      <div className="p-6">
        {/* Barre de recherche */}
        <div className="flex gap-4 mb-6">
          <div className="flex-1">
            <div className="relative">
              <SearchIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input 
                type="text" 
                placeholder={searchPlaceholder}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
          <Button variant="primary" icon={SearchIcon}>
            Rechercher
          </Button>
        </div>
        
        {/* Boutons d'exportation */}
        <div className="flex justify-end mb-4 space-x-2">
          <Button variant="secondary" size="sm" icon={FileText}>
            Exporter PDF
          </Button>
          <Button variant="secondary" size="sm" icon={FileSpreadsheet}>
            Exporter Excel
          </Button>
        </div>
        
        <div className="mt-4">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-medium text-gray-700">
              {filteredOffers.length === 0 ? 'Aucun résultat trouvé' : 'Résultats de recherche'}
            </h3>
            <span className="text-sm text-gray-500">
              {filteredOffers.length} {categoryLabel}(s) trouvé(s)
            </span>
          </div>
          
          {filteredOffers.length > 0 ? (
            <Table
              data={filteredOffers}
              columns={currentColumns}
            />
          ) : (
            <div className="text-center py-12 bg-gray-50 rounded-lg">
              <Package className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-500 text-lg mb-2">Aucun {categoryLabel} trouvé</p>
              <p className="text-gray-400 text-sm mb-4">Essayez de modifier vos critères de recherche</p>
              <Button 
                variant="primary" 
                icon={Plus}
                onClick={() => setActiveSubTab('creation')}
              >
                Créer un {categoryLabel}
              </Button>
            </div>
          )}
        </div>
      </div>
    );
  };

  // Contenu de l'onglet création
  const renderCreationContent = () => {
    switch (activeTab) {
      case 'ami':
        return (
          <div className="p-6">
            <h2 className="text-xl font-semibold text-gray-700 mb-6">Créer un nouvel AMI</h2>
            <form onSubmit={(e) => handleSubmit(e, 'ami')}>
              <div className="flex justify-end space-x-4 mb-6">
                <Button type="submit" variant="primary" icon={Save}>Enregistrer</Button>
                <Button type="button" variant="secondary" onClick={() => { setActiveSubTab('recherche'); resetForms(); }} icon={X}>Annuler</Button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Code activité</label>
                    <input 
                      type="text" 
                      name="activityCode"
                      value={amiForm.activityCode}
                      onChange={handleAmiInputChange}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500" 
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Date Dépôt</label>
                    <input 
                      type="date" 
                      name="depositDate"
                      value={amiForm.depositDate}
                      onChange={handleAmiInputChange}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500" 
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Nom</label>
                    <input 
                      type="text" 
                      name="name"
                      value={amiForm.name}
                      onChange={handleAmiInputChange}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500" 
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Client</label>
                    <input 
                      type="text" 
                      name="client"
                      value={amiForm.client}
                      onChange={handleAmiInputChange}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500" 
                    />
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Contact</label>
                    <input 
                      type="text" 
                      name="contact"
                      value={amiForm.contact}
                      onChange={handleAmiInputChange}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500" 
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Date de soumission</label>
                    <input 
                      type="date" 
                      name="submissionDate"
                      value={amiForm.submissionDate}
                      onChange={handleAmiInputChange}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500" 
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Objet</label>
                    <textarea 
                      name="object"
                      value={amiForm.object}
                      onChange={handleAmiInputChange}
                      rows={3}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                    ></textarea>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">État</label>
                    <select 
                      name="status"
                      value={amiForm.status}
                      onChange={handleAmiInputChange}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option value="">Choisir</option>
                      <option value="Candidature">Candidature</option>
                      <option value="En Etude">En Etude</option>
                      <option value="En Attente">En Attente</option>
                      <option value="Retenue">Retenue</option>
                      <option value="Soumission">Soumission</option>
                      <option value="Pas de suite">Pas de suite</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Commentaire</label>
                    <textarea 
                      name="comment"
                      value={amiForm.comment}
                      onChange={handleAmiInputChange}
                      rows={3}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                    ></textarea>
                  </div>
                </div>
              </div>
            </form>
          </div>
        );
      case 'dao':
        return (
          <div className="p-6">
            <h2 className="text-xl font-semibold text-gray-700 mb-6">Créer un nouveau DAO</h2>
            <form onSubmit={(e) => handleSubmit(e, 'dao')}>
              <div className="flex justify-end space-x-4 mb-6">
                <Button type="submit" variant="primary" icon={Save}>Enregistrer</Button>
                <Button type="button" variant="secondary" onClick={() => { setActiveSubTab('recherche'); resetForms(); }} icon={X}>Annuler</Button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Code activité</label>
                    <input 
                      type="text" 
                      name="activityCode"
                      value={daoForm.activityCode}
                      onChange={handleDaoInputChange}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500" 
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Date Transmission</label>
                    <input 
                      type="date" 
                      name="transmissionDate"
                      value={daoForm.transmissionDate}
                      onChange={handleDaoInputChange}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500" 
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">N° DAO</label>
                    <input 
                      type="text" 
                      name="daoNumber"
                      value={daoForm.daoNumber}
                      onChange={handleDaoInputChange}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500" 
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Client</label>
                    <select 
                      name="client"
                      value={daoForm.client}
                      onChange={handleDaoInputChange}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option value="">Choisir</option>
                      <option value="FER">FER</option>
                      <option value="KIDI COTE D'IVOIRE">KIDI COTE D'IVOIRE</option>
                      <option value="BTP CONTRACTING CI">BTP CONTRACTING CI</option>
                      <option value="BESBAC CI">BESBAC CI</option>
                      <option value="SOCOTRA">SOCOTRA</option>
                      <option value="PETROCI">PETROCI</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Contact</label>
                    <select 
                      name="contact"
                      value={daoForm.contact}
                      onChange={handleDaoInputChange}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option value="">Choisir</option>
                      <option value="contact1">Contact 1</option>
                      <option value="contact2">Contact 2</option>
                      <option value="contact3">Contact 3</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Date soumission</label>
                    <input 
                      type="date" 
                      name="submissionDate"
                      value={daoForm.submissionDate}
                      onChange={handleDaoInputChange}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500" 
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Type Soumission</label>
                    <select 
                      name="submissionType"
                      value={daoForm.submissionType}
                      onChange={handleDaoInputChange}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option value="">Choisir</option>
                      <option value="TTC">TTC</option>
                      <option value="Groupement">Groupement</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Objet</label>
                    <textarea 
                      name="object"
                      value={daoForm.object}
                      onChange={handleDaoInputChange}
                      rows={3}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                    ></textarea>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">État</label>
                    <select 
                      name="status"
                      value={daoForm.status}
                      onChange={handleDaoInputChange}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option value="">Choisir</option>
                      <option value="Candidature">Candidature</option>
                      <option value="En Etude">En Etude</option>
                      <option value="En Attente">En Attente</option>
                      <option value="Retenue">Retenue</option>
                      <option value="Soumission">Soumission</option>
                      <option value="Pas de suite">Pas de suite</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Taux de transformation</label>
                    <select 
                      name="conversionRate"
                      value={daoForm.conversionRate}
                      onChange={handleDaoInputChange}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option value="">Choisir</option>
                      <option value="10%">10%</option>
                      <option value="20%">20%</option>
                      <option value="30%">30%</option>
                      <option value="40%">40%</option>
                      <option value="50%">50%</option>
                      <option value="60%">60%</option>
                      <option value="70%">70%</option>
                      <option value="80%">80%</option>
                      <option value="90%">90%</option>
                      <option value="100%">100%</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Commentaire</label>
                    <textarea 
                      name="comment"
                      value={daoForm.comment}
                      onChange={handleDaoInputChange}
                      rows={3}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                    ></textarea>
                  </div>
                </div>
              </div>
            </form>
          </div>
        );
      case 'devis':
        return (
          <div className="p-6">
            <h2 className="text-xl font-semibold text-gray-700 mb-6">Créer un nouveau devis</h2>
            <form onSubmit={(e) => handleSubmit(e, 'devis')}>
              <div className="flex justify-end space-x-4 mb-6">
                <Button type="submit" variant="primary" icon={Save}>Enregistrer</Button>
                <Button type="button" variant="secondary" onClick={() => { setActiveSubTab('recherche'); resetForms(); }} icon={X}>Annuler</Button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">N° index</label>
                    <input 
                      type="text" 
                      name="indexNumber"
                      value={devisForm.indexNumber}
                      onChange={handleDevisInputChange}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500" 
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Client</label>
                    <input 
                      type="text" 
                      name="client"
                      value={devisForm.client}
                      onChange={handleDevisInputChange}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500" 
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Montant (€)</label>
                    <input 
                      type="number" 
                      name="amount"
                      value={devisForm.amount}
                      onChange={handleDevisInputChange}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500" 
                    />
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Date de validité</label>
                    <input 
                      type="date" 
                      name="validityDate"
                      value={devisForm.validityDate}
                      onChange={handleDevisInputChange}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500" 
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">État</label>
                    <select 
                      name="status"
                      value={devisForm.status}
                      onChange={handleDevisInputChange}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option value="">Choisir</option>
                      <option value="En cours">En cours</option>
                      <option value="Accepté">Accepté</option>
                      <option value="Refusé">Refusé</option>
                      <option value="Expiré">Expiré</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                    <textarea 
                      name="description"
                      value={devisForm.description}
                      onChange={handleDevisInputChange}
                      rows={4}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                    ></textarea>
                  </div>
                </div>
              </div>
            </form>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div>
      <PageHeader 
        title="Gestion des Offres"
        actions={
          <Button 
            icon={Plus} 
            onClick={() => setActiveSubTab('creation')}
            variant="primary"
          >
            Créer une offre
          </Button>
        }
      />
      
      <Card>
        {/* Onglets principaux Recherche/Création */}
        <div className="flex bg-gray-50 border-b border-gray-200">
          <button 
            className={`px-6 py-3 text-sm font-medium ${
              activeSubTab === 'recherche' 
                ? 'bg-white text-blue-600 border-b-2 border-blue-500' 
                : 'text-gray-600 hover:text-gray-800'
            }`} 
            onClick={() => setActiveSubTab('recherche')}
          >
            Recherche
          </button>
          <button 
            className={`px-6 py-3 text-sm font-medium ${
              activeSubTab === 'creation' 
                ? 'bg-white text-blue-600 border-b-2 border-blue-500' 
                : 'text-gray-600 hover:text-gray-800'
            }`} 
            onClick={() => setActiveSubTab('creation')}
          >
            Création
          </button>
        </div>
        
        {/* Onglets de types d'offres */}
        <div className="flex bg-white border-b border-gray-200">
          {activeSubTab === 'recherche' ? (
            <>
              <button 
                className={`px-6 py-2 text-sm ${
                  activeTab === 'ami' 
                    ? 'border-b-2 border-blue-500 text-blue-600' 
                    : 'text-gray-500 hover:text-gray-700'
                }`} 
                onClick={() => setActiveTab('ami')}
              >
                AMI
              </button>
              <button 
                className={`px-6 py-2 text-sm ${
                  activeTab === 'dao' 
                    ? 'border-b-2 border-blue-500 text-blue-600' 
                    : 'text-gray-500 hover:text-gray-700'
                }`} 
                onClick={() => setActiveTab('dao')}
              >
                DAO
              </button>
              <button 
                className={`px-6 py-2 text-sm ${
                  activeTab === 'devis' 
                    ? 'border-b-2 border-blue-500 text-blue-600' 
                    : 'text-gray-500 hover:text-gray-700'
                }`} 
                onClick={() => setActiveTab('devis')}
              >
                DEVIS
              </button>
            </>
          ) : (
            <>
              <button 
                className={`px-6 py-2 text-sm ${
                  activeTab === 'ami' 
                    ? 'border-b-2 border-blue-500 text-blue-600' 
                    : 'text-gray-500 hover:text-gray-700'
                }`} 
                onClick={() => setActiveTab('ami')}
              >
                Créer un AMI
              </button>
              <button 
                className={`px-6 py-2 text-sm ${
                  activeTab === 'dao' 
                    ? 'border-b-2 border-blue-500 text-blue-600' 
                    : 'text-gray-500 hover:text-gray-700'
                }`} 
                onClick={() => setActiveTab('dao')}
              >
                Créer un DAO
              </button>
              <button 
                className={`px-6 py-2 text-sm ${
                  activeTab === 'devis' 
                    ? 'border-b-2 border-blue-500 text-blue-600' 
                    : 'text-gray-500 hover:text-gray-700'
                }`} 
                onClick={() => setActiveTab('devis')}
              >
                Créer un DEVIS
              </button>
            </>
          )}
        </div>
        
        {/* Contenu selon l'onglet actif */}
        {activeSubTab === 'recherche' ? renderSearchContent() : renderCreationContent()}
      </Card>
    </div>
  );
}