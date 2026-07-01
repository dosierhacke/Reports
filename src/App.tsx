import { useState, useEffect, useCallback } from 'react';
import { createClient } from '@supabase/supabase-js';
import {
  Shield,
  AlertTriangle,
  ChevronRight,
  Clock,
  CheckCircle,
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
  User,
  Mail,
} from 'lucide-react';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

const supabase = supabaseUrl && supabaseAnonKey
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

interface ScamReport {
  id: number;
  'Full Name': string;
  'Email & Tel.': string;
  'Estimated loss (USD)': string;
  'Describe what happened': string;
  'Location': string;
  'Created at': string;
}

const stats = [
  { icon: Users, value: '50K+', label: 'Cases Reported' },
  { icon: CheckCircle, value: '$2.3M', label: 'Losses Prevented' },
  { icon: Award, value: '98%', label: 'Satisfaction Rate' },
  { icon: Clock, value: '24/7', label: 'Support Available' },
];

const scamTypes = [
  { name: 'Romance Scam', icon: 'heart', color: 'rose' },
  { name: 'Phishing', icon: 'mail', color: 'red' },
  { name: 'Investment Scam', icon: 'trending-up', color: 'purple' },
  { name: 'Tech Support', icon: 'monitor', color: 'blue' },
  { name: 'Online Shopping', icon: 'shopping-cart', color: 'cyan' },
  { name: 'Crypto Scam', icon: 'bitcoin', color: 'orange' },
  { name: 'Employment', icon: 'briefcase', color: 'emerald' },
  { name: 'Identity Theft', icon: 'user-x', color: 'slate' },
  { name: 'Lottery Scam', icon: 'gift', color: 'pink' },
  { name: 'Rental Scam', icon: 'home', color: 'amber' },
];

