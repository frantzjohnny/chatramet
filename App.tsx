
import React, { useState, useEffect } from 'react';
import { CartItem, Product, Appointment, AppointmentStatus, BlogPost, PatientRecord, Patient, Comment, AdminProfile } from './types';
import { INITIAL_APPOINTMENTS_KEY, INITIAL_CART_KEY, INITIAL_PRODUCTS, INITIAL_BLOG_POSTS, PRODUCTS_KEY, BLOG_KEY, PATIENT_RECORDS_KEY, PATIENTS_KEY, ADMIN_PROFILE_KEY, DEFAULT_ADMIN_PROFILE } from './constants';
import { generateId } from './utils';

import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import About from './components/About';
import Blog from './components/Blog';
import ArticleView from './components/ArticleView';
import Products from './components/Products';
import AllProducts from './components/AllProducts';
import ProductDetail from './components/ProductDetail';
import AppointmentModal from './components/AppointmentForm';
import Footer from './components/Footer';
import CartSidebar from './components/CartSidebar';
import AdminDashboard from './components/AdminDashboard';
import Login from './components/Login';
import Chatbot from './components/Chatbot';
import Checkout from './components/Checkout';
import Contact from './components/Contact';

const App: React.FC = () => {
  const [view, setView] = useState<'landing' | 'dashboard' | 'checkout' | 'article' | 'product' | 'all-products'>('landing');
  
  // Data States
  const [cart, setCart] = useState<CartItem[]>([]);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>(INITIAL_BLOG_POSTS);
  const [patientRecords, setPatientRecords] = useState<PatientRecord[]>([]);
  const [manualPatients, setManualPatients] = useState<Patient[]>([]);
  const [adminProfile, setAdminProfile] = useState<AdminProfile>(DEFAULT_ADMIN_PROFILE);

  // UI States
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAppointmentModalOpen, setIsAppointmentModalOpen] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  
  // Authentication State
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Load data from localStorage
  useEffect(() => {
    const savedAppointments = localStorage.getItem(INITIAL_APPOINTMENTS_KEY);
    if (savedAppointments) setAppointments(JSON.parse(savedAppointments));

    const savedCart = localStorage.getItem(INITIAL_CART_KEY);
    if (savedCart) setCart(JSON.parse(savedCart));

    const savedProducts = localStorage.getItem(PRODUCTS_KEY);
    if (savedProducts) setProducts(JSON.parse(savedProducts));

    const savedBlog = localStorage.getItem(BLOG_KEY);
    if (savedBlog) setBlogPosts(JSON.parse(savedBlog));

    const savedRecords = localStorage.getItem(PATIENT_RECORDS_KEY);
    if (savedRecords) setPatientRecords(JSON.parse(savedRecords));
    
    const savedManualPatients = localStorage.getItem(PATIENTS_KEY);
    if (savedManualPatients) setManualPatients(JSON.parse(savedManualPatients));

    const savedAdmin = localStorage.getItem(ADMIN_PROFILE_KEY);
    if (savedAdmin) setAdminProfile(JSON.parse(savedAdmin));
  }, []);

  // Save data to localStorage (Effects)
  useEffect(() => { localStorage.setItem(INITIAL_APPOINTMENTS_KEY, JSON.stringify(appointments)); }, [appointments]);
  useEffect(() => { localStorage.setItem(INITIAL_CART_KEY, JSON.stringify(cart)); }, [cart]);
  useEffect(() => { localStorage.setItem(PRODUCTS_KEY, JSON.stringify(products)); }, [products]);
  useEffect(() => { localStorage.setItem(BLOG_KEY, JSON.stringify(blogPosts)); }, [blogPosts]);
  useEffect(() => { localStorage.setItem(PATIENT_RECORDS_KEY, JSON.stringify(patientRecords)); }, [patientRecords]);
  useEffect(() => { localStorage.setItem(PATIENTS_KEY, JSON.stringify(manualPatients)); }, [manualPatients]);
  useEffect(() => { localStorage.setItem(ADMIN_PROFILE_KEY, JSON.stringify(adminProfile)); }, [adminProfile]);

  // Derived Patients List (Combine Appointments & Manual)
  const allPatients: Patient[] = React.useMemo(() => {
      const fromAppointments = appointments.reduce((acc: Patient[], app) => {
          if (!acc.find(p => p.email === app.email)) {
              acc.push({
                  id: `web-${app.email}`,
                  firstName: app.firstName,
                  lastName: app.lastName,
                  email: app.email,
                  phone: app.phone,
                  createdAt: new Date(app.createdAt).toISOString(),
                  source: 'web'
              });
          }
          return acc;
      }, []);
      
      // Filter duplicates if any
      const uniqueManual = manualPatients.filter(mp => !fromAppointments.find(ap => ap.email === mp.email));
      
      return [...fromAppointments, ...uniqueManual];
  }, [appointments, manualPatients]);

  // Cart Logic
  const addToCart = (product: Product, quantity: number = 1) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [...prev, { ...product, quantity: quantity }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (id: number) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const handleCheckoutStart = () => {
      setIsCartOpen(false);
      setView('checkout');
  };

  const handleCheckoutComplete = () => {
      setCart([]);
      alert("Commande réussie! Merci.");
      setView('landing');
  };

  // Appointment Logic
  const handleAppointmentSubmit = async (data: any) => {
    const newAppointment: Appointment = {
      id: generateId(),
      ...data,
      status: 'pending',
      createdAt: Date.now()
    };
    setAppointments(prev => [...prev, newAppointment]);
  };

  // Admin Logic
  const handleLogin = () => setIsAuthenticated(true);
  const handleLogout = () => { setIsAuthenticated(false); setView('landing'); };
  
  const handleUpdateProfile = (newProfile: AdminProfile) => {
      setAdminProfile(newProfile);
  };

  const updateAppointmentStatus = (id: string, status: AppointmentStatus) => {
    setAppointments(prev => prev.map(app => app.id === id ? { ...app, status } : app));
  };

  const setMeetLink = (id: string, link: string) => {
    setAppointments(prev => prev.map(app => app.id === id ? { ...app, meetLink: link } : app));
  };

  const deleteAppointment = (id: string) => {
    if (window.confirm("Êtes-vous sûr de vouloir supprimer ce rendez-vous ?")) {
      setAppointments(prev => prev.filter(app => app.id !== id));
    }
  };

  // Blog Management
  const handleAddPost = (post: Omit<BlogPost, 'id' | 'date' | 'author' | 'comments'>) => {
      const newPost: BlogPost = {
          ...post,
          id: generateId(),
          date: new Date().toISOString(),
          author: adminProfile.name, // Use current admin name
          comments: []
      };
      setBlogPosts(prev => [newPost, ...prev]);
  };

  const handleUpdatePost = (updatedPost: BlogPost) => {
      setBlogPosts(prev => prev.map(p => p.id === updatedPost.id ? updatedPost : p));
  };

  const handleDeletePost = (id: string) => {
      if(window.confirm("Supprimer cet article ?")) {
          setBlogPosts(prev => prev.filter(p => p.id !== id));
      }
  };

  const handleAddComment = (postId: string, text: string) => {
      const newComment: Comment = {
          id: generateId(),
          author: 'Visiteur', // In a real app, this would be the logged in user
          text,
          date: new Date().toISOString()
      };
      setBlogPosts(prev => prev.map(post => {
          if (post.id === postId) {
              return { ...post, comments: [...post.comments, newComment] };
          }
          return post;
      }));
  };

  // Product Management
  const handleAddProduct = (productData: Omit<Product, 'id'>) => {
      const newId = Math.max(...products.map(p => p.id), 0) + 1;
      const newProduct: Product = { ...productData, id: newId };
      setProducts(prev => [...prev, newProduct]);
  };

  const handleUpdateProduct = (updatedProduct: Product) => {
      setProducts(prev => prev.map(p => p.id === updatedProduct.id ? updatedProduct : p));
  };

  const handleDeleteProduct = (id: number) => {
      if(window.confirm("Supprimer ce produit ?")) {
          setProducts(prev => prev.filter(p => p.id !== id));
      }
  };

  // Patient Management
  const handleUpdatePatientRecord = (record: PatientRecord) => {
      setPatientRecords(prev => {
          const index = prev.findIndex(r => r.patientEmail === record.patientEmail);
          if (index >= 0) {
              const updated = [...prev];
              updated[index] = record;
              return updated;
          }
          return [...prev, record];
      });
  };

  const handleAddPatient = (patientData: Omit<Patient, 'id' | 'createdAt' | 'source'>) => {
      const newPatient: Patient = {
          ...patientData,
          id: generateId(),
          createdAt: new Date().toISOString(),
          source: 'manual'
      };
      setManualPatients(prev => [...prev, newPatient]);
  };

  // Navigation Logic
  const handleViewPost = (post: BlogPost) => {
      setSelectedPost(post);
      setView('article');
      window.scrollTo(0, 0);
  };

  const handleViewProduct = (product: Product) => {
      setSelectedProduct(product);
      setView('product');
      window.scrollTo(0, 0);
  };

  // View Rendering Logic
  if (view === 'dashboard') {
    if (!isAuthenticated) {
      return (
        <Login 
            onLogin={handleLogin} 
            onBack={() => setView('landing')} 
            currentProfile={adminProfile}
        />
      );
    }
    return (
      <AdminDashboard 
        appointments={appointments}
        products={products}
        blogPosts={blogPosts}
        patientRecords={patientRecords}
        patients={allPatients}
        adminProfile={adminProfile}
        onUpdateProfile={handleUpdateProfile}
        onUpdateStatus={updateAppointmentStatus}
        onSetMeetLink={setMeetLink}
        onDelete={deleteAppointment}
        onLogout={handleLogout}
        onAddPost={handleAddPost}
        onUpdatePost={handleUpdatePost}
        onDeletePost={handleDeletePost}
        onAddProduct={handleAddProduct}
        onUpdateProduct={handleUpdateProduct}
        onDeleteProduct={handleDeleteProduct}
        onUpdatePatientRecord={handleUpdatePatientRecord}
        onAddPatient={handleAddPatient}
      />
    );
  }

  if (view === 'checkout') {
      return (
          <Checkout 
            cartItems={cart} 
            onBack={() => setView('landing')} 
            onComplete={handleCheckoutComplete}
          />
      );
  }

  if (view === 'article' && selectedPost) {
      return (
          <div className="min-h-screen flex flex-col relative bg-gray-50">
             <Header 
                cartItemCount={cart.reduce((a, b) => a + b.quantity, 0)} 
                onCartClick={() => setIsCartOpen(true)}
                onNavigate={(v) => setView(v as any)}
                onOpenAppointment={() => setIsAppointmentModalOpen(true)}
             />
             <ArticleView 
                post={selectedPost} 
                onBack={() => setView('landing')} 
                onAddComment={handleAddComment}
             />
             <Footer onAdminClick={() => setView('dashboard')} />
          </div>
      );
  }

  if (view === 'product' && selectedProduct) {
      return (
          <div className="min-h-screen flex flex-col relative bg-gray-50">
             <Header 
                cartItemCount={cart.reduce((a, b) => a + b.quantity, 0)} 
                onCartClick={() => setIsCartOpen(true)}
                onNavigate={(v) => setView(v as any)}
                onOpenAppointment={() => setIsAppointmentModalOpen(true)}
             />
             <ProductDetail 
                product={selectedProduct}
                allProducts={products}
                onBack={() => setView('landing')} 
                onAddToCart={addToCart}
                onViewProduct={handleViewProduct}
             />
             <Footer onAdminClick={() => setView('dashboard')} />
             <CartSidebar 
                isOpen={isCartOpen} 
                onClose={() => setIsCartOpen(false)} 
                cartItems={cart} 
                onRemoveItem={removeFromCart}
                onClearCart={handleCheckoutStart} 
             />
          </div>
      );
  }

  if (view === 'all-products') {
      return (
          <div className="min-h-screen flex flex-col relative bg-gray-50">
             <Header 
                cartItemCount={cart.reduce((a, b) => a + b.quantity, 0)} 
                onCartClick={() => setIsCartOpen(true)}
                onNavigate={(v) => setView(v as any)}
                onOpenAppointment={() => setIsAppointmentModalOpen(true)}
             />
             <AllProducts 
                products={products}
                onBack={() => setView('landing')} 
                onAddToCart={(p) => addToCart(p, 1)}
                onViewProduct={handleViewProduct}
             />
             <Footer onAdminClick={() => setView('dashboard')} />
             <CartSidebar 
                isOpen={isCartOpen} 
                onClose={() => setIsCartOpen(false)} 
                cartItems={cart} 
                onRemoveItem={removeFromCart}
                onClearCart={handleCheckoutStart} 
             />
          </div>
      );
  }

  return (
    <div className="min-h-screen flex flex-col relative bg-gray-50">
      <Header 
        cartItemCount={cart.reduce((a, b) => a + b.quantity, 0)} 
        onCartClick={() => setIsCartOpen(true)}
        onNavigate={(v) => {
            if (v === 'dashboard') {
                setView('dashboard');
            } else {
                 setView('landing');
                 window.scrollTo({top: 0, behavior: 'smooth'});
            }
        }}
        onOpenAppointment={() => setIsAppointmentModalOpen(true)}
      />
      
      <main className="flex-grow">
        <Hero 
            onOpenAppointment={() => setIsAppointmentModalOpen(true)}
            onOpenChat={() => setIsChatOpen(true)}
        />
        <Services />
        <About />
        <Blog posts={blogPosts} onViewPost={handleViewPost} />
        <Products 
            products={products} 
            onAddToCart={(p) => addToCart(p, 1)} 
            onViewProduct={handleViewProduct} 
            onViewAll={() => {
                setView('all-products');
                window.scrollTo({top: 0, behavior: 'smooth'});
            }}
        />
        <Contact />
      </main>

      <Footer onAdminClick={() => setView('dashboard')} />

      {/* Modals & Overlays */}
      <CartSidebar 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        cartItems={cart} 
        onRemoveItem={removeFromCart}
        onClearCart={handleCheckoutStart} 
      />

      <AppointmentModal 
        isOpen={isAppointmentModalOpen}
        onClose={() => setIsAppointmentModalOpen(false)}
        onSubmit={handleAppointmentSubmit}
      />

      <Chatbot 
        isOpen={isChatOpen}
        onClose={() => setIsChatOpen(!isChatOpen)}
        onOpenAppointment={() => {
            setIsChatOpen(false);
            setIsAppointmentModalOpen(true);
        }}
      />
    </div>
  );
};

export default App;
