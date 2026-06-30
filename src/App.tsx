import { useState, useEffect, useCallback } from 'react';
import { createClient } from '@supabase/supabase-js';
import {
  Shield,
  AlertTriangle,
  Heart,
  Home,
  Monitor,
  Briefcase,
  Mail,
  Bitcoin,
  TrendingUp,
  Gift,
  UserX,
  ShoppingCart,
  ChevronRight,
  Clock,
  CheckCircle,
  Search,
  FileText,
  Users,
  Award,
  Menu,
  X,
  ExternalLink,
  DollarSign,
  MapPin,
  Calendar,
  Send,
  Loader2,
  RefreshCw,
} from 'lucide-react';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

const supabase = supabaseUrl && supabaseAnonKey
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

interface ScamCategory {
  id: string;
  name: string;
  slug: string;
  description: string;
  icon: string;
  color: string;
  sort_order: number;
}

interface ScamReport {
  id: string;
  category_id: string;
  title: string;
  description: string;
  contact_email: string;
  scammer_details: string;
  financial_loss: number;
  currency: string;
  status: string;
  case_number: string;
  reported_date: string;
  location: string;
  created_at: string;
}

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  heart: Heart,
  home: Home,
  monitor: Monitor,
  briefcase: Briefcase,
  mail: Mail,
  bitcoin: Bitcoin,
  'trending-up': TrendingUp,
  gift: Gift,
  'user-x': UserX,
  'shopping-cart': ShoppingCart,
  'shield-alert': AlertTriangle,
};

const stats = [
  { icon: Users, value: '50K+', label: 'Cases Reported' },
  { icon: CheckCircle, value: '$2.3M', label: 'Losses Prevented' },
  { icon: Award, value: '98%', label: 'Satisfaction Rate' },
  { icon: Clock, value: '24/7', label: 'Support Available' },
];

