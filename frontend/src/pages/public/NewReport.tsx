import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import {
  AlertTriangle,
  MapPin,
  Camera,
  Calendar,
  CheckCircle2,
  AlertCircle,
  Loader2,
  ArrowRight,
  ShieldCheck,
  X
} from 'lucide-react';
import { api } from '../../api/client';
import { useAuth } from '../../context/AuthContext';

export const NewReport: React.FC = () => {
  const { user } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const queryParams = new URLSearchParams(location.search);
  const initialCategory = queryParams.get('category') || 'Pothole or Damaged Road';

  const [category, setCategory] = useState(initialCategory);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [area, setArea] = useState('');
  const [cityDistrict, setCityDistrict] = useState('');
  const [dateObserved, setDateObserved] = useState(new Date().toISOString().split('T')[0]);
  const [contactPhone, setContactPhone] = useState(user?.phone || '');
  const [contactEmail, setContactEmail] = useState(user?.email || '');
  const [consentGiven, setConsentGiven] = useState(false);

  // Coordinates
  const [coordinates, setCoordinates] = useState<{ lat: number; lng: number } | null>(null);
  const [geoLoading, setGeoLoading] = useState(false);
  const [geoError, setGeoError] = useState<string | null>(null);

  // Image Upload / Preview
  const [imageBase64, setImageBase64] = useState<string | null>(null);
  const [imageError, setImageError] = useState<string | null>(null);

  // Submission state
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submittedReport, setSubmittedReport] = useState<any>(null);

  const categories = [
    'Pothole or Damaged Road',
    'Broken Streetlight',
    'Garbage Accumulation',
    'Drainage or Sewage Problem',
    'Water Leakage',
    'Damaged Footpath',
    'Other Public Problem'
  ];

  const handleGetLocation = () => {
    if (!navigator.geolocation) {
      setGeoError('Geolocation is not supported by your current browser.');
      return;
    }

    setGeoLoading(true);
    setGeoError(null);

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setCoordinates({
          lat: parseFloat(pos.coords.latitude.toFixed(6)),
          lng: parseFloat(pos.coords.longitude.toFixed(6))
        });
        setGeoLoading(false);
      },
      (err) => {
        setGeoLoading(false);
        if (err.code === err.PERMISSION_DENIED) {
          setGeoError('Location permission was denied. You may still specify the location manually.');
        } else {
          setGeoError('Unable to retrieve location. Please type the area address.');
        }
      },
      { timeout: 10000, enableHighAccuracy: true }
    );
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setImageError(null);
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setImageError('Please select a valid image file (PNG, JPG, WEBP).');
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setImageError('Image file size must be less than 5MB.');
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      setImageBase64(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!consentGiven) {
      setError('Please acknowledge the consent checkbox to record your report.');
      return;
    }

    setLoading(true);
    try {
      const res = await api.post('/reports', {
        category,
        title,
        description,
        area,
        cityDistrict,
        dateObserved,
        coordinates: coordinates || undefined,
        imageUrl: imageBase64 || undefined,
        contactPhone: contactPhone || undefined,
        contactEmail: contactEmail || undefined,
        visibilitySetting: 'public'
      });

      if (res.data?.success) {
        setSubmittedReport(res.data.report);
      }
    } catch (err: any) {
      setError(err.message || 'Failed to submit report.');
    } finally {
      setLoading(false);
    }
  };

  if (submittedReport) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16">
        <div className="bg-white rounded-3xl p-8 sm:p-12 shadow-xl border border-slate-200 text-center space-y-6 animate-in zoom-in-95 duration-300">
          <div className="w-16 h-16 rounded-3xl bg-teal-50 text-teal-600 flex items-center justify-center mx-auto shadow-sm">
            <CheckCircle2 className="w-10 h-10" />
          </div>

          <div className="space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-teal-700 bg-teal-100/70 px-3 py-1 rounded-full">
              Report Successfully Recorded
            </span>
            <h1 className="text-3xl font-bold text-navy-900 mt-2">Grievance Ticket Generated</h1>
            <p className="text-slate-500 text-sm">
              Your issue has been assigned a unique tracking reference number.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 font-mono text-xl sm:text-2xl font-extrabold text-navy-900 tracking-wider">
            {submittedReport.referenceNumber}
          </div>

          <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 text-xs text-left leading-relaxed">
            <strong>Official Municipal Disclaimer:</strong> Your report has been recorded in the LifeBridge system. This does not mean that it has been submitted to a municipal or government authority.
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-4 border-t border-slate-100">
            <Link
              to={`/public-problems/${submittedReport.referenceNumber}`}
              className="w-full sm:w-auto px-6 py-3 rounded-xl bg-navy-900 text-white font-semibold text-xs hover:bg-navy-800 transition-colors"
            >
              View Report Details
            </Link>
            <Link
              to="/public-problems"
              className="w-full sm:w-auto px-6 py-3 rounded-xl border border-slate-300 text-slate-700 font-semibold text-xs hover:bg-slate-50 transition-colors"
            >
              Return to Public Feed
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <div>
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 text-amber-800 text-xs font-semibold uppercase tracking-wider mb-2">
          <AlertTriangle className="w-4 h-4" />
          Civic Grievance Intake
        </div>
        <h1 className="text-3xl font-extrabold text-navy-900 tracking-tight">Report a Public Problem</h1>
        <p className="text-sm text-slate-500 mt-1">
          Provide accurate details and photos to catalog municipal infrastructure concerns.
        </p>
      </div>

      {error && (
        <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm flex items-start gap-3">
          <AlertCircle className="w-5 h-5 shrink-0 text-red-500 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
              Problem Category *
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white focus:ring-2 focus:ring-teal-500"
            >
              {categories.map((c, i) => (
                <option key={i} value={c}>{c}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
              Report Title *
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Hazardous deep pothole on 80ft Road corner"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-teal-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
              Detailed Description *
            </label>
            <textarea
              rows={4}
              required
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe the severity, traffic obstruction, or public risk observed..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-teal-500"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
                Street / Area Address *
              </label>
              <input
                type="text"
                required
                value={area}
                onChange={(e) => setArea(e.target.value)}
                placeholder="e.g. 100ft Road, near Metro Pillar #42"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-teal-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
                City / Municipal District *
              </label>
              <input
                type="text"
                required
                value={cityDistrict}
                onChange={(e) => setCityDistrict(e.target.value)}
                placeholder="e.g. Bengaluru East"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-teal-500"
              />
            </div>
          </div>

          {/* Location Coordinates with Geolocation button */}
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-semibold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-teal-600" /> GPS Geolocation Coordinates (Optional)
              </label>
              <button
                type="button"
                onClick={handleGetLocation}
                disabled={geoLoading}
                className="px-3 py-1 bg-white border border-slate-300 hover:bg-slate-100 rounded-lg text-xs font-medium text-slate-700 transition-colors flex items-center gap-1"
              >
                {geoLoading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : 'Use Current Device GPS'}
              </button>
            </div>

            {coordinates ? (
              <div className="text-xs text-teal-800 font-mono bg-teal-50 p-2 rounded-lg border border-teal-200">
                Lat: {coordinates.lat}, Lng: {coordinates.lng} (Verified via browser GPS)
              </div>
            ) : (
              <p className="text-xs text-slate-400">
                No coordinates captured yet. Click the button above to request device coordinates.
              </p>
            )}

            {geoError && (
              <div className="text-xs text-amber-700 mt-1">{geoError}</div>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
                Date Observed
              </label>
              <input
                type="date"
                value={dateObserved}
                onChange={(e) => setDateObserved(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white"
              />
            </div>

            {/* Optional Photo Attachment */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
                Incident Photograph (Max 5MB)
              </label>
              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="w-full text-xs text-slate-500 file:mr-3 file:py-2 file:px-3 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-navy-900 file:text-white hover:file:bg-navy-800"
              />
              {imageError && <div className="text-xs text-red-500 mt-1">{imageError}</div>}
            </div>
          </div>

          {imageBase64 && (
            <div className="relative inline-block border rounded-2xl overflow-hidden p-1 bg-slate-100">
              <img src={imageBase64} alt="Incident preview" className="w-32 h-32 object-cover rounded-xl" />
              <button
                type="button"
                onClick={() => setImageBase64(null)}
                className="absolute top-2 right-2 bg-slate-900/80 text-white p-1 rounded-full hover:bg-red-600"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          )}

          {/* Privacy Note & Contact Info */}
          <div className="pt-2 border-t border-slate-100 space-y-3">
            <div className="text-xs text-slate-500">
              <ShieldCheck className="w-4 h-4 text-teal-600 inline mr-1" />
              <strong>Privacy Protection:</strong> Phone numbers and email addresses are stored securely and never published to community incident feeds.
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Contact Phone (Optional)</label>
                <input
                  type="tel"
                  value={contactPhone}
                  onChange={(e) => setContactPhone(e.target.value)}
                  placeholder="+91 98765 43210"
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Contact Email (Optional)</label>
                <input
                  type="email"
                  value={contactEmail}
                  onChange={(e) => setContactEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-xs"
                />
              </div>
            </div>
          </div>

          {/* Consent Checkbox */}
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                required
                checked={consentGiven}
                onChange={(e) => setConsentGiven(e.target.checked)}
                className="mt-1 h-4 w-4 rounded border-slate-300 text-teal-600 focus:ring-teal-500"
              />
              <span className="text-xs text-slate-700 leading-relaxed">
                I certify that the information entered reflects genuine observations. I understand that LifeBridge is a university social-impact tracking portal and does not replace official municipal or police reporting channels.
              </span>
            </label>
          </div>

          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={() => navigate('/public-problems')}
              className="px-5 py-2.5 rounded-xl border border-slate-300 text-slate-700 font-semibold text-xs hover:bg-slate-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={loading}
              className="px-6 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-semibold text-xs shadow-md transition-colors flex items-center gap-1.5"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-white" />
                  Generating Reference...
                </>
              ) : (
                <>
                  Submit Incident Report <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
