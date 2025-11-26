
import React, { useState, useMemo } from 'react';
import { Appointment, AppointmentStatus, BlogPost, Product, PatientRecord, Patient, AdminProfile } from '../types';
import { formatDate, generateMeetLink, formatCurrency } from '../utils';
import { 
  Check, X, Trash2, Video, Search, Calendar, User, Clock, 
  LogOut, LayoutDashboard, Users, Settings, Bell, ChevronDown,
  Menu, BookOpen, Package, Plus, FileText, Save, Edit, Phone, Mail,
  Copy, ExternalLink, AlertTriangle, Shield, Camera
} from 'lucide-react';

interface AdminDashboardProps {
  appointments: Appointment[];
  products: Product[];
  blogPosts: BlogPost[];
  patientRecords: PatientRecord[];
  patients: Patient[];
  adminProfile: AdminProfile;
  onUpdateProfile: (profile: AdminProfile) => void;
  onUpdateStatus: (id: string, status: AppointmentStatus) => void;
  onSetMeetLink: (id: string, link: string) => void;
  onDelete: (id: string) => void;
  onLogout: () => void;
  onAddPost: (post: Omit<BlogPost, 'id' | 'date' | 'author' | 'comments'>) => void;
  onUpdatePost: (post: BlogPost) => void;
  onDeletePost: (id: string) => void;
  onAddProduct: (product: Omit<Product, 'id'>) => void;
  onUpdateProduct: (product: Product) => void;
  onDeleteProduct: (id: number) => void;
  onUpdatePatientRecord: (record: PatientRecord) => void;
  onAddPatient: (patient: Omit<Patient, 'id' | 'createdAt' | 'source'>) => void;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ 
  appointments, 
  products,
  blogPosts,
  patientRecords,
  patients,
  adminProfile,
  onUpdateProfile,
  onUpdateStatus, 
  onSetMeetLink,
  onDelete,
  onLogout,
  onAddPost,
  onUpdatePost,
  onDeletePost,
  onAddProduct,
  onUpdateProduct,
  onDeleteProduct,
  onUpdatePatientRecord,
  onAddPatient
}) => {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'appointments' | 'patients' | 'blog' | 'products' | 'settings'>('dashboard');
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [sidebarOpen, setSidebarOpen] = useState(true);

  // Forms State
  const [isPostFormOpen, setIsPostFormOpen] = useState(false);
  const [editingPost, setEditingPost] = useState<BlogPost | null>(null);
  const [newPost, setNewPost] = useState({ title: '', excerpt: '', content: '', image: '', category: '', tags: '' });
  
  const [isProductFormOpen, setIsProductFormOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [newProduct, setNewProduct] = useState({ 
      name: '', description: '', price: '', image: '',
      longDescription: '', ingredients: '', usage: '', warnings: '', volume: ''
  });

  // Patient Record & Creation State
  const [selectedPatientEmail, setSelectedPatientEmail] = useState<string | null>(null);
  const [editingRecord, setEditingRecord] = useState<PatientRecord | null>(null);
  const [isPatientFormOpen, setIsPatientFormOpen] = useState(false);
  const [newPatient, setNewPatient] = useState({ firstName: '', lastName: '', email: '', phone: '' });

  // Settings State
  const [settingsForm, setSettingsForm] = useState({
      name: adminProfile.name,
      image: adminProfile.image,
      currentPassword: '',
      newPassword: '',
      confirmPassword: ''
  });

  // Statistics Calculation
  const stats = useMemo(() => {
    const today = new Date().toISOString().split('T')[0];
    return {
      total: appointments.length,
      today: appointments.filter(a => a.date === today).length,
      video: appointments.filter(a => a.type === 'video').length,
      pending: appointments.filter(a => a.status === 'pending').length,
    };
  }, [appointments]);

  // Filtered Appointments
  const filteredAppointments = appointments.filter(app => {
    const matchesFilter = filter === 'all' || app.status === filter;
    const matchesSearch = app.firstName.toLowerCase().includes(search.toLowerCase()) || 
                          app.lastName.toLowerCase().includes(search.toLowerCase()) ||
                          app.phone.includes(search);
    return matchesFilter && matchesSearch;
  }).sort((a, b) => new Date(a.date + 'T' + a.time).getTime() - new Date(b.date + 'T' + b.time).getTime());

  // === HANDLERS FOR BLOG ===
  const openPostModal = (post?: BlogPost) => {
    if (post) {
      setEditingPost(post);
      setNewPost({
        title: post.title,
        excerpt: post.excerpt,
        content: post.content,
        image: post.image,
        category: post.category,
        tags: post.tags.join(', ')
      });
    } else {
      setEditingPost(null);
      setNewPost({ title: '', excerpt: '', content: '', image: '', category: '', tags: '' });
    }
    setIsPostFormOpen(true);
  };

  const handleSubmitPost = (e: React.FormEvent) => {
      e.preventDefault();
      const tagsArray = newPost.tags.split(',').map(t => t.trim()).filter(t => t !== '');
      
      if (editingPost) {
        onUpdatePost({
          ...editingPost,
          title: newPost.title,
          excerpt: newPost.excerpt,
          content: newPost.content,
          image: newPost.image,
          category: newPost.category,
          tags: tagsArray
        });
      } else {
        onAddPost({
            title: newPost.title,
            excerpt: newPost.excerpt,
            content: newPost.content,
            image: newPost.image,
            category: newPost.category,
            tags: tagsArray
        });
      }
      setIsPostFormOpen(false);
  };

  // === HANDLERS FOR PRODUCTS ===
  const openProductModal = (product?: Product) => {
    if (product) {
      setEditingProduct(product);
      setNewProduct({
        name: product.name,
        description: product.description,
        price: product.price.toString(),
        image: product.image,
        longDescription: product.longDescription || '',
        ingredients: product.ingredients || '',
        usage: product.usage || '',
        warnings: product.warnings || '',
        volume: product.volume || ''
      });
    } else {
      setEditingProduct(null);
      setNewProduct({ name: '', description: '', price: '', image: '', longDescription: '', ingredients: '', usage: '', warnings: '', volume: '' });
    }
    setIsProductFormOpen(true);
  };

  const handleSubmitProduct = (e: React.FormEvent) => {
      e.preventDefault();
      const productData = {
          name: newProduct.name,
          description: newProduct.description,
          price: Number(newProduct.price),
          image: newProduct.image,
          longDescription: newProduct.longDescription,
          ingredients: newProduct.ingredients,
          usage: newProduct.usage,
          warnings: newProduct.warnings,
          volume: newProduct.volume
      };

      if (editingProduct) {
        onUpdateProduct({ ...editingProduct, ...productData });
      } else {
        onAddProduct(productData);
      }
      setIsProductFormOpen(false);
  };

  // === HANDLERS FOR PATIENTS ===
  const openPatientRecord = (email: string) => {
      const existing = patientRecords.find(r => r.patientEmail === email);
      const record = existing || {
          patientEmail: email,
          allergies: '',
          medicalHistory: '',
          currentMedication: '',
          doctorNotes: '',
          lastUpdated: new Date().toISOString()
      };
      setEditingRecord(record);
      setSelectedPatientEmail(email);
  };

  const savePatientRecord = () => {
      if (editingRecord) {
          onUpdatePatientRecord({
              ...editingRecord,
              lastUpdated: new Date().toISOString()
          });
          setSelectedPatientEmail(null);
          setEditingRecord(null);
      }
  };

  const handleSubmitPatient = (e: React.FormEvent) => {
    e.preventDefault();
    onAddPatient({
      firstName: newPatient.firstName,
      lastName: newPatient.lastName,
      email: newPatient.email,
      phone: newPatient.phone
    });
    setNewPatient({ firstName: '', lastName: '', email: '', phone: '' });
    setIsPatientFormOpen(false);
  };

  // === HANDLERS FOR SETTINGS ===
  const handleUpdateProfile = (e: React.FormEvent) => {
      e.preventDefault();
      
      const newProfile = { ...adminProfile };
      
      // Update basic info
      newProfile.name = settingsForm.name;
      newProfile.image = settingsForm.image;

      // Update password if requested
      if (settingsForm.newPassword) {
          if (settingsForm.currentPassword !== adminProfile.password) {
              alert("Mot de passe actuel incorrect.");
              return;
          }
          if (settingsForm.newPassword !== settingsForm.confirmPassword) {
              alert("Les nouveaux mots de passe ne correspondent pas.");
              return;
          }
          newProfile.password = settingsForm.newPassword;
      }

      onUpdateProfile(newProfile);
      setSettingsForm(prev => ({ ...prev, currentPassword: '', newPassword: '', confirmPassword: '' }));
      alert("Profil mis à jour avec succès.");
  };


  const handleCopyLink = (link: string) => {
    navigator.clipboard.writeText(link);
    alert("Lien copié dans le presse-papier !");
  };

  const statusColors = {
    pending: 'bg-yellow-100 text-yellow-800 border-yellow-200',
    confirmed: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    cancelled: 'bg-red-100 text-red-800 border-red-200',
    completed: 'bg-gray-100 text-gray-800 border-gray-200'
  };

  const statusLabels = {
    pending: 'En attente',
    confirmed: 'Confirmé',
    cancelled: 'Annulé',
    completed: 'Terminé'
  };

  return (
    <div className="flex h-screen bg-gray-100 overflow-hidden font-sans">
      
      {/* CRM Sidebar */}
      <div className={`${sidebarOpen ? 'w-64' : 'w-20'} bg-emerald-900 text-white flex flex-col transition-all duration-300 shadow-xl z-20`}>
        <div className="h-16 flex items-center justify-center border-b border-emerald-800">
           {sidebarOpen ? (
               <span className="text-xl font-bold tracking-wider">CHATRAMET CRM</span>
           ) : (
               <span className="text-xl font-bold">CC</span>
           )}
        </div>

        <nav className="flex-1 py-6 space-y-2 px-3 overflow-y-auto no-scrollbar">
          <button onClick={() => setActiveTab('dashboard')} className={`w-full flex items-center px-4 py-3 rounded-lg transition-colors ${activeTab === 'dashboard' ? 'bg-emerald-800 text-white' : 'text-emerald-100 hover:bg-emerald-800 hover:text-white'}`}>
            <LayoutDashboard className="h-5 w-5" />
            {sidebarOpen && <span className="ml-3 font-medium">Vue d'ensemble</span>}
          </button>
          
          <button onClick={() => setActiveTab('appointments')} className={`w-full flex items-center px-4 py-3 rounded-lg transition-colors ${activeTab === 'appointments' ? 'bg-emerald-800 text-white' : 'text-emerald-100 hover:bg-emerald-800 hover:text-white'}`}>
            <Calendar className="h-5 w-5" />
            {sidebarOpen && <span className="ml-3 font-medium">Rendez-vous</span>}
            {sidebarOpen && stats.pending > 0 && <span className="ml-auto bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">{stats.pending}</span>}
          </button>

          <button onClick={() => setActiveTab('patients')} className={`w-full flex items-center px-4 py-3 rounded-lg transition-colors ${activeTab === 'patients' ? 'bg-emerald-800 text-white' : 'text-emerald-100 hover:bg-emerald-800 hover:text-white'}`}>
            <Users className="h-5 w-5" />
            {sidebarOpen && <span className="ml-3 font-medium">Patients</span>}
          </button>

          <button onClick={() => setActiveTab('blog')} className={`w-full flex items-center px-4 py-3 rounded-lg transition-colors ${activeTab === 'blog' ? 'bg-emerald-800 text-white' : 'text-emerald-100 hover:bg-emerald-800 hover:text-white'}`}>
            <BookOpen className="h-5 w-5" />
            {sidebarOpen && <span className="ml-3 font-medium">Blog & Articles</span>}
          </button>

          <button onClick={() => setActiveTab('products')} className={`w-full flex items-center px-4 py-3 rounded-lg transition-colors ${activeTab === 'products' ? 'bg-emerald-800 text-white' : 'text-emerald-100 hover:bg-emerald-800 hover:text-white'}`}>
            <Package className="h-5 w-5" />
            {sidebarOpen && <span className="ml-3 font-medium">Produits</span>}
          </button>

          <button onClick={() => setActiveTab('settings')} className={`w-full flex items-center px-4 py-3 rounded-lg transition-colors ${activeTab === 'settings' ? 'bg-emerald-800 text-white' : 'text-emerald-100 hover:bg-emerald-800 hover:text-white'}`}>
            <Settings className="h-5 w-5" />
            {sidebarOpen && <span className="ml-3 font-medium">Paramètres</span>}
          </button>
        </nav>

        <div className="p-4 border-t border-emerald-800">
          <button onClick={onLogout} className="w-full flex items-center px-4 py-2 rounded-lg text-red-300 hover:bg-red-900/20 hover:text-red-200 transition-colors">
            <LogOut className="h-5 w-5" />
            {sidebarOpen && <span className="ml-3 font-medium">Déconnexion</span>}
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden relative">
        
        {/* Top Header */}
        <header className="h-16 bg-white shadow-sm flex items-center justify-between px-6 z-10">
          <button onClick={() => setSidebarOpen(!sidebarOpen)} className="text-gray-500 hover:text-gray-700">
            <Menu className="h-6 w-6" />
          </button>

          <div className="flex items-center space-x-6">
            <button className="relative p-1 rounded-full text-gray-400 hover:text-gray-500 focus:outline-none">
              <span className="sr-only">Notifications</span>
              <Bell className="h-6 w-6" />
              {stats.pending > 0 && <span className="absolute top-0 right-0 block h-2.5 w-2.5 rounded-full ring-2 ring-white bg-red-500"></span>}
            </button>
            <div className="flex items-center">
                <div className="h-8 w-8 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-700 font-bold border border-emerald-200 overflow-hidden">
                    {adminProfile.image.includes('http') ? (
                        <img src={adminProfile.image} alt={adminProfile.name} className="h-full w-full object-cover" />
                    ) : adminProfile.image}
                </div>
                <div className="ml-3">
                    <p className="text-sm font-medium text-gray-700">{adminProfile.name}</p>
                    <p className="text-xs text-gray-500">{adminProfile.role}</p>
                </div>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-100 p-6">
            
            {/* VIEW: DASHBOARD OVERVIEW */}
            {activeTab === 'dashboard' && (
                <div className="space-y-6">
                    <h2 className="text-2xl font-bold text-gray-800">Vue d'ensemble</h2>
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                        <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm flex items-center">
                            <div className="bg-blue-100 p-3 rounded-full text-blue-600"><Calendar className="h-6 w-6" /></div>
                            <div className="ml-5"><p className="text-sm text-gray-500">Total RDV</p><p className="text-2xl font-semibold">{stats.total}</p></div>
                        </div>
                        <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm flex items-center">
                            <div className="bg-yellow-100 p-3 rounded-full text-yellow-600"><Clock className="h-6 w-6" /></div>
                            <div className="ml-5"><p className="text-sm text-gray-500">En Attente</p><p className="text-2xl font-semibold">{stats.pending}</p></div>
                        </div>
                        <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm flex items-center">
                            <div className="bg-purple-100 p-3 rounded-full text-purple-600"><Video className="h-6 w-6" /></div>
                            <div className="ml-5"><p className="text-sm text-gray-500">Visio</p><p className="text-2xl font-semibold">{stats.video}</p></div>
                        </div>
                        <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm flex items-center">
                            <div className="bg-emerald-100 p-3 rounded-full text-emerald-600"><Check className="h-6 w-6" /></div>
                            <div className="ml-5"><p className="text-sm text-gray-500">Aujourd'hui</p><p className="text-2xl font-semibold">{stats.today}</p></div>
                        </div>
                    </div>
                </div>
            )}

            {/* VIEW: APPOINTMENTS LIST */}
            {activeTab === 'appointments' && (
                <div className="space-y-6">
                     <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                        <h2 className="text-2xl font-bold text-gray-800">Gestion des Rendez-vous</h2>
                        <div className="flex gap-2 flex-wrap">
                             {['all', 'pending', 'confirmed', 'completed', 'cancelled'].map(status => (
                                 <button key={status} onClick={() => setFilter(status)} className={`px-3 py-1.5 rounded-md text-sm font-medium ${filter === status ? 'bg-emerald-600 text-white' : 'bg-white text-gray-600 shadow-sm'}`}>
                                     {status === 'all' ? 'Tous' : statusLabels[status as keyof typeof statusLabels]}
                                 </button>
                             ))}
                        </div>
                    </div>
                    
                    <div className="bg-white shadow-sm rounded-xl border border-gray-200 overflow-hidden">
                        <div className="p-4 border-b border-gray-200 flex bg-gray-50">
                            <div className="relative max-w-sm w-full">
                                <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                                <input type="text" className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md sm:text-sm" placeholder="Rechercher..." value={search} onChange={(e) => setSearch(e.target.value)} />
                            </div>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-gray-200">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Patient</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Type</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Statut</th>
                                        <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-gray-200">
                                    {filteredAppointments.map((app) => (
                                        <tr key={app.id} className="hover:bg-gray-50">
                                            <td className="px-6 py-4">
                                                <div className="text-sm font-medium text-gray-900">{app.firstName} {app.lastName}</div>
                                                <div className="text-sm text-gray-500">{app.phone}</div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{formatDate(app.date)}<br/>{app.time}</td>
                                            <td className="px-6 py-4 whitespace-nowrap"><span className={`px-2 py-1 text-xs rounded-full ${app.type === 'video' ? 'bg-blue-100 text-blue-800' : 'bg-purple-100 text-purple-800'}`}>{app.type}</span></td>
                                            <td className="px-6 py-4 whitespace-nowrap"><span className={`px-2 py-1 text-xs rounded-full border ${statusColors[app.status]}`}>{statusLabels[app.status]}</span></td>
                                            <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                                <div className="flex justify-end items-center space-x-2">
                                                    
                                                    {/* Video Meet Actions */}
                                                    {app.type === 'video' && (
                                                        <div className="mr-2">
                                                            {app.meetLink ? (
                                                                <div className="flex items-center space-x-1">
                                                                    <button
                                                                        onClick={() => handleCopyLink(app.meetLink!)}
                                                                        title="Copier le lien"
                                                                        className="p-1 rounded bg-gray-100 text-gray-600 hover:bg-gray-200"
                                                                    >
                                                                        <Copy className="h-4 w-4" />
                                                                    </button>
                                                                    <a 
                                                                        href={app.meetLink} 
                                                                        target="_blank" 
                                                                        rel="noopener noreferrer"
                                                                        className="p-1 rounded bg-blue-50 text-blue-600 hover:bg-blue-100 flex items-center text-xs font-bold"
                                                                    >
                                                                        <ExternalLink className="h-3 w-3 mr-1" /> Meet
                                                                    </a>
                                                                </div>
                                                            ) : (
                                                                <button 
                                                                    onClick={() => {
                                                                        const link = generateMeetLink();
                                                                        onSetMeetLink(app.id, link);
                                                                    }}
                                                                    className="px-2 py-1 rounded bg-blue-600 text-white text-xs hover:bg-blue-700 flex items-center shadow-sm"
                                                                >
                                                                    <Video className="h-3 w-3 mr-1" /> Démarrer Meet
                                                                </button>
                                                            )}
                                                        </div>
                                                    )}

                                                    {app.status !== 'confirmed' && <button onClick={() => onUpdateStatus(app.id, 'confirmed')} className="p-1 rounded bg-emerald-50 text-emerald-600 hover:bg-emerald-100" title="Confirmer"><Check className="h-4 w-4"/></button>}
                                                    {app.status !== 'cancelled' && <button onClick={() => onUpdateStatus(app.id, 'cancelled')} className="p-1 rounded bg-orange-50 text-orange-600 hover:bg-orange-100" title="Annuler"><X className="h-4 w-4"/></button>}
                                                    <button onClick={() => onDelete(app.id)} className="p-1 rounded bg-red-50 text-red-600 hover:bg-red-100" title="Supprimer"><Trash2 className="h-4 w-4"/></button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            )}

            {/* VIEW: PATIENTS LIST */}
            {activeTab === 'patients' && (
                <div className="space-y-6">
                    <div className="flex justify-between items-center">
                        <h2 className="text-2xl font-bold text-gray-800">Dossiers Patients</h2>
                        <button onClick={() => setIsPatientFormOpen(true)} className="flex items-center px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700">
                            <Plus className="h-5 w-5 mr-2" />
                            Nouveau Patient
                        </button>
                    </div>

                    {/* CREATE PATIENT MODAL */}
                    {isPatientFormOpen && (
                        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm animate-fade-in-up">
                            <h3 className="text-lg font-bold mb-4">Ajouter un Patient (Manuel)</h3>
                            <form onSubmit={handleSubmitPatient} className="space-y-4">
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700">Prénom</label>
                                        <input type="text" required className="mt-1 block w-full rounded-md border border-gray-300 p-2 shadow-sm" value={newPatient.firstName} onChange={e => setNewPatient({...newPatient, firstName: e.target.value})} />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700">Nom</label>
                                        <input type="text" required className="mt-1 block w-full rounded-md border border-gray-300 p-2 shadow-sm" value={newPatient.lastName} onChange={e => setNewPatient({...newPatient, lastName: e.target.value})} />
                                    </div>
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700">Email</label>
                                        <input type="email" required className="mt-1 block w-full rounded-md border border-gray-300 p-2 shadow-sm" value={newPatient.email} onChange={e => setNewPatient({...newPatient, email: e.target.value})} />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700">Téléphone</label>
                                        <input type="tel" required className="mt-1 block w-full rounded-md border border-gray-300 p-2 shadow-sm" value={newPatient.phone} onChange={e => setNewPatient({...newPatient, phone: e.target.value})} />
                                    </div>
                                </div>
                                <div className="flex justify-end gap-2">
                                    <button type="button" onClick={() => setIsPatientFormOpen(false)} className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-md">Annuler</button>
                                    <button type="submit" className="px-4 py-2 bg-emerald-600 text-white rounded-md hover:bg-emerald-700">Enregistrer</button>
                                </div>
                            </form>
                        </div>
                    )}

                    <div className="bg-white shadow-sm rounded-xl border border-gray-200 overflow-hidden">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Nom</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Contact</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Source</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Action</th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {patients.map((p, idx) => (
                                    <tr key={idx} className="hover:bg-gray-50">
                                        <td className="px-6 py-4 text-sm font-medium text-gray-900">
                                            {p.firstName} {p.lastName}
                                        </td>
                                        <td className="px-6 py-4 text-sm text-gray-500">
                                            <div className="flex flex-col">
                                                <span className="flex items-center"><Mail className="h-3 w-3 mr-1"/> {p.email}</span>
                                                <span className="flex items-center"><Phone className="h-3 w-3 mr-1"/> {p.phone}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-sm text-gray-500">
                                            <span className={`px-2 py-1 text-xs rounded-full ${p.source === 'web' ? 'bg-blue-100 text-blue-800' : 'bg-orange-100 text-orange-800'}`}>
                                                {p.source === 'web' ? 'Site Web' : 'Manuel'}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-sm text-gray-500">
                                            <button 
                                                onClick={() => openPatientRecord(p.email)}
                                                className="inline-flex items-center px-3 py-1.5 border border-emerald-600 text-xs font-medium rounded-full text-emerald-600 bg-white hover:bg-emerald-50"
                                            >
                                                <FileText className="h-3 w-3 mr-1" />
                                                Dossier Médical
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}

            {/* VIEW: BLOG MANAGEMENT */}
            {activeTab === 'blog' && (
                <div className="space-y-6">
                    <div className="flex justify-between items-center">
                        <h2 className="text-2xl font-bold text-gray-800">Articles de Blog</h2>
                        <button onClick={() => openPostModal()} className="flex items-center px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700">
                            <Plus className="h-5 w-5 mr-2" />
                            Nouvel Article
                        </button>
                    </div>

                    {isPostFormOpen && (
                        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm animate-fade-in-up">
                            <h3 className="text-lg font-bold mb-4">{editingPost ? 'Modifier l\'article' : 'Rédiger un article'}</h3>
                            <form onSubmit={handleSubmitPost} className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Titre</label>
                                    <input type="text" required className="mt-1 block w-full rounded-md border border-gray-300 p-2 shadow-sm" value={newPost.title} onChange={e => setNewPost({...newPost, title: e.target.value})} />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                     <div>
                                        <label className="block text-sm font-medium text-gray-700">Catégorie</label>
                                        <input type="text" required className="mt-1 block w-full rounded-md border border-gray-300 p-2 shadow-sm" value={newPost.category} onChange={e => setNewPost({...newPost, category: e.target.value})} placeholder="Ex: Plantes" />
                                     </div>
                                     <div>
                                        <label className="block text-sm font-medium text-gray-700">Tags (séparés par virgule)</label>
                                        <input type="text" className="mt-1 block w-full rounded-md border border-gray-300 p-2 shadow-sm" value={newPost.tags} onChange={e => setNewPost({...newPost, tags: e.target.value})} placeholder="Santé, Bio, ..." />
                                     </div>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Image URL</label>
                                    <input type="text" className="mt-1 block w-full rounded-md border border-gray-300 p-2 shadow-sm" value={newPost.image} onChange={e => setNewPost({...newPost, image: e.target.value})} placeholder="https://..." />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Extrait</label>
                                    <input type="text" required className="mt-1 block w-full rounded-md border border-gray-300 p-2 shadow-sm" value={newPost.excerpt} onChange={e => setNewPost({...newPost, excerpt: e.target.value})} />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Contenu</label>
                                    <textarea required rows={8} className="mt-1 block w-full rounded-md border border-gray-300 p-2 shadow-sm" value={newPost.content} onChange={e => setNewPost({...newPost, content: e.target.value})}></textarea>
                                </div>
                                <div className="flex justify-end gap-2">
                                    <button type="button" onClick={() => setIsPostFormOpen(false)} className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-md">Annuler</button>
                                    <button type="submit" className="px-4 py-2 bg-emerald-600 text-white rounded-md hover:bg-emerald-700">{editingPost ? 'Mettre à jour' : 'Publier'}</button>
                                </div>
                            </form>
                        </div>
                    )}

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {blogPosts.map(post => (
                            <div key={post.id} className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm flex flex-col">
                                <div className="flex-1">
                                    <div className="flex justify-between items-start">
                                        <h3 className="font-bold text-lg">{post.title}</h3>
                                        <span className="text-xs bg-gray-100 px-2 py-1 rounded text-gray-600">{post.category}</span>
                                    </div>
                                    <p className="text-xs text-gray-500 mb-2">{post.date} - {post.comments?.length || 0} commentaires</p>
                                    <p className="text-sm text-gray-600 line-clamp-2">{post.excerpt}</p>
                                </div>
                                <div className="mt-4 flex justify-end gap-2">
                                    <button onClick={() => openPostModal(post)} className="text-blue-600 hover:bg-blue-50 p-2 rounded-md"><Edit className="h-4 w-4" /></button>
                                    <button onClick={() => onDeletePost(post.id)} className="text-red-600 hover:bg-red-50 p-2 rounded-md"><Trash2 className="h-4 w-4" /></button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* VIEW: PRODUCTS MANAGEMENT */}
            {activeTab === 'products' && (
                <div className="space-y-6">
                    <div className="flex justify-between items-center">
                        <h2 className="text-2xl font-bold text-gray-800">Gestion Produits</h2>
                        <button onClick={() => openProductModal()} className="flex items-center px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700">
                            <Plus className="h-5 w-5 mr-2" />
                            Ajouter Produit
                        </button>
                    </div>

                    {isProductFormOpen && (
                        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm animate-fade-in-up">
                            <h3 className="text-lg font-bold mb-4">{editingProduct ? 'Modifier Produit' : 'Nouveau Produit'}</h3>
                            <form onSubmit={handleSubmitProduct} className="space-y-4">
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700">Nom</label>
                                        <input type="text" required className="mt-1 block w-full rounded-md border border-gray-300 p-2 shadow-sm" value={newProduct.name} onChange={e => setNewProduct({...newProduct, name: e.target.value})} />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700">Prix (HTG)</label>
                                        <input type="number" required className="mt-1 block w-full rounded-md border border-gray-300 p-2 shadow-sm" value={newProduct.price} onChange={e => setNewProduct({...newProduct, price: e.target.value})} />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Image (Emoji ou URL)</label>
                                    <input type="text" required className="mt-1 block w-full rounded-md border border-gray-300 p-2 shadow-sm" value={newProduct.image} onChange={e => setNewProduct({...newProduct, image: e.target.value})} placeholder="🌿 ou https://..." />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Description Courte</label>
                                    <textarea required rows={2} className="mt-1 block w-full rounded-md border border-gray-300 p-2 shadow-sm" value={newProduct.description} onChange={e => setNewProduct({...newProduct, description: e.target.value})}></textarea>
                                </div>
                                
                                {/* DETAILED MEDICAL FIELDS */}
                                <div className="border-t border-gray-200 pt-4 mt-2">
                                    <h4 className="text-sm font-bold text-emerald-800 mb-3 flex items-center">
                                        <Package className="h-4 w-4 mr-2"/> Détails Techniques & Médicaux
                                    </h4>
                                    <div className="space-y-4">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700">Description Complète</label>
                                            <textarea className="mt-1 block w-full rounded-md border border-gray-300 p-2 shadow-sm" rows={3} value={newProduct.longDescription} onChange={e => setNewProduct({...newProduct, longDescription: e.target.value})} placeholder="Détails approfondis..."></textarea>
                                        </div>
                                        <div className="grid grid-cols-2 gap-4">
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700">Ingrédients</label>
                                                <textarea className="mt-1 block w-full rounded-md border border-gray-300 p-2 shadow-sm" rows={2} value={newProduct.ingredients} onChange={e => setNewProduct({...newProduct, ingredients: e.target.value})} placeholder="Liste des composants..."></textarea>
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700">Mode d'Utilisation</label>
                                                <textarea className="mt-1 block w-full rounded-md border border-gray-300 p-2 shadow-sm" rows={2} value={newProduct.usage} onChange={e => setNewProduct({...newProduct, usage: e.target.value})} placeholder="Posologie..."></textarea>
                                            </div>
                                        </div>
                                        <div className="grid grid-cols-2 gap-4">
                                            <div>
                                                <label className="block text-sm font-medium text-red-700">Contre-indications (Avertissements)</label>
                                                <textarea className="mt-1 block w-full rounded-md border border-red-200 bg-red-50 p-2 shadow-sm" rows={2} value={newProduct.warnings} onChange={e => setNewProduct({...newProduct, warnings: e.target.value})} placeholder="Allergies, grossesse..."></textarea>
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700">Volume / Quantité</label>
                                                <input type="text" className="mt-1 block w-full rounded-md border border-gray-300 p-2 shadow-sm" value={newProduct.volume} onChange={e => setNewProduct({...newProduct, volume: e.target.value})} placeholder="ex: 100ml, 50g, 60 capsules" />
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex justify-end gap-2">
                                    <button type="button" onClick={() => setIsProductFormOpen(false)} className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-md">Annuler</button>
                                    <button type="submit" className="px-4 py-2 bg-emerald-600 text-white rounded-md hover:bg-emerald-700">{editingProduct ? 'Enregistrer' : 'Ajouter'}</button>
                                </div>
                            </form>
                        </div>
                    )}

                    <div className="bg-white shadow-sm rounded-xl border border-gray-200 overflow-hidden">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Produit</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Prix</th>
                                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">Action</th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {products.map((product) => (
                                    <tr key={product.id} className="hover:bg-gray-50">
                                        <td className="px-6 py-4 whitespace-nowrap flex items-center">
                                            <span className="text-2xl mr-3">{product.image.includes('http') ? '📸' : product.image}</span>
                                            <div className="text-sm font-medium text-gray-900">
                                                {product.name}
                                                {product.volume && <span className="ml-2 text-xs text-gray-400">({product.volume})</span>}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{formatCurrency(product.price)}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                            <div className="flex justify-end gap-2">
                                                <button onClick={() => openProductModal(product)} className="text-blue-600 hover:text-blue-900"><Edit className="h-4 w-4" /></button>
                                                <button onClick={() => onDeleteProduct(product.id)} className="text-red-600 hover:text-red-900"><Trash2 className="h-4 w-4" /></button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}
            
            {/* VIEW: SETTINGS (ADMIN PROFILE) */}
            {activeTab === 'settings' && (
                <div className="space-y-6 max-w-2xl">
                    <h2 className="text-2xl font-bold text-gray-800">Paramètres du Compte</h2>
                    
                    <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
                        <form onSubmit={handleUpdateProfile} className="space-y-8">
                            
                            {/* Public Profile */}
                            <div>
                                <h3 className="text-lg font-medium text-gray-900 border-b pb-2 mb-4 flex items-center">
                                    <User className="h-5 w-5 mr-2 text-emerald-600" /> Profil Public
                                </h3>
                                <div className="grid grid-cols-1 gap-6">
                                    <div className="flex items-center space-x-6">
                                        <div className="h-20 w-20 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-700 font-bold border border-emerald-200 overflow-hidden text-2xl">
                                            {settingsForm.image.includes('http') ? (
                                                <img src={settingsForm.image} alt="Avatar" className="h-full w-full object-cover" />
                                            ) : settingsForm.image}
                                        </div>
                                        <div className="flex-1">
                                            <label className="block text-sm font-medium text-gray-700">Photo de profil (URL ou Initiales)</label>
                                            <div className="mt-1 flex rounded-md shadow-sm">
                                                <input
                                                    type="text"
                                                    value={settingsForm.image}
                                                    onChange={(e) => setSettingsForm({ ...settingsForm, image: e.target.value })}
                                                    className="flex-1 block w-full rounded-md border border-gray-300 p-2 sm:text-sm focus:ring-emerald-500 focus:border-emerald-500"
                                                    placeholder="https://..."
                                                />
                                            </div>
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700">Nom complet</label>
                                        <input
                                            type="text"
                                            required
                                            value={settingsForm.name}
                                            onChange={(e) => setSettingsForm({ ...settingsForm, name: e.target.value })}
                                            className="mt-1 block w-full rounded-md border border-gray-300 p-2 shadow-sm focus:ring-emerald-500 focus:border-emerald-500 sm:text-sm"
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Security */}
                            <div>
                                <h3 className="text-lg font-medium text-gray-900 border-b pb-2 mb-4 flex items-center">
                                    <Shield className="h-5 w-5 mr-2 text-emerald-600" /> Sécurité
                                </h3>
                                <div className="space-y-4">
                                    <div className="bg-yellow-50 p-3 rounded-md border border-yellow-100 text-sm text-yellow-800 flex items-start">
                                        <AlertTriangle className="h-4 w-4 mr-2 mt-0.5" />
                                        Laisser vide si vous ne souhaitez pas changer de mot de passe.
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700">Mot de passe actuel</label>
                                        <input
                                            type="password"
                                            value={settingsForm.currentPassword}
                                            onChange={(e) => setSettingsForm({ ...settingsForm, currentPassword: e.target.value })}
                                            className="mt-1 block w-full rounded-md border border-gray-300 p-2 shadow-sm focus:ring-emerald-500 focus:border-emerald-500 sm:text-sm"
                                        />
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700">Nouveau mot de passe</label>
                                            <input
                                                type="password"
                                                value={settingsForm.newPassword}
                                                onChange={(e) => setSettingsForm({ ...settingsForm, newPassword: e.target.value })}
                                                className="mt-1 block w-full rounded-md border border-gray-300 p-2 shadow-sm focus:ring-emerald-500 focus:border-emerald-500 sm:text-sm"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700">Confirmer nouveau mot de passe</label>
                                            <input
                                                type="password"
                                                value={settingsForm.confirmPassword}
                                                onChange={(e) => setSettingsForm({ ...settingsForm, confirmPassword: e.target.value })}
                                                className="mt-1 block w-full rounded-md border border-gray-300 p-2 shadow-sm focus:ring-emerald-500 focus:border-emerald-500 sm:text-sm"
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="flex justify-end pt-4">
                                <button
                                    type="submit"
                                    className="inline-flex items-center px-6 py-3 border border-transparent rounded-md shadow-sm text-base font-medium text-white bg-emerald-600 hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500"
                                >
                                    <Save className="h-5 w-5 mr-2" />
                                    Enregistrer les modifications
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

        </main>
      </div>

      {/* PATIENT RECORD MODAL (FICHA TÉCNICA) */}
      {selectedPatientEmail && editingRecord && (
          <div className="fixed inset-0 z-50 overflow-y-auto" aria-labelledby="modal-title" role="dialog" aria-modal="true">
             <div className="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
                <div className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity" onClick={() => setSelectedPatientEmail(null)}></div>
                <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>
                
                <div className="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-4xl sm:w-full">
                    <div className="bg-emerald-600 px-4 py-3 sm:px-6 flex justify-between items-center">
                        <h3 className="text-lg leading-6 font-medium text-white flex items-center">
                            <FileText className="h-5 w-5 mr-2" />
                            Dossier Médical: {selectedPatientEmail}
                        </h3>
                        <button onClick={() => setSelectedPatientEmail(null)} className="text-emerald-100 hover:text-white"><X className="h-6 w-6" /></button>
                    </div>
                    
                    <div className="px-4 pt-5 pb-4 sm:p-6 bg-gray-50">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {/* Left Col: Critical Info */}
                            <div className="space-y-4">
                                <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
                                    <label className="block text-sm font-bold text-red-700 mb-2">Allergies Connues</label>
                                    <textarea 
                                        className="w-full border-red-200 rounded-md focus:ring-red-500 focus:border-red-500 bg-red-50 text-sm" 
                                        rows={3}
                                        value={editingRecord.allergies}
                                        onChange={e => setEditingRecord({...editingRecord, allergies: e.target.value})}
                                        placeholder="Liste des allergies..."
                                    />
                                </div>
                                <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
                                    <label className="block text-sm font-bold text-gray-700 mb-2">Médication Actuelle</label>
                                    <textarea 
                                        className="w-full border-gray-300 rounded-md focus:ring-emerald-500 focus:border-emerald-500 text-sm" 
                                        rows={3}
                                        value={editingRecord.currentMedication}
                                        onChange={e => setEditingRecord({...editingRecord, currentMedication: e.target.value})}
                                        placeholder="Médicaments pris actuellement..."
                                    />
                                </div>
                            </div>

                            {/* Right Col: History */}
                            <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 h-full">
                                <label className="block text-sm font-bold text-gray-700 mb-2">Antécédents Médicaux</label>
                                <textarea 
                                    className="w-full border-gray-300 rounded-md focus:ring-emerald-500 focus:border-emerald-500 text-sm h-48" 
                                    value={editingRecord.medicalHistory}
                                    onChange={e => setEditingRecord({...editingRecord, medicalHistory: e.target.value})}
                                    placeholder="Diabète, hypertension, chirurgies..."
                                />
                            </div>
                        </div>

                        {/* Bottom: Doctor Notes */}
                        <div className="mt-6 bg-white p-4 rounded-lg shadow-sm border border-gray-200">
                             <label className="block text-sm font-bold text-emerald-800 mb-2 flex items-center">
                                 <Edit className="h-4 w-4 mr-2" /> Notes du Médecin (Privé)
                             </label>
                             <textarea 
                                className="w-full border-emerald-100 rounded-md focus:ring-emerald-500 focus:border-emerald-500 bg-emerald-50/50 text-sm p-3 font-mono" 
                                rows={6}
                                value={editingRecord.doctorNotes}
                                onChange={e => setEditingRecord({...editingRecord, doctorNotes: e.target.value})}
                                placeholder="Observations cliniques, diagnostic, plan de traitement..."
                             />
                        </div>
                    </div>

                    <div className="bg-gray-100 px-4 py-3 sm:px-6 flex justify-between items-center">
                        <span className="text-xs text-gray-500">Dernière mise à jour: {new Date(editingRecord.lastUpdated).toLocaleString()}</span>
                        <div className="flex gap-2">
                             <button onClick={() => setSelectedPatientEmail(null)} className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 bg-white hover:bg-gray-50 font-medium">Fermer</button>
                             <button onClick={savePatientRecord} className="px-4 py-2 border border-transparent rounded-md text-white bg-emerald-600 hover:bg-emerald-700 font-medium flex items-center">
                                 <Save className="h-4 w-4 mr-2" /> Enregistrer Dossier
                             </button>
                        </div>
                    </div>
                </div>
             </div>
          </div>
      )}
    </div>
  );
};

export default AdminDashboard;