function App() {
  const [categories, setCategories] = useState<ScamCategory[]>([]);
  const [reports, setReports] = useState<ScamReport[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [formLoading, setFormLoading] = useState(false);
  const [formSuccess, setFormSuccess] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [submittedCaseNumber, setSubmittedCaseNumber] = useState('');
  const [liveIndicator, setLiveIndicator] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    contact_email: '',
    scammer_details: '',
    financial_loss: '',
    location: '',
    website_url: '',
  });

  const fetchCategories = useCallback(async () => {
    if (!supabase) return;
    const { data } = await supabase
      .from('scam_categories')
      .select('*')
      .order('sort_order');
    if (data) setCategories(data);
  }, []);

  const fetchReports = useCallback(async () => {
    if (!supabase) return;
    const { data } = await supabase
      .from('scam_reports')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(20);
    if (data) setReports(data);
  }, []);

  useEffect(() => {
    if (supabase) {
      fetchCategories();
      fetchReports();

      // Set up real-time subscription for ALL changes (INSERT, UPDATE)
      const channel = supabase
        .channel('scam_reports_changes')
        .on(
          'postgres_changes',
          { event: 'INSERT', schema: 'public', table: 'scam_reports' },
          (payload) => {
            const newReport = payload.new as ScamReport;
            setReports((prev) => {
              // Avoid duplicates
              if (prev.some(r => r.id === newReport.id)) return prev;
              return [newReport, ...prev].slice(0, 20);
            });
            // Flash the live indicator
            setLiveIndicator(true);
            setTimeout(() => setLiveIndicator(false), 2000);
          }
        )
        .on(
          'postgres_changes',
          { event: 'UPDATE', schema: 'public', table: 'scam_reports' },
          (payload) => {
            const updatedReport = payload.new as ScamReport;
            setReports((prev) =>
              prev.map(r => r.id === updatedReport.id ? updatedReport : r)
            );
          }
        )
        .subscribe();

      return () => {
        supabase.removeChannel(channel);
      };
    } else {
      // Use mock data if Supabase is not configured
      setCategories(mockCategories);
      setReports(mockReports);
    }
  }, [fetchCategories, fetchReports]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (!supabase) {
      setFormError('Database connection not available. Please try again later.');
      return;
    }

    if (!selectedCategory) {
      setFormError('Please select a scam category.');
      return;
    }

    if (!formData.title.trim() || !formData.description.trim()) {
      setFormError('Please fill in the title and description.');
      return;
    }

    setFormLoading(true);
    try {
      const { data, error } = await supabase
        .from('scam_reports')
        .insert({
          category_id: selectedCategory,
          title: formData.title,
          description: formData.description,
          contact_email: formData.contact_email,
          scammer_details: formData.scammer_details,
          financial_loss: parseFloat(formData.financial_loss) || 0,
          location: formData.location,
          website_url: formData.website_url,
        })
        .select()
        .maybeSingle();

      if (error) {
        console.error('Supabase insert error:', error);
        setFormError('Failed to submit report. Please try again.');
        return;
      }

      if (data) {
        // Immediately add the new report to the list for instant feedback
        setReports((prev) => {
          if (prev.some(r => r.id === data.id)) return prev;
          return [data, ...prev].slice(0, 20);
        });
        setLiveIndicator(true);
        setTimeout(() => setLiveIndicator(false), 2000);

        setSubmittedCaseNumber(data.case_number);
        setFormSuccess(true);
        setFormData({
          title: '',
          description: '',
          contact_email: '',
          scammer_details: '',
          financial_loss: '',
          location: '',
          website_url: '',
        });
        setSelectedCategory('');
        setTimeout(() => {
          setShowForm(false);
          setFormSuccess(false);
          setSubmittedCaseNumber('');
        }, 4000);
      }
    } catch (err) {
      console.error('Submit error:', err);
      setFormError('An unexpected error occurred. Please try again.');
    } finally {
      setFormLoading(false);
    }
  };

  const getStatusBadge = (status: string) => {
    const styles: Record<string, string> = {
      pending: 'bg-amber-100 text-amber-700 border-amber-200',
      investigating: 'bg-blue-100 text-blue-700 border-blue-200',
      resolved: 'bg-emerald-100 text-emerald-700 border-emerald-200',
      closed: 'bg-slate-100 text-slate-700 border-slate-200',
    };
    return styles[status] || styles.pending;
  };

  const displayCategories = categories.length > 0 ? categories : mockCategories;
  const displayReports = reports.length > 0 ? reports : mockReports;

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-gradient-to-br from-blue-600 to-blue-700 shadow-lg shadow-blue-500/25">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold text-slate-900">
                Consumer<span className="text-blue-600">Shield</span>
              </span>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              <a href="#categories" className="text-slate-600 hover:text-blue-600 transition-colors font-medium">
                Scam Types
              </a>
              <a href="#live-cases" className="text-slate-600 hover:text-blue-600 transition-colors font-medium">
                Live Cases
              </a>
              <a href="#about" className="text-slate-600 hover:text-blue-600 transition-colors font-medium">
                About
              </a>
              <button
                onClick={() => setShowForm(true)}
                className="btn-primary"
              >
                Report a Scam
                <AlertTriangle className="w-4 h-4 ml-2" />
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2 rounded-lg hover:bg-slate-100"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-slate-100 py-4 px-4 space-y-3">
            <a
              href="#categories"
              className="block py-2 px-4 rounded-lg hover:bg-slate-50 text-slate-700 font-medium"
              onClick={() => setMobileMenuOpen(false)}
            >
              Scam Types
            </a>
            <a
              href="#live-cases"
              className="block py-2 px-4 rounded-lg hover:bg-slate-50 text-slate-700 font-medium"
              onClick={() => setMobileMenuOpen(false)}
            >
              Live Cases
            </a>
            <a
              href="#about"
              className="block py-2 px-4 rounded-lg hover:bg-slate-50 text-slate-700 font-medium"
              onClick={() => setMobileMenuOpen(false)}
            >
              About
            </a>
            <button
              onClick={() => {
                setShowForm(true);
                setMobileMenuOpen(false);
              }}
              className="btn-primary w-full"
            >
              Report a Scam
            </button>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative pt-24 pb-16 lg:pt-32 lg:pb-24 overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
          <div className="absolute inset-0 opacity-20">
            <img
              src="https://images.pexels.com/photos/60504/security-protection-anti-virus-software-60504.jpeg?auto=compress&cs=tinysrgb&w=1920"
              alt=""
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-br from-blue-900/80 via-slate-900/90 to-slate-900" />
        </div>

        {/* Grid Pattern Overlay */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.3) 1px, transparent 0)',
            backgroundSize: '40px 40px'
          }} />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-blue-200 text-sm font-medium mb-6 animate-fade-in">
              <Shield className="w-4 h-4" />
              Trusted by over 50,000 consumers worldwide
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 animate-slide-up text-balance">
              Protect Yourself from{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">
                Online Scams
              </span>
            </h1>

            <p className="text-lg sm:text-xl text-slate-300 mb-8 max-w-2xl mx-auto animate-slide-up stagger-1">
              Report scams, track cases, and help build a safer digital world. Our platform connects you with resources and a community dedicated to fighting fraud.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up stagger-2">
              <button
                onClick={() => setShowForm(true)}
                className="btn-primary text-lg px-8 py-4"
              >
                Report a Scam Now
                <ChevronRight className="w-5 h-5 ml-2" />
              </button>
              <a
                href="#live-cases"
                className="btn-secondary bg-white/10 border-white/30 text-white hover:bg-white/20 hover:border-white/40"
              >
                View Live Cases
                <ExternalLink className="w-4 h-4 ml-2" />
              </a>
            </div>
          </div>

          {/* Stats */}
          <div className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-6 animate-slide-up stagger-3">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6 text-center hover:bg-white/10 transition-all duration-300"
              >
                <stat.icon className="w-8 h-8 text-blue-400 mx-auto mb-3" />
                <div className="text-2xl sm:text-3xl font-bold text-white mb-1">
                  {stat.value}
                </div>
                <div className="text-sm text-slate-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Scam Categories Section */}
      <section id="categories" className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
              Common Scam Categories
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Learn to recognize different types of scams. Click on any category to report an incident.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
            {displayCategories.map((category, index) => {
              const IconComponent = iconMap[category.icon] || AlertTriangle;
              return (
                <button
                  key={category.id || index}
                  onClick={() => {
                    setSelectedCategory(category.id);
                    setShowForm(true);
                  }}
                  className="card p-6 text-left group hover:border-blue-200 hover:shadow-blue-100/50 cursor-pointer"
                >
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center mb-4 transition-transform group-hover:scale-110 bg-${category.color}-100`}>
                    <IconComponent className={`w-6 h-6 text-${category.color}-600`} />
                  </div>
                  <h3 className="font-semibold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">
                    {category.name}
                  </h3>
                  <p className="text-sm text-slate-500 line-clamp-2">
                    {category.description}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Live Cases Dashboard */}
      <section id="live-cases" className="py-16 lg:py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-2">
                Live Case Stream
              </h2>
              <p className="text-lg text-slate-600">
                Real-time updates of reported scams in our system
              </p>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={fetchReports}
                className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-slate-600 hover:text-blue-600 hover:bg-white rounded-lg transition-colors"
              >
                <RefreshCw className="w-4 h-4" />
                Refresh
              </button>
              <div className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all duration-500 ${
                liveIndicator
                  ? 'bg-blue-100 ring-2 ring-blue-300 scale-105'
                  : 'bg-emerald-100'
              }`}>
                <div className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  liveIndicator ? 'bg-blue-500 scale-125' : 'bg-emerald-500 animate-pulse'
                }`} />
                <span className={`text-sm font-medium transition-colors ${
                  liveIndicator ? 'text-blue-700' : 'text-emerald-700'
                }`}>
                  {liveIndicator ? 'New Report!' : 'Live Updates'}
                </span>
              </div>
            </div>
          </div>

          <div className="grid gap-4">
            {displayReports.map((report, index) => {
              const category = displayCategories.find(c => c.id === report.category_id);
              const IconComponent = category ? iconMap[category.icon] || AlertTriangle : AlertTriangle;
              return (
                <div
                  key={report.id || index}
                  className="card p-6 hover:border-blue-100 cursor-pointer group"
                >
                  <div className="flex flex-col sm:flex-row gap-4">
                    <div className="flex-shrink-0">
                      <div className={`w-14 h-14 rounded-xl flex items-center justify-center bg-${category?.color || 'blue'}-100`}>
                        <IconComponent className={`w-7 h-7 text-${category?.color || 'blue'}-600`} />
                      </div>
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 mb-2">
                        <span className="text-xs font-mono text-slate-400">#{report.case_number}</span>
                        <span className={`text-xs px-2 py-0.5 rounded-full border font-medium ${getStatusBadge(report.status)}`}>
                          {report.status.charAt(0).toUpperCase() + report.status.slice(1)}
                        </span>
                      </div>

                      <h3 className="font-semibold text-slate-900 mb-1 group-hover:text-blue-600 transition-colors">
                        {report.title}
                      </h3>

                      <p className="text-sm text-slate-600 line-clamp-2 mb-3">
                        {report.description}
                      </p>

                      <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500">
                        {report.location && (
                          <span className="flex items-center gap-1">
                            <MapPin className="w-3 h-3" />
                            {report.location}
                          </span>
                        )}
                        {report.financial_loss > 0 && (
                          <span className="flex items-center gap-1 text-rose-600 font-medium">
                            <DollarSign className="w-3 h-3" />
                            {report.currency} {report.financial_loss.toLocaleString()} lost
                          </span>
                        )}
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {new Date(report.created_at).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {displayReports.length === 0 && (
            <div className="text-center py-16 bg-white rounded-xl border border-slate-100">
              <FileText className="w-12 h-12 text-slate-300 mx-auto mb-4" />
              <p className="text-slate-500">No cases reported yet. Be the first to report!</p>
            </div>
          )}
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-6">
                Why ConsumerShield?
              </h2>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
                    <Shield className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900 mb-1">Trusted Platform</h3>
                    <p className="text-slate-600">Built with security-first principles to protect your data and privacy at every step.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-emerald-100 flex items-center justify-center">
                    <CheckCircle className="w-5 h-5 text-emerald-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900 mb-1">Real-Time Tracking</h3>
                    <p className="text-slate-600">Monitor your case status and see live updates as reports are processed.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-amber-100 flex items-center justify-center">
                    <Users className="w-5 h-5 text-amber-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900 mb-1">Community Powered</h3>
                    <p className="text-slate-600">Join thousands of users helping each other stay safe from fraud.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Team working together"
                className="w-full h-auto"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-blue-900/30 to-transparent" />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 lg:py-24 bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.3) 1px, transparent 0)',
            backgroundSize: '40px 40px'
          }} />
        </div>

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
            Ready to Report a Scam?
          </h2>
          <p className="text-lg sm:text-xl text-slate-300 mb-8">
            Your report can help protect others. Take action today and join our community in the fight against fraud.
          </p>
          <button
            onClick={() => setShowForm(true)}
            className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold rounded-lg bg-white text-blue-900 hover:bg-blue-50 transition-all duration-300 shadow-xl hover:-translate-y-1"
          >
            Register Your Case
            <FileText className="w-5 h-5 ml-2" />
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <Shield className="w-8 h-8 text-blue-500" />
              <span className="text-lg font-bold text-white">
                Consumer<span className="text-blue-500">Shield</span>
              </span>
            </div>
            <p className="text-sm">
              2025 ConsumerShield. All rights reserved. Fighting fraud together.
            </p>
          </div>
        </div>
      </footer>

      {/* Report Form Modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
          <div className="relative bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto animate-scale-in">
            <button
              onClick={() => setShowForm(false)}
              className="absolute top-4 right-4 p-2 rounded-lg hover:bg-slate-100 text-slate-400 hover:text-slate-600"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="p-6 border-b border-slate-100">
              <h2 className="text-2xl font-bold text-slate-900">Report a Scam</h2>
              <p className="text-slate-600 mt-1">Provide details about the incident you encountered.</p>
            </div>

            {formSuccess ? (
              <div className="p-12 text-center">
                <div className="w-20 h-20 rounded-full bg-emerald-100 flex items-center justify-center mx-auto mb-6 animate-scale-in">
                  <CheckCircle className="w-10 h-10 text-emerald-600" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-2">Report Submitted Successfully!</h3>
                <p className="text-slate-600 mb-6">Thank you for helping protect others. Your case is now visible in the live stream.</p>
                <div className="inline-flex flex-col items-center gap-2 px-6 py-4 bg-gradient-to-br from-blue-50 to-slate-50 rounded-xl border border-blue-100 mb-4">
                  <span className="text-xs text-slate-500 uppercase tracking-wide">Your Case Number</span>
                  <span className="font-mono text-2xl font-bold text-blue-600">{submittedCaseNumber}</span>
                </div>
                <p className="text-sm text-slate-500">Save this number to track your case status.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="p-6 space-y-6">
                {formError && (
                  <div className="p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3">
                    <AlertTriangle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-red-800">{formError}</p>
                    </div>
                  </div>
                )}
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Scam Category *
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {displayCategories.map((cat) => {
                      const IconComponent = iconMap[cat.icon] || AlertTriangle;
                      return (
                        <button
                          key={cat.id}
                          type="button"
                          onClick={() => setSelectedCategory(cat.id)}
                          className={`p-3 rounded-lg border-2 text-left transition-all ${
                            selectedCategory === cat.id
                              ? 'border-blue-500 bg-blue-50'
                              : 'border-slate-200 hover:border-slate-300'
                          }`}
                        >
                          <IconComponent className={`w-5 h-5 mb-1 text-${cat.color}-600`} />
                          <div className="text-xs font-medium text-slate-700">{cat.name}</div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Brief Title *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    placeholder="e.g., Romance scam on dating app"
                    className="input-field"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Description *
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="Please describe what happened in detail..."
                    className="input-field"
                  />
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Your Email
                    </label>
                    <input
                      type="email"
                      value={formData.contact_email}
                      onChange={(e) => setFormData({ ...formData, contact_email: e.target.value })}
                      placeholder="your@email.com"
                      className="input-field"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Financial Loss (USD)
                    </label>
                    <input
                      type="number"
                      min="0"
                      step="0.01"
                      value={formData.financial_loss}
                      onChange={(e) => setFormData({ ...formData, financial_loss: e.target.value })}
                      placeholder="0.00"
                      className="input-field"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Location
                    </label>
                    <input
                      type="text"
                      value={formData.location}
                      onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                      placeholder="City, Country"
                      className="input-field"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Related Website (if any)
                    </label>
                    <input
                      type="url"
                      value={formData.website_url}
                      onChange={(e) => setFormData({ ...formData, website_url: e.target.value })}
                      placeholder="https://..."
                      className="input-field"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Scammer Details
                  </label>
                  <textarea
                    rows={2}
                    value={formData.scammer_details}
                    onChange={(e) => setFormData({ ...formData, scammer_details: e.target.value })}
                    placeholder="Any information about the scammer (name, contact, etc.)"
                    className="input-field"
                  />
                </div>

                <div className="pt-4 flex gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setShowForm(false);
                      setFormError(null);
                    }}
                    className="flex-1 btn-secondary"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={formLoading}
                    className="flex-1 btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {formLoading ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Submitting...
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4 mr-2" />
                        Submit Report
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

// Mock data for display when Supabase is not configured
const mockCategories: ScamCategory[] = [
  { id: '1', name: 'Romance Scam', slug: 'romance-scam', description: 'Fraudulent romantic relationships for financial gain', icon: 'heart', color: 'rose', sort_order: 1 },
  { id: '2', name: 'Rental Scam', slug: 'rental-scam', description: 'Fake property listings to steal deposits or personal info', icon: 'home', color: 'amber', sort_order: 2 },
  { id: '3', name: 'Tech Support Scam', slug: 'tech-support-scam', description: 'Fake technical support to gain access or money', icon: 'monitor', color: 'blue', sort_order: 3 },
  { id: '4', name: 'Employment Scam', slug: 'employment-scam', description: 'Fake job offers to steal money or personal data', icon: 'briefcase', color: 'emerald', sort_order: 4 },
  { id: '5', name: 'Phishing', slug: 'phishing', description: 'Fraudulent attempts to obtain sensitive information', icon: 'mail', color: 'red', sort_order: 5 },
  { id: '6', name: 'Crypto Scam', slug: 'crypto-scam', description: 'Fraudulent cryptocurrency investment schemes', icon: 'bitcoin', color: 'orange', sort_order: 6 },
  { id: '7', name: 'Investment Scam', slug: 'investment-scam', description: 'Fake investment opportunities with promised returns', icon: 'trending-up', color: 'purple', sort_order: 7 },
  { id: '8', name: 'Lottery Scam', slug: 'lottery-scam', description: 'False claims of lottery wins requiring fees', icon: 'gift', color: 'pink', sort_order: 8 },
  { id: '9', name: 'Identity Theft', slug: 'identity-theft', description: 'Unauthorized use of personal information', icon: 'user-x', color: 'slate', sort_order: 9 },
  { id: '10', name: 'Online Shopping Scam', slug: 'online-shopping-scam', description: 'Fake online stores or products', icon: 'shopping-cart', color: 'cyan', sort_order: 10 },
];

const mockReports: ScamReport[] = [
  { id: '1', category_id: '1', title: 'Fake dating profile asked for money transfer', description: 'Met someone on a dating app who claimed to be working overseas. After weeks of chatting, they asked for money to help with a travel emergency.', contact_email: 'user@example.com', scammer_details: 'Username: sweet_trust2024', financial_loss: 2500, currency: 'USD', status: 'investigating', case_number: 'CS-20250630-A1B2C3', reported_date: '2025-06-30', location: 'New York, USA', created_at: '2025-06-30T10:00:00Z' },
  { id: '2', category_id: '5', title: 'Suspicious email claiming to be from my bank', description: 'Received an email that looked like it was from my bank, asking me to verify my account by clicking a link. The URL was slightly different from the real bank website.', contact_email: 'victim@example.com', scammer_details: 'Email from support@bankofamerica-secure.com', financial_loss: 0, currency: 'USD', status: 'pending', case_number: 'CS-20250630-D4E5F6', reported_date: '2025-06-30', location: 'Los Angeles, USA', created_at: '2025-06-30T09:30:00Z' },
  { id: '3', category_id: '6', title: 'Cryptocurrency investment platform disappeared', description: 'Invested in what appeared to be a legitimate crypto trading platform. After making a deposit, the website went offline and support stopped responding.', contact_email: 'investor@example.com', scammer_details: 'Website: cryptotrade-x.io', financial_loss: 15000, currency: 'USD', status: 'resolved', case_number: 'CS-20250629-G7H8I9', reported_date: '2025-06-29', location: 'London, UK', created_at: '2025-06-29T15:00:00Z' },
  { id: '4', category_id: '3', title: 'Fake Microsoft support call', description: 'Received a call from someone claiming to be from Microsoft, saying my computer had a virus. They wanted remote access to fix it.', contact_email: 'senior@example.com', scammer_details: 'Phone: +1-800-XXX-XXXX, Indian accent', financial_loss: 0, currency: 'USD', status: 'pending', case_number: 'CS-20250629-J1K2L3', reported_date: '2025-06-29', location: 'Chicago, USA', created_at: '2025-06-29T11:00:00Z' },
  { id: '5', category_id: '2', title: 'Apartment rental that didn\'t exist', description: 'Found a great apartment listing at a suspiciously low price. Was asked to wire a deposit to "secure" the place before viewing it.', contact_email: 'renter@example.com', scammer_details: 'Landlord name: James Smith, used WhatsApp only', financial_loss: 1200, currency: 'USD', status: 'investigating', case_number: 'CS-20250628-M4N5O6', reported_date: '2025-06-28', location: 'Austin, USA', created_at: '2025-06-28T14:00:00Z' },
];

export default App;
