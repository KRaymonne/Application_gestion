import React, { useState, useMemo } from 'react';
import { 
  CreditCard, 
  Plus, 
  Eye,
  Edit,
  User,
  Download,
  Search,
  ArrowRight,
  Trash2,
  X,
  Landmark,
  Receipt,
  ArrowUpRight,
  ArrowDownLeft,
  ChartBar,
  Banknote,
  ArrowLeftRight,
  Camera,
  Image,
  FileText
} from 'lucide-react';

// Composant pour formater la devise
const formatCurrency = (amount) => {
  return new Intl.NumberFormat('fr-FR', {
    style: 'currency',
    currency: 'XAF',
    minimumFractionDigits: 0
  }).format(amount).replace('XAF', 'FCFA');
};

// Données fictives initiales
const initialBankAccounts = [
  { id: 'acc-1', name: 'UBA Cameroun', type: 'Compte courant', balance: 15750000, currency: 'FCFA', description: 'Compte principal pour les opérations quotidiennes de l\'entreprise.' },
  { id: 'acc-2', name: 'Afriland First Bank', type: 'Compte épargne', balance: 8420000, currency: 'FCFA', description: 'Compte d\'épargne pour les réserves et projets à long terme.' },
  { id: 'acc-3', name: 'BICEC', type: 'Compte projet', balance: 5680000, currency: 'FCFA', description: 'Dédié au financement de projets spécifiques.' }
];

const initialTransactions = [
  { id: 'tx-1', date: '2024-07-15', description: 'Paiement Prestataire 1', amount: -2500000, type: 'Dépense', accountId: 'acc-1', receipt: null },
  { id: 'tx-2', date: '2024-07-14', description: 'Vente projet Alpha', amount: 5000000, type: 'Revenu', accountId: 'acc-1', receipt: null },
  { id: 'tx-3', date: '2024-07-13', description: 'Paiement Maintenance', amount: -1800000, type: 'Dépense', accountId: 'acc-2', receipt: null },
  { id: 'tx-4', date: '2024-07-12', description: 'Achat Matériel', amount: -1200000, type: 'Dépense', accountId: 'acc-3', receipt: null },
  { id: 'tx-5', date: '2024-07-11', description: 'Virement interne', amount: -1000000, type: 'Transfert', accountId: 'acc-1', receipt: null },
  { id: 'tx-6', date: '2024-07-11', description: 'Virement interne', amount: 1000000, type: 'Transfert', accountId: 'acc-2', receipt: null },
];