function App() {
  const [reports, setReports] = useState<ScamReport[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [formLoading, setFormLoading] = useState(false);
  const [formSuccess, setFormSuccess] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [submittedCaseId, setSubmittedCaseId] = useState('');
  const [liveIndicator, setLiveIndicator] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    emailTel: '',
    estimatedLoss: '',
    description: '',
    location: '',
  });

  const fetchReports = useCallback(async () => {
    if (!supabase) return;
    const { data } = await supabase
      .from('reports')
      .select('*')
      .order('Created at', { ascending: false })
      .limit(20);
    if (data) setReports(data as ScamReport[]);
  }, []);

  useEffect(() => {
    if (supabase) {
      fetchReports();

      const channel = supabase
        .channel('reports_changes')
        .on(
          'postgres_changes',
          { event: 'INSERT', schema: 'public', table: 'reports' },
          (payload) => {
            const newReport = payload.new as ScamReport;
            setReports((prev) => {
              if (prev.some(r => r.id === newReport.id)) return prev;
              return [newReport, ...prev].slice(0, 20);
            });
            setLiveIndicator(true);
            setTimeout(() => setLiveIndicator(false), 2000);
          }
        )
        .subscribe();

      return () => {
        supabase.removeChannel(channel);
      };
    }
  }, [fetchReports]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (!supabase) {
      setFormError('Database connection not available. Please try again later.');
      return;
    }

    if (!formData.fullName.trim() || !formData.description.trim()) {
      setFormError('Please fill in your name and describe what happened.');
      return;
    }

    setFormLoading(true);
    try {
      const { data, error } = await supabase
        .from('reports')
        .insert({
          'Full Name': formData.fullName,
          'Email & Tel.': formData.emailTel,
          'Estimated loss (USD)': formData.estimatedLoss,
          'Describe what happened': formData.description,
          'Location': formData.location,
        })
        .select()
        .maybeSingle();

      if (error) {
        console.error('Supabase insert error:', error);
        setFormError('Failed to submit report. Please try again.');
        return;
      }

      if (data) {
        setReports((prev) => {
          if (prev.some(r => r.id === data.id)) return prev;
          return [data as ScamReport, ...prev].slice(0, 20);
        });
        setLiveIndicator(true);
        setTimeout(() => setLiveIndicator(false), 2000);

        setSubmittedCaseId(String(data.id));
        setFormSuccess(true);
        setFormData({
          fullName: '',
          emailTel: '',
          estimatedLoss: '',
          description: '',
          location: '',
        });
        setTimeout(() => {
          setShowForm(false);
          setFormSuccess(false);
          setSubmittedCaseId('');
        }, 4000);
      }
    } catch (err) {
      console.error('Submit error:', err);
      setFormError('An unexpected error occurred. Please try again.');
    } finally {
      setFormLoading(false);
    }
  };

  const formatDate = (dateStr: string) => {
    if (!dateStr) return 'N/A';
    return new Date(dateStr).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const formatLoss = (lossStr: string) => {
    if (!lossStr) return null;
    const loss = parseFloat(String(lossStr).replace(/[^0-9.]/g, ''));
    if (isNaN(loss) || loss === 0) return null;
    return `$${loss.toLocaleString()}`;
  };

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

            <div className="hidden md:flex items-center gap-8">
              <a href="#types" className="text-slate-600 hover:text-blue-600 transition-colors font-medium">
                Scam Types
              </a>
              <a href="#live-cases" className="text-slate-600 hover:text-blue-600 transition-colors font-medium">
                Live Cases
              </a>
              <a href="#about" className="text-slate-600 hover:text-blue-600 transition-colors font-medium">
                About
              </a>
              <button onClick={() => setShowForm(true)} className="btn-primary">
                Report a Scam
                <AlertTriangle className="w-4 h-4 ml-2" />
              </button>
            </div>

            <button
              className="md:hidden p-2 rounded-lg hover:bg-slate-100"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-slate-100 py-4 px-4 space-y-3">
            <a href="#types" className="block py-2 px-4 rounded-lg hover:bg-slate-50 text-slate-700 font-medium" onClick={() => setMobileMenuOpen(false)}>
              Scam Types
            </a>
            <a href="#live-cases" className="block py-2 px-4 rounded-lg hover:bg-slate-50 text-slate-700 font-medium" onClick={() => setMobileMenuOpen(false)}>
              Live Cases
            </a>
            <a href="#about" className="block py-2 px-4 rounded-lg hover:bg-slate-50 text-slate-700 font-medium" onClick={() => setMobileMenuOpen(false)}>
              About
            </a>
            <button onClick={() => { setShowForm(true); setMobileMenuOpen(false); }} className="btn-primary w-full">
              Report a Scam
            </button>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative pt-24 pb-16 lg:pt-32 lg:pb-24 overflow-hidden">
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
              <button onClick={() => setShowForm(true)} className="btn-primary text-lg px-8 py-4">
                Report a Scam Now
                <ChevronRight className="w-5 h-5 ml-2" />
              </button>
              <a href="#live-cases" className="btn-secondary bg-white/10 border-white/30 text-white hover:bg-white/20 hover:border-white/40">
                View Live Cases
                <ExternalLink className="w-4 h-4 ml-2" />
              </a>
            </div>
          </div>

          <div className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-6 animate-slide-up stagger-3">
            {stats.map((stat, index) => (
              <div key={index} className="relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6 text-center hover:bg-white/10 transition-all duration-300">
                <stat.icon className="w-8 h-8 text-blue-400 mx-auto mb-3" />
                <div className="text-2xl sm:text-3xl font-bold text-white mb-1">{stat.value}</div>
                <div className="text-sm text-slate-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Scam Types Section */}
      <section id="types" className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">Common Scam Categories</h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Learn to recognize different types of scams and protect yourself from fraud.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {scamTypes.map((type, index) => (
              <button
                key={index}
                onClick={() => setShowForm(true)}
                className="card p-6 text-left group hover:border-blue-200 hover:shadow-blue-100/50 cursor-pointer transition-all duration-300"
              >
                <div className={`w-12 h-12 rounded-lg flex items-center justify-center mb-4 transition-transform group-hover:scale-110 bg-${type.color}-100`}>
                  <AlertTriangle className={`w-6 h-6 text-${type.color}-600`} />
                </div>
                <h3 className="font-semibold text-slate-900 mb-1 group-hover:text-blue-600 transition-colors">{type.name}</h3>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Live Cases Dashboard */}
      <section id="live-cases" className="py-16 lg:py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-2">Live Case Stream</h2>
              <p className="text-lg text-slate-600">Real-time updates of reported scams in our system</p>
            </div>
            <div className="flex items-center gap-3">
              <button onClick={fetchReports} className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-slate-600 hover:text-blue-600 hover:bg-white rounded-lg transition-colors">
                <RefreshCw className="w-4 h-4" />
                Refresh
              </button>
              <div className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all duration-500 ${liveIndicator ? 'bg-blue-100 ring-2 ring-blue-300 scale-105' : 'bg-emerald-100'}`}>
                <div className={`w-2 h-2 rounded-full transition-all duration-300 ${liveIndicator ? 'bg-blue-500 scale-125' : 'bg-emerald-500 animate-pulse'}`} />
                <span className={`text-sm font-medium transition-colors ${liveIndicator ? 'text-blue-700' : 'text-emerald-700'}`}>
                  {liveIndicator ? 'New Report!' : 'Live Updates'}
                </span>
              </div>
            </div>
          </div>

          <div className="grid gap-4">
            {reports.map((report) => (
              <div key={report.id} className="card p-6 hover:border-blue-100 cursor-pointer group transition-all duration-300">
                <div className="flex flex-col sm:flex-row gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-14 h-14 rounded-xl flex items-center justify-center bg-blue-100">
                      <AlertTriangle className="w-7 h-7 text-blue-600" />
                    </div>
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <span className="text-xs font-mono text-slate-400">Case #{report.id}</span>
                      <span className="text-xs px-2 py-0.5 rounded-full border font-medium bg-amber-100 text-amber-700 border-amber-200">Pending</span>
                    </div>

                    <h3 className="font-semibold text-slate-900 mb-1 group-hover:text-blue-600 transition-colors">
                      {report['Full Name'] || 'Anonymous'}
                    </h3>

                    <p className="text-sm text-slate-600 line-clamp-2 mb-3">
                      {report['Describe what happened'] || 'No description provided'}
                    </p>

                    <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500">
                      {report['Location'] && (
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3 h-3" />
                          {report['Location']}
                        </span>
                      )}
                      {formatLoss(report['Estimated loss (USD)']) && (
                        <span className="flex items-center gap-1 text-rose-600 font-medium">
                          <DollarSign className="w-3 h-3" />
                          {formatLoss(report['Estimated loss (USD)'])} lost
                        </span>
                      )}
                      {report['Email & Tel.'] && (
                        <span className="flex items-center gap-1">
                          <Mail className="w-3 h-3" />
                          Contact on file
                        </span>
                      )}
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {formatDate(report['Created at'])}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {reports.length === 0 && (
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
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-6">Why ConsumerShield?</h2>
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
              <img src="https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=800" alt="Team working together" className="w-full h-auto" />
              <div className="absolute inset-0 bg-gradient-to-tr from-blue-900/30 to-transparent" />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 lg:py-24 bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.3) 1px, transparent 0)', backgroundSize: '40px 40px' }} />
        </div>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">Ready to Report a Scam?</h2>
          <p className="text-lg sm:text-xl text-slate-300 mb-8">Your report can help protect others. Take action today and join our community in the fight against fraud.</p>
          <button onClick={() => setShowForm(true)} className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold rounded-lg bg-white text-blue-900 hover:bg-blue-50 transition-all duration-300 shadow-xl hover:-translate-y-1">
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
              <span className="text-lg font-bold text-white">Consumer<span className="text-blue-500">Shield</span></span>
            </div>
            <p className="text-sm">2025 ConsumerShield. All rights reserved. Fighting fraud together.</p>
          </div>
        </div>
      </footer>

      {/* Report Form Modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
          <div className="relative bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto animate-scale-in">
            <button onClick={() => { setShowForm(false); setFormError(null); }} className="absolute top-4 right-4 p-2 rounded-lg hover:bg-slate-100 text-slate-400 hover:text-slate-600">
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
                  <span className="text-xs text-slate-500 uppercase tracking-wide">Your Case ID</span>
                  <span className="font-mono text-2xl font-bold text-blue-600">#{submittedCaseId}</span>
                </div>
                <p className="text-sm text-slate-500">Save this ID to track your case status.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="p-6 space-y-6">
                {formError && (
                  <div className="p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3">
                    <AlertTriangle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                    <p className="text-sm font-medium text-red-800">{formError}</p>
                  </div>
                )}

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Your Full Name *</label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                    <input
                      type="text"
                      required
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      placeholder="Enter your full name"
                      className="input-field pl-10"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Email & Telephone</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                    <input
                      type="text"
                      value={formData.emailTel}
                      onChange={(e) => setFormData({ ...formData, emailTel: e.target.value })}
                      placeholder="your@email.com or phone number"
                      className="input-field pl-10"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Describe What Happened *</label>
                  <textarea
                    required
                    rows={4}
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="Please describe the scam incident in detail..."
                    className="input-field"
                  />
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Estimated Loss (USD)</label>
                    <div className="relative">
                      <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                      <input
                        type="text"
                        value={formData.estimatedLoss}
                        onChange={(e) => setFormData({ ...formData, estimatedLoss: e.target.value })}
                        placeholder="0.00"
                        className="input-field pl-10"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Location</label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                      <input
                        type="text"
                        value={formData.location}
                        onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                        placeholder="City, Country"
                        className="input-field pl-10"
                      />
                    </div>
                  </div>
                </div>

                <div className="pt-4 flex gap-3">
                  <button type="button" onClick={() => { setShowForm(false); setFormError(null); }} className="flex-1 btn-secondary">Cancel</button>
                  <button type="submit" disabled={formLoading} className="flex-1 btn-primary disabled:opacity-50 disabled:cursor-not-allowed">
                    {formLoading ? (
                      <><Loader2 className="w-4 h-4 mr-2 animate-spin" />Submitting...</>
                    ) : (
                      <><Send className="w-4 h-4 mr-2" />Submit Report</>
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

export default App;
