import React, { useState, useEffect } from 'react';
import { PageHeader } from '../components/Common/PageHeader';
import { Card } from '../components/Common/Card';
import { Table } from '../components/Common/Table';
import { Button } from '../components/Common/Button';
import { useApp } from '../context/AppContext';
import { Equipment } from '../types';
import { Plus, Edit, Trash2, Search as SearchIcon, Download, FileText, FileSpreadsheet, Save, X } from 'lucide-react';

export function EquipmentPage() {
  const { state, deleteEquipment } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [activeMainTab, setActiveMainTab] = useState('search'); // Changé pour 'search' par défaut
  const [activeSearchTab, setActiveSearchTab] = useState('equipment'); // Nouvel état pour les onglets de recherche
  const [activeCreationTab, setActiveCreationTab] = useState('equipment'); // Nouvel état pour les onglets de création
  const [activeCalibrationTab, setActiveCalibrationTab] = useState('revision');
  const [activeFraisTab, setActiveFraisTab] = useState('maintenance');
  const [isDeleting, setIsDeleting] = useState<string | null>(null);
  
  // États pour les données fictives
  const [equipmentData, setEquipmentData] = useState<Equipment[]>([]);
  const [affectationData, setAffectationData] = useState<any[]>([]);
  const [revisionData, setRevisionData] = useState<any[]>([]);
  const [calibrationData, setCalibrationData] = useState<any[]>([]);
  const [maintenanceData, setMaintenanceData] = useState<any[]>([]);
  const [reparationData, setReparationData] = useState<any[]>([]);
  const [autresFraisData, setAutresFraisData] = useState<any[]>([]);
  
  // États pour les formulaires d'ajout
  const [formData, setFormData] = useState({
    category: '',
    brand: '',
    serialNumber: '',
    reference: '',
    purchaseAmount: '',
    status: '',
    version: '',
    supplier: '',
    observation: '',
    type: '',
    idNumber: '',
    internalCode: '',
    purchaseDate: '',
    deliveryDate: '',
    ownership: ''
  });
  
  // États pour les différents formulaires
  const [affectationForm, setAffectationForm] = useState({
    dateAchat: '',
    typeBadge: '',
    numeroBadge: '',
    description: '',
    montantAchat: '',
    dateMiseEnService: ''
  });
  const [revisionForm, setRevisionForm] = useState({
    reference: '',
    dateRevision: '',
    dateValidite: '',
    montant: '',
    fournisseur: ''
  });
  const [calibrationForm, setCalibrationForm] = useState({
    reference: '',
    dateCalibration: '',
    dateValidite: '',
    montant: '',
    fournisseur: ''
  });
  const [maintenanceForm, setMaintenanceForm] = useState({
    dateFrais: '',
    typeMaintenance: '',
    description: '',
    montant: '',
    fournisseur: ''
  });
  const [reparationForm, setReparationForm] = useState({
    dateFrais: '',
    typeReparation: '',
    description: '',
    montant: '',
    fournisseur: ''
  });
  const [autresFraisForm, setAutresFraisForm] = useState({
    dateFrais: '',
    typeFrais: '',
    description: '',
    montant: '',
    fournisseur: ''
  });

  // Initialiser les données fictives
  useEffect(() => {
    // Données fictives pour les équipements
    setEquipmentData([
      {
        id: '1',
        name: 'Station Totale Leica',
        type: 'STATION TOTALE',
        reference: 'ST-LEICA-001',
        category: 'MATÉRIELS TOPOGRAPHIQUES',
        brand: 'LEICA',
        supplier: 'DELUXE C',
        purchaseAmount: 2500000,
        purchaseDate: '2023-01-15',
        deliveryDate: '2023-02-10',
        registrationDate: '2023-01-15T00:00:00.000Z',
        status: 'Bon'
      },
      {
        id: '2',
        name: 'GPS Trimble R12',
        type: 'GPS',
        reference: 'GPS-TRIMBLE-002',
        category: 'MATÉRIELS TOPOGRAPHIQUES',
        brand: 'TRIMBLE',
        supplier: 'STIALA C',
        purchaseAmount: 3500000,
        purchaseDate: '2023-02-20',
        deliveryDate: '2023-03-15',
        registrationDate: '2023-02-20T00:00:00.000Z',
        status: 'Bon'
      },
      {
        id: '3',
        name: 'Niveau Optique',
        type: 'NIVEAU',
        reference: 'NIV-LEICA-003',
        category: 'MATÉRIELS TOPOGRAPHIQUES',
        brand: 'LEICA',
        supplier: 'DIGITOP',
        purchaseAmount: 1200000,
        purchaseDate: '2023-03-10',
        deliveryDate: '2023-03-25',
        registrationDate: '2023-03-10T00:00:00.000Z',
        status: 'En panne'
      }
    ]);
    // Données fictives pour les affectations
    setAffectationData([
      {
        id: '1',
        dateAchat: '2023-01-15',
        typeBadge: 'Carte',
        numeroBadge: 'C001',
        description: 'Carte d\'accès bureau',
        montantAchat: 5000,
        dateMiseEnService: '2023-01-20'
      },
      {
        id: '2',
        dateAchat: '2023-02-10',
        typeBadge: 'Badge',
        numeroBadge: 'B002',
        description: 'Badge d\'accès parking',
        montantAchat: 3500,
        dateMiseEnService: '2023-02-15'
      }
    ]);
    // Données fictives pour les révisions
    setRevisionData([
      {
        id: '1',
        reference: 'REV-001',
        dateRevision: '2023-01-10',
        dateValidite: '2024-01-10',
        montant: 50000,
        fournisseur: 'STIALIA'
      },
      {
        id: '2',
        reference: 'REV-002',
        dateRevision: '2023-02-15',
        dateValidite: '2024-02-15',
        montant: 75000,
        fournisseur: 'GEOTOP'
      }
    ]);
    // Données fictives pour les calibrations
    setCalibrationData([
      {
        id: '1',
        reference: 'CAL-001',
        dateCalibration: '2023-01-20',
        dateValidite: '2023-07-20',
        montant: 85000,
        fournisseur: 'GEOTOP'
      },
      {
        id: '2',
        reference: 'CAL-002',
        dateCalibration: '2023-02-25',
        dateValidite: '2023-08-25',
        montant: 95000,
        fournisseur: 'CODECI'
      }
    ]);
    // Données fictives pour les maintenances
    setMaintenanceData([
      {
        id: '1',
        dateFrais: '2023-01-12',
        typeMaintenance: 'Préventive',
        description: 'Nettoyage et calibrage',
        montant: 25000,
        fournisseur: 'STIALIA'
      },
      {
        id: '2',
        dateFrais: '2023-02-18',
        typeMaintenance: 'Préventive',
        description: 'Vérification des composants',
        montant: 35000,
        fournisseur: 'GEOTOP'
      }
    ]);
    // Données fictives pour les réparations
    setReparationData([
      {
        id: '1',
        dateFrais: '2023-01-25',
        typeReparation: 'Électronique',
        description: 'Remplacement écran',
        montant: 45000,
        fournisseur: 'CODECI'
      },
      {
        id: '2',
        dateFrais: '2023-02-28',
        typeReparation: 'Mécanique',
        description: 'Réparation du trépied',
        montant: 30000,
        fournisseur: 'STIALIA'
      }
    ]);
    // Données fictives pour les autres frais
    setAutresFraisData([
      {
        id: '1',
        dateFrais: '2023-01-30',
        typeFrais: 'Accessoires',
        description: 'Achat de câbles',
        montant: 15000,
        fournisseur: 'GEOTOP'
      },
      {
        id: '2',
        dateFrais: '2023-02-20',
        typeFrais: 'Consommables',
        description: 'Batteries de rechange',
        montant: 25000,
        fournisseur: 'CODECI'
      }
    ]);
  }, []);

  // Gestionnaires d'événements pour les formulaires
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleAffectationChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setAffectationForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleRevisionChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setRevisionForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleCalibrationChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setCalibrationForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleMaintenanceChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setMaintenanceForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleReparationChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setReparationForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleAutresFraisChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setAutresFraisForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleDeleteEquipment = async (id: string) => {
    if (!window.confirm('Êtes-vous sûr de vouloir supprimer cet élément ?')) return;
    
    setIsDeleting(id);
    try {
      await deleteEquipment(id);
      // Supprimer également des données fictives
      if (activeSearchTab === 'equipment') {
        setEquipmentData(prev => prev.filter(item => item.id !== id));
      } else if (activeSearchTab === 'affectations') {
        setAffectationData(prev => prev.filter(item => item.id !== id));
      } else if (activeSearchTab === 'calibration') {
        if (activeCalibrationTab === 'revision') {
          setRevisionData(prev => prev.filter(item => item.id !== id));
        } else {
          setCalibrationData(prev => prev.filter(item => item.id !== id));
        }
      } else if (activeSearchTab === 'frais') {
        if (activeFraisTab === 'maintenance') {
          setMaintenanceData(prev => prev.filter(item => item.id !== id));
        } else if (activeFraisTab === 'reparation') {
          setReparationData(prev => prev.filter(item => item.id !== id));
        } else {
          setAutresFraisData(prev => prev.filter(item => item.id !== id));
        }
      }
    } catch (error) {
      console.error('Erreur lors de la suppression:', error);
    } finally {
      setIsDeleting(null);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Créer un nouvel équipement avec les données du formulaire
    const newEquipment = {
      id: Date.now().toString(),
      name: `${formData.brand} ${formData.type}`,
      type: formData.type,
      reference: formData.reference || `REF-${Date.now()}`,
      category: formData.category,
      brand: formData.brand,
      supplier: formData.supplier,
      purchaseAmount: parseFloat(formData.purchaseAmount) || 0,
      purchaseDate: formData.purchaseDate,
      deliveryDate: formData.deliveryDate,
      registrationDate: new Date().toISOString(),
      status: formData.status || 'Bon'
    };
    
    // Ajouter aux données fictives
    setEquipmentData(prev => [...prev, newEquipment]);
    
    // Réinitialiser le formulaire
    setFormData({
      category: '',
      brand: '',
      serialNumber: '',
      reference: '',
      purchaseAmount: '',
      status: '',
      version: '',
      supplier: '',
      observation: '',
      type: '',
      idNumber: '',
      internalCode: '',
      purchaseDate: '',
      deliveryDate: '',
      ownership: ''
    });
  };

  const handleSaveAffectation = () => {
    // Créer une nouvelle affectation avec les données du formulaire
    const newAffectation = {
      id: Date.now().toString(),
      dateAchat: affectationForm.dateAchat,
      typeBadge: affectationForm.typeBadge,
      numeroBadge: affectationForm.numeroBadge,
      description: affectationForm.description,
      montantAchat: parseFloat(affectationForm.montantAchat) || 0,
      dateMiseEnService: affectationForm.dateMiseEnService
    };
    
    // Ajouter aux données fictives
    setAffectationData(prev => [...prev, newAffectation]);
    
    // Réinitialiser le formulaire
    setAffectationForm({
      dateAchat: '',
      typeBadge: '',
      numeroBadge: '',
      description: '',
      montantAchat: '',
      dateMiseEnService: ''
    });
  };

  const handleSaveRevision = () => {
    // Créer une nouvelle révision avec les données du formulaire
    const newRevision = {
      id: Date.now().toString(),
      reference: revisionForm.reference || `REV-${Date.now()}`,
      dateRevision: revisionForm.dateRevision,
      dateValidite: revisionForm.dateValidite,
      montant: parseFloat(revisionForm.montant) || 0,
      fournisseur: revisionForm.fournisseur
    };
    
    // Ajouter aux données fictives
    setRevisionData(prev => [...prev, newRevision]);
    
    // Réinitialiser le formulaire
    setRevisionForm({
      reference: '',
      dateRevision: '',
      dateValidite: '',
      montant: '',
      fournisseur: ''
    });
  };

  const handleSaveCalibration = () => {
    // Créer une nouvelle calibration avec les données du formulaire
    const newCalibration = {
      id: Date.now().toString(),
      reference: calibrationForm.reference || `CAL-${Date.now()}`,
      dateCalibration: calibrationForm.dateCalibration,
      dateValidite: calibrationForm.dateValidite,
      montant: parseFloat(calibrationForm.montant) || 0,
      fournisseur: calibrationForm.fournisseur
    };
    
    // Ajouter aux données fictives
    setCalibrationData(prev => [...prev, newCalibration]);
    
    // Réinitialiser le formulaire
    setCalibrationForm({
      reference: '',
      dateCalibration: '',
      dateValidite: '',
      montant: '',
      fournisseur: ''
    });
  };

  const handleSaveMaintenance = () => {
    // Créer une nouvelle maintenance avec les données du formulaire
    const newMaintenance = {
      id: Date.now().toString(),
      dateFrais: maintenanceForm.dateFrais,
      typeMaintenance: maintenanceForm.typeMaintenance,
      description: maintenanceForm.description,
      montant: parseFloat(maintenanceForm.montant) || 0,
      fournisseur: maintenanceForm.fournisseur
    };
    
    // Ajouter aux données fictives
    setMaintenanceData(prev => [...prev, newMaintenance]);
    
    // Réinitialiser le formulaire
    setMaintenanceForm({
      dateFrais: '',
      typeMaintenance: '',
      description: '',
      montant: '',
      fournisseur: ''
    });
  };

  const handleSaveReparation = () => {
    // Créer une nouvelle réparation avec les données du formulaire
    const newReparation = {
      id: Date.now().toString(),
      dateFrais: reparationForm.dateFrais,
      typeReparation: reparationForm.typeReparation,
      description: reparationForm.description,
      montant: parseFloat(reparationForm.montant) || 0,
      fournisseur: reparationForm.fournisseur
    };
    
    // Ajouter aux données fictives
    setReparationData(prev => [...prev, newReparation]);
    
    // Réinitialiser le formulaire
    setReparationForm({
      dateFrais: '',
      typeReparation: '',
      description: '',
      montant: '',
      fournisseur: ''
    });
  };

  const handleSaveAutresFrais = () => {
    // Créer un nouveau frais avec les données du formulaire
    const newAutresFrais = {
      id: Date.now().toString(),
      dateFrais: autresFraisForm.dateFrais,
      typeFrais: autresFraisForm.typeFrais,
      description: autresFraisForm.description,
      montant: parseFloat(autresFraisForm.montant) || 0,
      fournisseur: autresFraisForm.fournisseur
    };
    
    // Ajouter aux données fictives
    setAutresFraisData(prev => [...prev, newAutresFrais]);
    
    // Réinitialiser le formulaire
    setAutresFraisForm({
      dateFrais: '',
      typeFrais: '',
      description: '',
      montant: '',
      fournisseur: ''
    });
  };

  // Filtrer les données en fonction de la recherche et du filtre
  const getFilteredData = () => {
    let data;
    
    if (activeSearchTab === 'equipment') {
      data = equipmentData;
    } else if (activeSearchTab === 'affectations') {
      data = affectationData;
    } else if (activeSearchTab === 'calibration') {
      if (activeCalibrationTab === 'revision') {
        data = revisionData;
      } else {
        data = calibrationData;
      }
    } else if (activeSearchTab === 'frais') {
      if (activeFraisTab === 'maintenance') {
        data = maintenanceData;
      } else if (activeFraisTab === 'reparation') {
        data = reparationData;
      } else {
        data = autresFraisData;
      }
    } else {
      return [];
    }
    
    if (!searchTerm) return data;
    
    return data.filter(item => {
      return Object.values(item).some(value => 
        String(value).toLowerCase().includes(searchTerm.toLowerCase())
      );
    });
  };

  const filteredData = getFilteredData();

  // Définir les colonnes pour chaque type de tableau
  const equipmentColumns = [
    { 
      key: 'enregistreLe', 
      title: 'Enregistré le', 
      render: (value: any, record: Equipment) => 
        <span>{new Date(record.registrationDate).toLocaleDateString('fr-FR')}</span> 
    },
    { key: 'reference', title: 'Référence', render: (value: any, record: Equipment) => <span>{record.reference}</span> },
    { key: 'categorie', title: 'Catégorie', render: (value: any, record: Equipment) => <span>{record.category}</span> },
    { key: 'type', title: 'Type', render: (value: any, record: Equipment) => <span>{record.type}</span> },
    { key: 'marque', title: 'Marque', render: (value: any, record: Equipment) => <span>{record.brand}</span> },
    { key: 'fournisseur', title: 'Fournisseur', render: (value: any, record: Equipment) => <span>{record.supplier}</span> },
    { key: 'dateAchat', title: "Date d'achat", render: (value: any, record: Equipment) => 
      <span>{new Date(record.purchaseDate).toLocaleDateString('fr-FR')}</span> 
    },
    { key: 'montantAchat', title: 'Montant d\'achat', render: (value: any, record: Equipment) => 
      <span>{new Intl.NumberFormat('fr-FR').format(record.purchaseAmount)} CFA</span> 
    },
    { 
      key: 'actions', 
      title: 'Action', 
      align: 'right',
      render: (_: any, record: Equipment) => (
        <div className="flex space-x-2 justify-end">
          <Button variant="secondary" size="sm" icon={Edit}>Modifier</Button>
          <Button 
            variant="danger" 
            size="sm" 
            icon={Trash2} 
            onClick={() => handleDeleteEquipment(record.id)}
            disabled={isDeleting === record.id}
            loading={isDeleting === record.id}
          >
            {isDeleting === record.id ? 'Suppression...' : 'Supprimer'}
          </Button>
        </div>
      )
    },
  ];

  const affectationColumns = [
    { key: 'dateAchat', title: "Date d'achat" },
    { key: 'typeBadge', title: 'Type Badge' },
    { key: 'numeroBadge', title: 'N° Badge' },
    { key: 'description', title: 'Description' },
    { key: 'montantAchat', title: 'Montant d\'achat (CFA)' },
    { key: 'dateMiseEnService', title: 'Date mise en service' },
    { key: 'fichierJoint', title: 'Fichier joint', render: () => (
      <Button variant="secondary" size="sm">Télécharger</Button>
    )},
    { 
      key: 'actions', 
      title: 'Actions', 
      render: (_: any, record: any) => (
        <div className="flex space-x-2 justify-end">
          <Button variant="secondary" size="sm" icon={Edit} />
          <Button 
            variant="danger" 
            size="sm" 
            icon={Trash2} 
            onClick={() => handleDeleteEquipment(record.id)}
            disabled={isDeleting === record.id}
            loading={isDeleting === record.id}
          >
            {isDeleting === record.id ? 'Suppression...' : 'Supprimer'}
          </Button>
        </div>
      )
    },
  ];

  const revisionColumns = [
    { key: 'reference', title: 'Référence' },
    { key: 'dateRevision', title: 'Date Révision' },
    { key: 'dateValidite', title: 'Date Validité' },
    { key: 'montant', title: 'Montant (CFA)' },
    { key: 'fournisseur', title: 'Fournisseur' },
    { key: 'fichierJoint', title: 'Fichier joint', render: () => (
      <Button variant="secondary" size="sm">Télécharger</Button>
    )},
    { 
      key: 'actions', 
      title: 'Actions', 
      render: (_: any, record: any) => (
        <div className="flex space-x-2 justify-end">
          <Button variant="secondary" size="sm" icon={Edit} />
          <Button 
            variant="danger" 
            size="sm" 
            icon={Trash2} 
            onClick={() => handleDeleteEquipment(record.id)}
            disabled={isDeleting === record.id}
            loading={isDeleting === record.id}
          >
            {isDeleting === record.id ? 'Suppression...' : 'Supprimer'}
          </Button>
        </div>
      )
    },
  ];

  const calibrationColumns = [
    { key: 'reference', title: 'Référence' },
    { key: 'dateCalibration', title: 'Date Calibration' },
    { key: 'dateValidite', title: 'Date Validité' },
    { key: 'montant', title: 'Montant (CFA)' },
    { key: 'fournisseur', title: 'Fournisseur' },
    { key: 'fichierJoint', title: 'Fichier joint', render: () => (
      <Button variant="secondary" size="sm">Télécharger</Button>
    )},
    { 
      key: 'actions', 
      title: 'Actions', 
      render: (_: any, record: any) => (
        <div className="flex space-x-2 justify-end">
          <Button variant="secondary" size="sm" icon={Edit} />
          <Button 
            variant="danger" 
            size="sm" 
            icon={Trash2} 
            onClick={() => handleDeleteEquipment(record.id)}
            disabled={isDeleting === record.id}
            loading={isDeleting === record.id}
          >
            {isDeleting === record.id ? 'Suppression...' : 'Supprimer'}
          </Button>
        </div>
      )
    },
  ];

  const maintenanceColumns = [
    { key: 'dateFrais', title: 'Date Frais' },
    { key: 'typeMaintenance', title: 'Type Maintenance' },
    { key: 'description', title: 'Description' },
    { key: 'montant', title: 'Montant (CFA)' },
    { key: 'fournisseur', title: 'Fournisseur' },
    { key: 'fichierJoint', title: 'Fichier joint', render: () => (
      <Button variant="secondary" size="sm">Télécharger</Button>
    )},
    { 
      key: 'actions', 
      title: 'Actions', 
      render: (_: any, record: any) => (
        <div className="flex space-x-2 justify-end">
          <Button variant="secondary" size="sm" icon={Edit} />
          <Button 
            variant="danger" 
            size="sm" 
            icon={Trash2} 
            onClick={() => handleDeleteEquipment(record.id)}
            disabled={isDeleting === record.id}
            loading={isDeleting === record.id}
          >
            {isDeleting === record.id ? 'Suppression...' : 'Supprimer'}
          </Button>
        </div>
      )
    },
  ];

  const reparationColumns = [
    { key: 'dateFrais', title: 'Date Frais' },
    { key: 'typeReparation', title: 'Type Réparation' },
    { key: 'description', title: 'Description' },
    { key: 'montant', title: 'Montant (CFA)' },
    { key: 'fournisseur', title: 'Fournisseur' },
    { key: 'fichierJoint', title: 'Fichier joint', render: () => (
      <Button variant="secondary" size="sm">Télécharger</Button>
    )},
    { 
      key: 'actions', 
      title: 'Actions', 
      render: (_: any, record: any) => (
        <div className="flex space-x-2 justify-end">
          <Button variant="secondary" size="sm" icon={Edit} />
          <Button 
            variant="danger" 
            size="sm" 
            icon={Trash2} 
            onClick={() => handleDeleteEquipment(record.id)}
            disabled={isDeleting === record.id}
            loading={isDeleting === record.id}
          >
            {isDeleting === record.id ? 'Suppression...' : 'Supprimer'}
          </Button>
        </div>
      )
    },
  ];

  const autresFraisColumns = [
    { key: 'dateFrais', title: 'Date Frais' },
    { key: 'typeFrais', title: 'Type Frais' },
    { key: 'description', title: 'Description' },
    { key: 'montant', title: 'Montant (CFA)' },
    { key: 'fournisseur', title: 'Fournisseur' },
    { key: 'fichierJoint', title: 'Fichier joint', render: () => (
      <Button variant="secondary" size="sm">Télécharger</Button>
    )},
    { 
      key: 'actions', 
      title: 'Actions', 
      render: (_: any, record: any) => (
        <div className="flex space-x-2 justify-end">
          <Button variant="secondary" size="sm" icon={Edit} />
          <Button 
            variant="danger" 
            size="sm" 
            icon={Trash2} 
            onClick={() => handleDeleteEquipment(record.id)}
            disabled={isDeleting === record.id}
            loading={isDeleting === record.id}
          >
            {isDeleting === record.id ? 'Suppression...' : 'Supprimer'}
          </Button>
        </div>
      )
    },
  ];

  // Obtenir les colonnes appropriées en fonction de l'onglet actif
  const getColumns = () => {
    if (activeSearchTab === 'equipment') {
      return equipmentColumns;
    } else if (activeSearchTab === 'affectations') {
      return affectationColumns;
    } else if (activeSearchTab === 'calibration') {
      if (activeCalibrationTab === 'revision') {
        return revisionColumns;
      } else {
        return calibrationColumns;
      }
    } else if (activeSearchTab === 'frais') {
      if (activeFraisTab === 'maintenance') {
        return maintenanceColumns;
      } else if (activeFraisTab === 'reparation') {
        return reparationColumns;
      } else {
        return autresFraisColumns;
      }
    }
    return [];
  };

  const columns = getColumns();

  // Formulaire de création d'équipement
  const renderEquipmentCreationForm = () => (
    <div className="p-6">
      <h2 className="text-xl font-semibold text-gray-700 mb-6">Ajouter un nouvel équipement</h2>
      
      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Catégorie</label>
              <select 
                name="category"
                value={formData.category}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="">Choisir</option>
                <option value="MATÉRIELS TOPOGRAPHIQUES">MATÉRIELS TOPOGRAPHIQUES</option>
                <option value="MATÉRIELS INFORMATIQUES">MATÉRIELS INFORMATIQUES</option>
                <option value="AUTRES">AUTRES</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Type <span className="text-red-500">*</span></label>
              <select 
                name="type"
                value={formData.type}
                onChange={handleInputChange}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="">Choisir</option>
                <option value="STATION TOTALE">STATION TOTALE</option>
                <option value="GPS">GPS</option>
                <option value="NIVEAU">NIVEAU</option>
                <option value="TABLETTE">TABLETTE</option>
                <option value="AUTRES">AUTRES</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Marque</label>
              <select 
                name="brand"
                value={formData.brand}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="">Choisir</option>
                <option value="LEICA">LEICA</option>
                <option value="TRIMBLE">TRIMBLE</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">N° Série <span className="text-red-500">*</span></label>
              <input 
                type="text" 
                name="serialNumber"
                value={formData.serialNumber}
                onChange={handleInputChange}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500" 
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Référence</label>
              <input 
                type="text" 
                name="reference"
                value={formData.reference}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500" 
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Montant d'achat (CFA) <span className="text-red-500">*</span></label>
              <input 
                type="text" 
                name="purchaseAmount"
                value={formData.purchaseAmount}
                onChange={handleInputChange}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500" 
              />
            </div>
          </div>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">État équipement</label>
              <select 
                name="status"
                value={formData.status}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="">Choisir</option>
                <option value="Bon">Bon</option>
                <option value="Mauvais">Mauvais</option>
                <option value="En panne">En panne</option>
                <option value="Réformé">Réformé</option>
                <option value="Perdu">Perdu</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Fournisseur <span className="text-red-500">*</span></label>
              <select 
                name="supplier"
                value={formData.supplier}
                onChange={handleInputChange}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="">Choisir</option>
                <option value="DELUXE C">DELUXE C</option>
                <option value="STIALA C">STIALA C</option>
                <option value="DIGITOP">DIGITOP</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Date d'achat <span className="text-red-500">*</span></label>
              <input 
                type="date" 
                name="purchaseDate"
                value={formData.purchaseDate}
                onChange={handleInputChange}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500" 
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Date de livraison <span className="text-red-500">*</span></label>
              <input 
                type="date" 
                name="deliveryDate"
                value={formData.deliveryDate}
                onChange={handleInputChange}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500" 
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Propriété</label>
              <select 
                name="ownership"
                value={formData.ownership}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="">Choisir</option>
                <option value="Privé">Privé</option>
                <option value="Société">Société</option>
                <option value="Locataire">Locataire</option>
                <option value="Autre">Autre</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Observation</label>
              <textarea 
                name="observation"
                value={formData.observation}
                onChange={handleInputChange}
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
              ></textarea>
            </div>
          </div>
        </div>
        
        <div className="flex justify-end space-x-4">
          <Button type="button" variant="secondary">
            Annuler
          </Button>
          <Button type="submit" variant="primary" icon={Save}>
            Enregistrer
          </Button>
        </div>
      </form>
    </div>
  );

  // Formulaire de création d'affectation
  const renderAffectationCreationForm = () => (
    <div className="p-6">
      <h2 className="text-xl font-semibold text-gray-700 mb-6">Ajouter une nouvelle affectation</h2>
      
      <div className="space-y-4 mb-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Date d'achat</label>
          <input 
            type="date" 
            name="dateAchat"
            value={affectationForm.dateAchat}
            onChange={handleAffectationChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500" 
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Type Badge</label>
          <select 
            name="typeBadge"
            value={affectationForm.typeBadge}
            onChange={handleAffectationChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="">Choisir</option>
            <option value="Carte">Carte</option>
            <option value="Badge">Badge</option>
            <option value="Autre">Autre</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">N° Badge</label>
          <input 
            type="text" 
            name="numeroBadge"
            value={affectationForm.numeroBadge}
            onChange={handleAffectationChange}
            placeholder="N°..."
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500" 
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
          <input 
            type="text" 
            name="description"
            value={affectationForm.description}
            onChange={handleAffectationChange}
            placeholder="Description..."
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500" 
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Montant d'achat (CFA)</label>
          <input 
            type="number" 
            name="montantAchat"
            value={affectationForm.montantAchat}
            onChange={handleAffectationChange}
            placeholder="0"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500" 
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Date mise en service</label>
          <input 
            type="date" 
            name="dateMiseEnService"
            value={affectationForm.dateMiseEnService}
            onChange={handleAffectationChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500" 
          />
        </div>
      </div>
      
      <div className="flex justify-end space-x-4">
        <Button variant="secondary">
          Annuler
        </Button>
        <Button variant="primary" icon={Save} onClick={handleSaveAffectation}>
          Enregistrer
        </Button>
      </div>
    </div>
  );

  // Formulaire de création de révision
  const renderRevisionCreationForm = () => (
    <div className="p-6">
      <h2 className="text-xl font-semibold text-gray-700 mb-6">Ajouter une nouvelle révision</h2>
      
      <div className="space-y-4 mb-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Référence</label>
          <input 
            type="text" 
            name="reference"
            value={revisionForm.reference}
            onChange={handleRevisionChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500" 
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Date Révision</label>
          <input 
            type="date" 
            name="dateRevision"
            value={revisionForm.dateRevision}
            onChange={handleRevisionChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500" 
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Date Validité</label>
          <input 
            type="date" 
            name="dateValidite"
            value={revisionForm.dateValidite}
            onChange={handleRevisionChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500" 
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Montant (CFA)</label>
          <input 
            type="number" 
            name="montant"
            value={revisionForm.montant}
            onChange={handleRevisionChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500" 
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Fournisseur</label>
          <select 
            name="fournisseur"
            value={revisionForm.fournisseur}
            onChange={handleRevisionChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="">Choisir</option>
            <option value="STIALIA">STIALIA</option>
            <option value="GEOTOP">GEOTOP</option>
            <option value="CODECI">CODECI</option>
          </select>
        </div>
      </div>
      
      <div className="flex justify-end space-x-4">
        <Button variant="secondary">
          Annuler
        </Button>
        <Button variant="primary" icon={Save} onClick={handleSaveRevision}>
          Enregistrer
        </Button>
      </div>
    </div>
  );

  // Formulaire de création de calibration
  const renderCalibrationCreationForm = () => (
    <div className="p-6">
      <h2 className="text-xl font-semibold text-gray-700 mb-6">Ajouter une nouvelle calibration</h2>
      
      <div className="space-y-4 mb-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Référence</label>
          <input 
            type="text" 
            name="reference"
            value={calibrationForm.reference}
            onChange={handleCalibrationChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500" 
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Date Calibration</label>
          <input 
            type="date" 
            name="dateCalibration"
            value={calibrationForm.dateCalibration}
            onChange={handleCalibrationChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500" 
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Date Validité</label>
          <input 
            type="date" 
            name="dateValidite"
            value={calibrationForm.dateValidite}
            onChange={handleCalibrationChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500" 
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Montant (CFA)</label>
          <input 
            type="number" 
            name="montant"
            value={calibrationForm.montant}
            onChange={handleCalibrationChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500" 
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Fournisseur</label>
          <select 
            name="fournisseur"
            value={calibrationForm.fournisseur}
            onChange={handleCalibrationChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="">Choisir</option>
            <option value="STIALIA">STIALIA</option>
            <option value="GEOTOP">GEOTOP</option>
            <option value="CODECI">CODECI</option>
          </select>
        </div>
      </div>
      
      <div className="flex justify-end space-x-4">
        <Button variant="secondary">
          Annuler
        </Button>
        <Button variant="primary" icon={Save} onClick={handleSaveCalibration}>
          Enregistrer
        </Button>
      </div>
    </div>
  );

  // Formulaire de création de maintenance
  const renderMaintenanceCreationForm = () => (
    <div className="p-6">
      <h2 className="text-xl font-semibold text-gray-700 mb-6">Ajouter une nouvelle maintenance</h2>
      
      <div className="space-y-4 mb-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Date Frais</label>
          <input 
            type="date" 
            name="dateFrais"
            value={maintenanceForm.dateFrais}
            onChange={handleMaintenanceChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500" 
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Type Maintenance</label>
          <select 
            name="typeMaintenance"
            value={maintenanceForm.typeMaintenance}
            onChange={handleMaintenanceChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="">Choisir</option>
            <option value="Préventive">Préventive</option>
            <option value="Corrective">Corrective</option>
            <option value="Prédictive">Prédictive</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
          <input 
            type="text" 
            name="description"
            value={maintenanceForm.description}
            onChange={handleMaintenanceChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500" 
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Montant (CFA)</label>
          <input 
            type="number" 
            name="montant"
            value={maintenanceForm.montant}
            onChange={handleMaintenanceChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500" 
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Fournisseur</label>
          <select 
            name="fournisseur"
            value={maintenanceForm.fournisseur}
            onChange={handleMaintenanceChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="">Choisir</option>
            <option value="STIALIA">STIALIA</option>
            <option value="GEOTOP">GEOTOP</option>
            <option value="CODECI">CODECI</option>
          </select>
        </div>
      </div>
      
      <div className="flex justify-end space-x-4">
        <Button variant="secondary">
          Annuler
        </Button>
        <Button variant="primary" icon={Save} onClick={handleSaveMaintenance}>
          Enregistrer
        </Button>
      </div>
    </div>
  );

  // Formulaire de création de réparation
  const renderReparationCreationForm = () => (
    <div className="p-6">
      <h2 className="text-xl font-semibold text-gray-700 mb-6">Ajouter une nouvelle réparation</h2>
      
      <div className="space-y-4 mb-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Date Frais</label>
          <input 
            type="date" 
            name="dateFrais"
            value={reparationForm.dateFrais}
            onChange={handleReparationChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500" 
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Type Réparation</label>
          <select 
            name="typeReparation"
            value={reparationForm.typeReparation}
            onChange={handleReparationChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="">Choisir</option>
            <option value="Électronique">Électronique</option>
            <option value="Mécanique">Mécanique</option>
            <option value="Logicielle">Logicielle</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
          <input 
            type="text" 
            name="description"
            value={reparationForm.description}
            onChange={handleReparationChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500" 
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Montant (CFA)</label>
          <input 
            type="number" 
            name="montant"
            value={reparationForm.montant}
            onChange={handleReparationChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500" 
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Fournisseur</label>
          <select 
            name="fournisseur"
            value={reparationForm.fournisseur}
            onChange={handleReparationChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="">Choisir</option>
            <option value="STIALIA">STIALIA</option>
            <option value="GEOTOP">GEOTOP</option>
            <option value="CODECI">CODECI</option>
          </select>
        </div>
      </div>
      
      <div className="flex justify-end space-x-4">
        <Button variant="secondary">
          Annuler
        </Button>
        <Button variant="primary" icon={Save} onClick={handleSaveReparation}>
          Enregistrer
        </Button>
      </div>
    </div>
  );

  // Formulaire de création d'autres frais
  const renderAutresFraisCreationForm = () => (
    <div className="p-6">
      <h2 className="text-xl font-semibold text-gray-700 mb-6">Ajouter d'autres frais</h2>
      
      <div className="space-y-4 mb-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Date Frais</label>
          <input 
            type="date" 
            name="dateFrais"
            value={autresFraisForm.dateFrais}
            onChange={handleAutresFraisChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500" 
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Type Frais</label>
          <select 
            name="typeFrais"
            value={autresFraisForm.typeFrais}
            onChange={handleAutresFraisChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="">Choisir</option>
            <option value="Accessoires">Accessoires</option>
            <option value="Consommables">Consommables</option>
            <option value="Transport">Transport</option>
            <option value="Divers">Divers</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
          <input 
            type="text" 
            name="description"
            value={autresFraisForm.description}
            onChange={handleAutresFraisChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500" 
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Montant (CFA)</label>
          <input 
            type="number" 
            name="montant"
            value={autresFraisForm.montant}
            onChange={handleAutresFraisChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500" 
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Fournisseur</label>
          <select 
            name="fournisseur"
            value={autresFraisForm.fournisseur}
            onChange={handleAutresFraisChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="">Choisir</option>
            <option value="STIALIA">STIALIA</option>
            <option value="GEOTOP">GEOTOP</option>
            <option value="CODECI">CODECI</option>
            <option value="Autre">Autre</option>
          </select>
        </div>
      </div>
      
      <div className="flex justify-end space-x-4">
        <Button variant="secondary">
          Annuler
        </Button>
        <Button variant="primary" icon={Save} onClick={handleSaveAutresFrais}>
          Enregistrer
        </Button>
      </div>
    </div>
  );

  // Formulaire de recherche avec tableau
  const renderSearchForm = () => (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center space-x-4">
          <div className="relative">
            <SearchIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <input
              type="text"
              placeholder="Rechercher..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 w-64"
            />
          </div>
          {activeSearchTab === 'equipment' && (
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="all">Tous les états</option>
              <option value="Bon">Bon</option>
              <option value="Mauvais">Mauvais</option>
              <option value="En panne">En panne</option>
              <option value="Réformé">Réformé</option>
              <option value="Perdu">Perdu</option>
            </select>
          )}
        </div>
        <span className="text-sm text-gray-500">
          {filteredData.length} élément(s) trouvé(s)
        </span>
      </div>
      
      <Table data={filteredData} columns={columns} />
      
      {filteredData.length === 0 && (
        <div className="text-center py-8 bg-gray-50 rounded-lg">
          <p className="text-gray-500">Aucun élément trouvé</p>
        </div>
      )}
      
      {filteredData.length > 0 && (
        <div className="flex justify-end mt-4 space-x-2">
          <Button variant="secondary" icon={FileText}>PDF</Button>
          <Button variant="secondary" icon={FileSpreadsheet}>EXCEL</Button>
          <Button variant="secondary" icon={Download}>CSV</Button>
        </div>
      )}
    </div>
  );

  // Rendu principal du contenu selon l'onglet actif
  const renderContent = () => {
    // Onglet principal Recherche
    if (activeMainTab === 'search') {
      return (
        <div>
          {/* Sous-onglets pour la recherche */}
          <div className="flex border-b border-gray-200 mb-6">
            <button 
              className={`px-4 py-2 font-medium ${activeSearchTab === 'equipment' ? 'border-b-2 border-blue-600 text-blue-600' : 'text-gray-500 hover:text-gray-700'}`} 
              onClick={() => setActiveSearchTab('equipment')}
            >
              Équipement
            </button>
            <button 
              className={`px-4 py-2 font-medium ${activeSearchTab === 'affectations' ? 'border-b-2 border-blue-600 text-blue-600' : 'text-gray-500 hover:text-gray-700'}`} 
              onClick={() => setActiveSearchTab('affectations')}
            >
              Affectations
            </button>
            <button 
              className={`px-4 py-2 font-medium ${activeSearchTab === 'calibration' ? 'border-b-2 border-blue-600 text-blue-600' : 'text-gray-500 hover:text-gray-700'}`} 
              onClick={() => {
                setActiveSearchTab('calibration');
                setActiveCalibrationTab('revision');
              }}
            >
              Calibration
            </button>
            <button 
              className={`px-4 py-2 font-medium ${activeSearchTab === 'frais' ? 'border-b-2 border-blue-600 text-blue-600' : 'text-gray-500 hover:text-gray-700'}`} 
              onClick={() => {
                setActiveSearchTab('frais');
                setActiveFraisTab('maintenance');
              }}
            >
              Frais
            </button>
          </div>

          {/* Contenu des sous-onglets de recherche */}
          {activeSearchTab === 'equipment' && renderSearchForm()}
          {activeSearchTab === 'affectations' && renderSearchForm()}
          
          {activeSearchTab === 'calibration' && (
            <div>
              <div className="flex border-b border-gray-200 mb-6">
                <button 
                  className={`px-4 py-2 font-medium ${activeCalibrationTab === 'revision' ? 'border-b-2 border-blue-600 text-blue-600' : 'text-gray-500 hover:text-gray-700'}`} 
                  onClick={() => setActiveCalibrationTab('revision')}
                >
                  Révision
                </button>
                <button 
                  className={`px-4 py-2 font-medium ${activeCalibrationTab === 'calibration' ? 'border-b-2 border-blue-600 text-blue-600' : 'text-gray-500 hover:text-gray-700'}`} 
                  onClick={() => setActiveCalibrationTab('calibration')}
                >
                  Calibration
                </button>
              </div>
              {renderSearchForm()}
            </div>
          )}
          
          {activeSearchTab === 'frais' && (
            <div>
              <div className="flex border-b border-gray-200 mb-6">
                <button 
                  className={`px-4 py-2 font-medium ${activeFraisTab === 'maintenance' ? 'border-b-2 border-blue-600 text-blue-600' : 'text-gray-500 hover:text-gray-700'}`} 
                  onClick={() => setActiveFraisTab('maintenance')}
                >
                  Maintenance
                </button>
                <button 
                  className={`px-4 py-2 font-medium ${activeFraisTab === 'reparation' ? 'border-b-2 border-blue-600 text-blue-600' : 'text-gray-500 hover:text-gray-700'}`} 
                  onClick={() => setActiveFraisTab('reparation')}
                >
                  Réparation
                </button>
                <button 
                  className={`px-4 py-2 font-medium ${activeFraisTab === 'autres' ? 'border-b-2 border-blue-600 text-blue-600' : 'text-gray-500 hover:text-gray-700'}`} 
                  onClick={() => setActiveFraisTab('autres')}
                >
                  Autres Frais
                </button>
              </div>
              {renderSearchForm()}
            </div>
          )}
        </div>
      );
    }
    
    // Onglet principal Création
    if (activeMainTab === 'creation') {
      return (
        <div>
          {/* Sous-onglets pour la création */}
          <div className="flex border-b border-gray-200 mb-6">
            <button 
              className={`px-4 py-2 font-medium ${activeCreationTab === 'equipment' ? 'border-b-2 border-blue-600 text-blue-600' : 'text-gray-500 hover:text-gray-700'}`} 
              onClick={() => setActiveCreationTab('equipment')}
            >
              Équipement
            </button>
            <button 
              className={`px-4 py-2 font-medium ${activeCreationTab === 'affectations' ? 'border-b-2 border-blue-600 text-blue-600' : 'text-gray-500 hover:text-gray-700'}`} 
              onClick={() => setActiveCreationTab('affectations')}
            >
              Affectations
            </button>
            <button 
              className={`px-4 py-2 font-medium ${activeCreationTab === 'calibration' ? 'border-b-2 border-blue-600 text-blue-600' : 'text-gray-500 hover:text-gray-700'}`} 
              onClick={() => {
                setActiveCreationTab('calibration');
                setActiveCalibrationTab('revision');
              }}
            >
              Calibration
            </button>
            <button 
              className={`px-4 py-2 font-medium ${activeCreationTab === 'frais' ? 'border-b-2 border-blue-600 text-blue-600' : 'text-gray-500 hover:text-gray-700'}`} 
              onClick={() => {
                setActiveCreationTab('frais');
                setActiveFraisTab('maintenance');
              }}
            >
              Frais
            </button>
          </div>

          {/* Contenu des sous-onglets de création */}
          {activeCreationTab === 'equipment' && renderEquipmentCreationForm()}
          {activeCreationTab === 'affectations' && renderAffectationCreationForm()}
          
          {activeCreationTab === 'calibration' && (
            <div>
              <div className="flex border-b border-gray-200 mb-6">
                <button 
                  className={`px-4 py-2 font-medium ${activeCalibrationTab === 'revision' ? 'border-b-2 border-blue-600 text-blue-600' : 'text-gray-500 hover:text-gray-700'}`} 
                  onClick={() => setActiveCalibrationTab('revision')}
                >
                  Révision
                </button>
                <button 
                  className={`px-4 py-2 font-medium ${activeCalibrationTab === 'calibration' ? 'border-b-2 border-blue-600 text-blue-600' : 'text-gray-500 hover:text-gray-700'}`} 
                  onClick={() => setActiveCalibrationTab('calibration')}
                >
                  Calibration
                </button>
              </div>
              {activeCalibrationTab === 'revision' && renderRevisionCreationForm()}
              {activeCalibrationTab === 'calibration' && renderCalibrationCreationForm()}
            </div>
          )}
          
          {activeCreationTab === 'frais' && (
            <div>
              <div className="flex border-b border-gray-200 mb-6">
                <button 
                  className={`px-4 py-2 font-medium ${activeFraisTab === 'maintenance' ? 'border-b-2 border-blue-600 text-blue-600' : 'text-gray-500 hover:text-gray-700'}`} 
                  onClick={() => setActiveFraisTab('maintenance')}
                >
                  Maintenance
                </button>
                <button 
                  className={`px-4 py-2 font-medium ${activeFraisTab === 'reparation' ? 'border-b-2 border-blue-600 text-blue-600' : 'text-gray-500 hover:text-gray-700'}`} 
                  onClick={() => setActiveFraisTab('reparation')}
                >
                  Réparation
                </button>
                <button 
                  className={`px-4 py-2 font-medium ${activeFraisTab === 'autres' ? 'border-b-2 border-blue-600 text-blue-600' : 'text-gray-500 hover:text-gray-700'}`} 
                  onClick={() => setActiveFraisTab('autres')}
                >
                  Autres Frais
                </button>
              </div>
              {activeFraisTab === 'maintenance' && renderMaintenanceCreationForm()}
              {activeFraisTab === 'reparation' && renderReparationCreationForm()}
              {activeFraisTab === 'autres' && renderAutresFraisCreationForm()}
            </div>
          )}
        </div>
      );
    }
    
    return null;
  };

  return (
    <div>
      <PageHeader 
        title="Gestion des Équipements"
      />
      
      <Card>
        {/* Navigation principale */}
        <div className="flex border-b border-gray-200">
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
        
        {renderContent()}
      </Card>
    </div>
  );
}