export function Banks() {
  const [selectedPeriod, setSelectedPeriod] = useState('2024');
   const [exportFormat, setExportFormat] = useState('pdf');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedAccount, setSelectedAccount] = useState(null);
  const [isNewAccountModalOpen, setIsNewAccountModalOpen] = useState(false);
  const [isNewTransactionModalOpen, setIsNewTransactionModalOpen] = useState(false);
  const [accounts, setAccounts] = useState(initialBankAccounts);
  const [transactions, setTransactions] = useState(initialTransactions);
  const [selectedTransaction, setSelectedTransaction] = useState(null);

  // Gérer l'ajout d'un nouveau compte
  const handleAddAccount = (newAccountData) => {
    const newAccount = {
      id: `acc-${Date.now()}`,
      ...newAccountData,
      balance: parseFloat(newAccountData.balance),
      currency: 'FCFA',
    };
    setAccounts([...accounts, newAccount]);
    setIsNewAccountModalOpen(false);
  };

  // Gérer l'ajout d'une nouvelle transaction
  const handleAddTransaction = (newTransactionData) => {
    const newTransaction = {
      id: `tx-${Date.now()}`,
      date: new Date().toISOString().slice(0, 10),
      ...newTransactionData,
      amount: parseFloat(newTransactionData.amount),
      type: newTransactionData.amount > 0 ? 'Revenu' : 'Dépense',
      receipt: newTransactionData.receipt || null,
    };
    
    if (selectedAccount) {
      newTransaction.accountId = selectedAccount.id;
    }

    const updatedAccounts = accounts.map(account => {
      if (account.id === newTransaction.accountId) {
        return { ...account, balance: account.balance + newTransaction.amount };
      }
      return account;
    });

    setTransactions([...transactions, newTransaction]);
    setAccounts(updatedAccounts);
    setIsNewTransactionModalOpen(false);
  };

  // Exporter les données d'une banque spécifique
  const exportBankData = (bankId) => {
    const bank = accounts.find(acc => acc.id === bankId);
    const bankTransactions = transactions.filter(tx => tx.accountId === bankId);
    
    const data = {
      banque: bank.name,
      type: bank.type,
      solde: bank.balance,
      transactions: bankTransactions.map(tx => ({
        date: tx.date,
        description: tx.description,
        type: tx.type,
        montant: tx.amount,
        reçu: tx.receipt ? 'Oui' : 'Non'
      }))
    };

    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `export_${bank.name}_${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const filteredTransactions = useMemo(() => {
    if (!selectedAccount) return [];
    return transactions
      .filter(tx => tx.accountId === selectedAccount.id)
      .filter(tx => tx.description.toLowerCase().includes(searchTerm.toLowerCase()));
  }, [selectedAccount, transactions, searchTerm]);

  const transactionSummary = useMemo(() => {
    const revenues = filteredTransactions
      .filter(tx => tx.amount > 0)
      .reduce((sum, tx) => sum + tx.amount, 0);
    const expenses = filteredTransactions
      .filter(tx => tx.amount < 0)
      .reduce((sum, tx) => sum + tx.amount, 0);
    
    return {
      revenues,
      expenses
    };
  }, [filteredTransactions]);

  const AccountDetails = ({ account }) => (
    <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200 mt-6">
      <h3 className="text-xl font-semibold text-gray-900 mb-4">Détails du compte</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <h4 className="text-sm font-medium text-gray-500">Nom de la banque</h4>
          <p className="text-lg font-semibold text-gray-900">{account.name}</p>
        </div>
        <div>
          <h4 className="text-sm font-medium text-gray-500">Type de compte</h4>
          <p className="text-lg font-semibold text-gray-900">{account.type}</p>
        </div>
        <div>
          <h4 className="text-sm font-medium text-gray-500">Solde actuel</h4>
          <p className="text-lg font-semibold text-green-600">{formatCurrency(account.balance)}</p>
        </div>
        <div>
          <h4 className="text-sm font-medium text-gray-500">Description</h4>
          <p className="text-lg font-semibold text-gray-900">{account.description}</p>
        </div>
      </div>
      
      <div className="mt-6 flex space-x-4">
          <select 
              value={exportFormat}
              onChange={(e) => setExportFormat(e.target.value)}
              className="border rounded-md px-3 py-2 text-sm"
            >
              <option value="pdf">PDF</option>
              <option value="excel">Excel</option>
              <option value="csv">CSV</option>
            </select>
        <button 
          onClick={() => exportBankData(account.id)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center space-x-2"
        >
          <Download className="w-4 h-4" />
          <span>Exporter les données</span>
        </button>
        <button className="bg-gray-600 text-white px-4 py-2 rounded-lg flex items-center space-x-2">
          <Edit className="w-4 h-4" />
          <span>Modifier</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      <header className="bg-white shadow-sm border-b px-6 py-4 sticky top-0 z-10">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <h1 className="text-2xl font-bold text-gray-900">Gestion Bancaire</h1>
            <select 
              value={selectedPeriod} 
              onChange={(e) => setSelectedPeriod(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-md text-sm bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
            >
              <option value="2024">Année 2024</option>
              <option value="2023">Année 2023</option>
              <option value="2022">Année 2022</option>
              <option value="all">Toutes les années</option>
            </select>
          </div>
          <div className="flex items-center space-x-3">
             <select 
              value={exportFormat}
              onChange={(e) => setExportFormat(e.target.value)}
              className="border rounded-md px-3 py-2 text-sm"
            >
              <option value="pdf">PDF</option>
              <option value="excel">Excel</option>
              <option value="csv">CSV</option>
            </select>
            <button className="flex items-center space-x-2 px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors">
              <Download className="w-5 h-5" />
              <span className="font-medium hidden md:inline">Exporter tout</span>
            </button>
            <button 
              onClick={() => setIsNewTransactionModalOpen(true)}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center space-x-2 shadow-md hover:bg-blue-700 transition-colors"
            >
              <Plus className="w-5 h-5" />
              <span className="font-medium hidden md:inline">Créer une opération</span>
            </button>
          </div>
        </div>
      </header>

      <main className="p-6">
        <section className="bg-white p-6 rounded-xl shadow-lg border border-gray-200 mb-6">
          <div className="flex justify-between items-center mb-6">
            <button 
              onClick={() => setIsNewAccountModalOpen(true)}
              className="bg-blue-100 text-blue-600 px-3 py-1.5 rounded-full flex items-center space-x-2 text-sm font-medium hover:bg-blue-200 transition-colors"
            >
              <Plus className="w-4 h-4" />
              <span className="hidden sm:inline">Nouveau compte</span>
            </button>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {accounts.map((account) => (
              <div 
                key={account.id} 
                onClick={() => setSelectedAccount(account)}
                className={`group bg-gray-100 p-5 rounded-lg shadow border border-gray-200 cursor-pointer hover:bg-gray-200 transition-all transform hover:scale-105 ${selectedAccount?.id === account.id ? 'ring-2 ring-blue-500 bg-blue-50' : ''}`}
              >
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="font-semibold text-gray-900 truncate">{account.name}</h3>
                    <p className="text-xs text-gray-600 font-medium">{account.type}</p>
                  </div>
                  <CreditCard className="w-7 h-7 text-blue-500 group-hover:text-blue-600 transition-colors" />
                </div>
                <div className="text-xl md:text-2xl font-extrabold text-green-600 mb-2">
                  {formatCurrency(account.balance)}
                </div>
                <p className="text-xs text-gray-500 line-clamp-2">{account.description}</p>
              </div>
            ))}
          </div>

          {/* Affichage des détails du compte sélectionné EN BAS */}
          {selectedAccount && (
            <AccountDetails account={selectedAccount} />
          )}
        </section>

        {selectedAccount && (
          <section className="bg-white p-6 rounded-xl shadow-lg border border-gray-200">
            <div className="flex justify-between items-center mb-6">
              <div className="flex items-center space-x-3">
                <button onClick={() => setSelectedAccount(null)} className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors">
                  <ArrowRight className="w-5 h-5 text-gray-600 rotate-180" />
                </button>
                <h2 className="text-2xl font-bold text-gray-900">Transactions du compte</h2>
                <span className="text-gray-500 text-lg">({selectedAccount.name})</span>
              </div>
            </div>

            {/* Section de synthèse */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
              <div className="bg-blue-50 p-4 rounded-lg flex items-center space-x-4">
                <Banknote className="w-8 h-8 text-blue-600" />
                <div>
                  <h4 className="text-sm font-medium text-gray-500">Solde actuel</h4>
                  <p className="text-xl font-bold text-blue-900">{formatCurrency(selectedAccount.balance)}</p>
                </div>
              </div>
              <div className="bg-green-50 p-4 rounded-lg flex items-center space-x-4">
                <ArrowUpRight className="w-8 h-8 text-green-600" />
                <div>
                  <h4 className="text-sm font-medium text-gray-500">Revenus</h4>
                  <p className="text-xl font-bold text-green-900">{formatCurrency(transactionSummary.revenues)}</p>
                </div>
              </div>
              <div className="bg-red-50 p-4 rounded-lg flex items-center space-x-4">
                <ArrowDownLeft className="w-8 h-8 text-red-600" />
                <div>
                  <h4 className="text-sm font-medium text-gray-500">Dépenses</h4>
                  <p className="text-xl font-bold text-red-900">{formatCurrency(Math.abs(transactionSummary.expenses))}</p>
                </div>
              </div>
            </div>

            {/* Liste des transactions */}
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold text-gray-900">Historique des transactions</h3>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Rechercher..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Description</th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
                    <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Montant</th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Reçu</th>
                    <th scope="col" className="relative px-6 py-3"><span className="sr-only">Actions</span></th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {filteredTransactions.length > 0 ? (
                    filteredTransactions
                      .map((transaction) => (
                        <tr key={transaction.id} className="hover:bg-gray-50 transition-colors">
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{transaction.date}</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{transaction.description}</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm">
                            <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                              transaction.amount > 0 ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                            }`}>
                              {transaction.type}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-right font-semibold">
                            <span className={transaction.amount > 0 ? 'text-green-600' : 'text-red-600'}>
                              {formatCurrency(transaction.amount)}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm">
                            {transaction.receipt ? (
                              <Image className="w-5 h-5 text-green-600" />
                            ) : (
                              <span className="text-gray-400">Aucun</span>
                            )}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                            <button className="text-blue-600 hover:text-blue-900 mr-2">
                              <Eye className="w-4 h-4 inline" />
                            </button>
                            <button className="text-red-600 hover:text-red-900">
                              <Trash2 className="w-4 h-4 inline" />
                            </button>
                          </td>
                        </tr>
                      ))
                  ) : (
                    <tr>
                      <td colSpan="6" className="px-6 py-12 text-center text-gray-500 text-lg italic">
                        Aucune transaction trouvée pour ce compte.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </section>
        )}
      </main>

      {/* Modale "Créer un nouveau compte" */}
      {isNewAccountModalOpen && (
        <Modal title="Créer un nouveau compte" onClose={() => setIsNewAccountModalOpen(false)}>
          <NewAccountForm onSubmit={handleAddAccount} />
        </Modal>
      )}

      {/* Modale "Créer une nouvelle opération" avec upload de reçu */}
      {isNewTransactionModalOpen && (
        <Modal title="Créer une nouvelle opération" onClose={() => setIsNewTransactionModalOpen(false)}>
          <NewTransactionForm 
            onSubmit={handleAddTransaction} 
            accounts={accounts} 
          />
        </Modal>
      )}
    </div>
  );
}

const Modal = ({ title, children, onClose }) => (
  <div className="fixed inset-0 z-50 overflow-y-auto bg-gray-900 bg-opacity-50 flex items-center justify-center">
    <div className="relative bg-white rounded-xl shadow-xl w-full max-w-lg p-6 m-4 animate-fade-in-up">
      <div className="flex justify-between items-center pb-3 border-b border-gray-200">
        <h3 className="text-xl font-semibold text-gray-900 flex items-center">
          <Landmark className="w-6 h-6 mr-2 text-blue-500" />
          {title}
        </h3>
        <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors">
          <X className="w-6 h-6" />
        </button>
      </div>
      <div className="py-4">
        {children}
      </div>
    </div>
  </div>
);

const NewAccountForm = ({ onSubmit }) => {
  const [formData, setFormData] = useState({
    name: '',
    type: 'Compte courant',
    balance: '',
    description: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name && formData.balance) {
      onSubmit(formData);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700">Nom de la banque</label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
          className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-blue-500 focus:border-blue-500"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700">Type de compte</label>
        <select
          name="type"
          value={formData.type}
          onChange={handleChange}
          className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-blue-500 focus:border-blue-500"
        >
          <option>Compte courant</option>
          <option>Compte épargne</option>
          <option>Compte projet</option>
        </select>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700">Solde initial (FCFA)</label>
        <input
          type="number"
          name="balance"
          value={formData.balance}
          onChange={handleChange}
          required
          className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-blue-500 focus:border-blue-500"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700">Description</label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          rows="3"
          className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-blue-500 focus:border-blue-500"
        ></textarea>
      </div>
      <div className="flex justify-end pt-4 border-t border-gray-200">
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors"
        >
          Ajouter le compte
        </button>
      </div>
    </form>
  );
};

const NewTransactionForm = ({ onSubmit, accounts }) => {
  const [formData, setFormData] = useState({
    description: '',
    amount: '',
    accountId: accounts[0]?.id || '',
    receipt: null,
  });
  const [receiptPreview, setReceiptPreview] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleReceiptUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setReceiptPreview(e.target.result);
        setFormData(prev => ({ ...prev, receipt: e.target.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.description && formData.amount && formData.accountId) {
      onSubmit(formData);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700">Compte bancaire</label>
        <select
          name="accountId"
          value={formData.accountId}
          onChange={handleChange}
          required
          className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-blue-500 focus:border-blue-500"
        >
          {accounts.map(acc => (
            <option key={acc.id} value={acc.id}>{acc.name} ({acc.type})</option>
          ))}
        </select>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700">Description</label>
        <input
          type="text"
          name="description"
          value={formData.description}
          onChange={handleChange}
          required
          className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-blue-500 focus:border-blue-500"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700">Montant (FCFA)</label>
        <p className="text-xs text-gray-500 mb-1">Utilisez un signe - pour les dépenses (ex: -150000)</p>
        <input
          type="number"
          name="amount"
          value={formData.amount}
          onChange={handleChange}
          required
          className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-blue-500 focus:border-blue-500"
        />
      </div>
      
      {/* Upload de reçu */}
      <div>
        <label className="block text-sm font-medium text-gray-700">Reçu (optionnel)</label>
        <div className="mt-1 flex items-center space-x-4">
          <label className="flex items-center space-x-2 bg-gray-100 px-4 py-2 rounded-lg cursor-pointer hover:bg-gray-200 transition-colors">
            <Camera className="w-4 h-4" />
            <span>Ajouter un reçu</span>
            <input
              type="file"
              accept="image/*"
              onChange={handleReceiptUpload}
              className="hidden"
            />
          </label>
          {receiptPreview && (
            <div className="relative">
              <img src={receiptPreview} alt="Preview" className="w-16 h-16 object-cover rounded border" />
              <button
                type="button"
                onClick={() => {
                  setReceiptPreview(null);
                  setFormData(prev => ({ ...prev, receipt: null }));
                }}
                className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1"
              >
                <X className="w-3 h-3" />
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="flex justify-end pt-4 border-t border-gray-200">
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors"
        >
          Enregistrer l'opération
        </button>
      </div>
    </form>
  );
};