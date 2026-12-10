import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { COUNTRIES_DATA, BUSINESS_CATEGORIES } from '../../utils/countriesData';
import { useLeadStore } from '../../store/leadStore';
import { useUIStore } from '../../store/uiStore';
import { leadService } from '../../services/leadService';
import { 
  Search, 
  MapPin, 
  Globe, 
  SlidersHorizontal, 
  Sparkles, 
  ChevronDown, 
  ChevronUp,
  Loader2,
  CheckCircle2,
  AlertTriangle
} from 'lucide-react';

export const LeadSearchForm = ({ onSearchComplete }) => {
  const { register, handleSubmit, watch, setValue, formState: { errors } } = useForm({
    defaultValues: {
      keyword: 'Restaurants',
      country: 'Pakistan',
      city: 'Lahore',
      min_rating: 0.0,
      max_results: 20,
      website_status: 'all',
      email_availability: 'all',
      phone_availability: 'all',
      category: ''
    }
  });

  const selectedCountry = watch('country');
  const [availableCities, setAvailableCities] = useState([]);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [progressStep, setProgressStep] = useState(0);

  const { isSearching, setIsSearching, setSearchResults } = useLeadStore();
  const { addToast } = useUIStore();

  const progressSteps = [
    "Searching Google Places...",
    "Discovering Businesses...",
    "Checking Website Availability...",
    "Processing Business Information...",
    "Preparing Your Leads..."
  ];

  // Dynamically update cities whenever selected country changes
  useEffect(() => {
    const matched = COUNTRIES_DATA.find((c) => c.country.toLowerCase() === (selectedCountry || '').toLowerCase());
    if (matched && matched.cities.length > 0) {
      setAvailableCities(matched.cities);
      setValue('city', matched.cities[0]);
    } else {
      setAvailableCities([]);
    }
  }, [selectedCountry, setValue]);

  const onSubmit = async (data) => {
    setIsSearching(true, 'Querying Google Places Platform...');

    try {
      const response = await leadService.searchLeads({
        keyword: data.keyword,
        country: data.country,
        city: data.city,
        min_rating: parseFloat(data.min_rating) || 0,
        max_results: parseInt(data.max_results) || 20,
        website_status: data.website_status,
        email_availability: data.email_availability,
        phone_availability: data.phone_availability,
        category: data.category || undefined
      });

      setIsSearching(false, '');
      setSearchResults(response);

      if (response.leads && response.leads.length > 0) {
        addToast(`Found ${response.leads.length} businesses matching "${data.keyword}" in ${data.city}!`, 'success');
      } else {
        addToast(`No businesses matched the selected filters. Try broadening your criteria.`, 'info');
      }

      if (onSearchComplete) {
        onSearchComplete(response);
      }
    } catch (err) {
      setIsSearching(false, '');
      const errMsg = err.response?.data?.detail || 'Failed to search leads. Ensure backend is running.';
      addToast(errMsg, 'error');
    }
  };

  const quickCategories = [
    "Restaurants",
    "Dental Clinics",
    "Real Estate",
    "Gyms",
    "Beauty Salons",
    "Hotels",
    "Construction",
    "Car Dealers",
    "Law Firms"
  ];

  return (
    <div className="rounded-2xl border border-border bg-white p-5 md:p-6 shadow-card mb-8">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-lg font-bold text-text-primary flex items-center gap-2">
            <Search className="w-5 h-5 text-primary" />
            Lead Discovery Search Engine
          </h2>
          <p className="text-xs text-text-secondary mt-0.5">
            Identify businesses with No Listed Website to target for web development services.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowAdvanced(!showAdvanced)}
          className="flex items-center gap-1.5 text-xs font-semibold text-primary hover:text-primary-dark transition-colors bg-primary-pale px-3 py-1.5 rounded-lg border border-blue-100"
        >
          <SlidersHorizontal className="w-3.5 h-3.5" />
          <span>{showAdvanced ? 'Hide Filters' : 'More Filters'}</span>
          {showAdvanced ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
        </button>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {/* Core 3-Field Search Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* FIELD 1: Business Keyword */}
          <div>
            <label className="block text-xs font-semibold text-text-primary mb-1.5">
              FIELD 1: Business Keyword <span className="text-primary">*</span>
            </label>
            <div className="relative">
              <input
                type="text"
                {...register('keyword', { required: 'Keyword is required' })}
                placeholder="e.g. Restaurants, Dental Clinics, Gyms"
                className="w-full rounded-xl border border-border bg-[#F8FAFC] py-2.5 px-3.5 text-sm text-text-primary placeholder:text-text-muted focus:border-primary focus:bg-white focus:outline-none focus:ring-1 focus:ring-primary transition-all font-medium"
              />
            </div>
            {errors.keyword && (
              <span className="text-[11px] text-[#DC2626] font-medium mt-1 block">
                {errors.keyword.message}
              </span>
            )}
          </div>

          {/* FIELD 2: Select Country */}
          <div>
            <label className="block text-xs font-semibold text-text-primary mb-1.5">
              FIELD 2: Select Country <span className="text-primary">*</span>
            </label>
            <div className="relative">
              <select
                {...register('country', { required: 'Country is required' })}
                className="w-full appearance-none rounded-xl border border-border bg-[#F8FAFC] py-2.5 pl-3.5 pr-9 text-sm text-text-primary focus:border-primary focus:bg-white focus:outline-none focus:ring-1 focus:ring-primary transition-all font-medium"
              >
                {COUNTRIES_DATA.map((c) => (
                  <option key={c.code} value={c.country}>
                    {c.country}
                  </option>
                ))}
              </select>
              <Globe className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-text-muted" />
            </div>
          </div>

          {/* FIELD 3: Select City (Dynamically Dependent on Country) */}
          <div>
            <label className="block text-xs font-semibold text-text-primary mb-1.5">
              FIELD 3: Select City <span className="text-primary">*</span>
            </label>
            <div className="relative">
              <select
                {...register('city', { required: 'City is required' })}
                className="w-full appearance-none rounded-xl border border-border bg-[#F8FAFC] py-2.5 pl-3.5 pr-9 text-sm text-text-primary focus:border-primary focus:bg-white focus:outline-none focus:ring-1 focus:ring-primary transition-all font-medium"
              >
                {availableCities.map((cityName) => (
                  <option key={cityName} value={cityName}>
                    {cityName}
                  </option>
                ))}
              </select>
              <MapPin className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-text-muted" />
            </div>
          </div>
        </div>

        {/* Quick Keyword Pills */}
        <div className="flex flex-wrap items-center gap-1.5 pt-1">
          <span className="text-[11px] font-semibold text-text-secondary mr-1">Popular:</span>
          {quickCategories.map((item) => (
            <button
              type="button"
              key={item}
              onClick={() => setValue('keyword', item)}
              className="text-xs font-medium px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 hover:bg-primary-pale hover:text-primary transition-colors border border-slate-200"
            >
              {item}
            </button>
          ))}
        </div>

        {/* FIELD 4: Additional Filters */}
        {showAdvanced && (
          <div className="pt-4 border-t border-border grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 bg-[#F8FAFC] p-4 rounded-xl">
            {/* Website Status */}
            <div>
              <label className="block text-xs font-semibold text-text-primary mb-1">
                Website Status
              </label>
              <select
                {...register('website_status')}
                className="w-full rounded-lg border border-border bg-white py-2 px-3 text-xs text-text-primary focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              >
                <option value="all">All Businesses</option>
                <option value="no_website">No Website Listed (Primary Target)</option>
                <option value="has_website">Has Website Available</option>
              </select>
            </div>

            {/* Minimum Rating */}
            <div>
              <label className="block text-xs font-semibold text-text-primary mb-1">
                Minimum Rating
              </label>
              <select
                {...register('min_rating')}
                className="w-full rounded-lg border border-border bg-white py-2 px-3 text-xs text-text-primary focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              >
                <option value="0">Any Rating</option>
                <option value="3.5">3.5+ Stars</option>
                <option value="4.0">4.0+ Stars (High Quality)</option>
                <option value="4.5">4.5+ Stars (Top Rated)</option>
              </select>
            </div>

            {/* Phone Availability */}
            <div>
              <label className="block text-xs font-semibold text-text-primary mb-1">
                Phone Number
              </label>
              <select
                {...register('phone_availability')}
                className="w-full rounded-lg border border-border bg-white py-2 px-3 text-xs text-text-primary focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              >
                <option value="all">Any Status</option>
                <option value="available">Phone Available</option>
                <option value="not_found">Phone Not Found</option>
              </select>
            </div>

            {/* Max Results */}
            <div>
              <label className="block text-xs font-semibold text-text-primary mb-1">
                Max Results
              </label>
              <select
                {...register('max_results')}
                className="w-full rounded-lg border border-border bg-white py-2 px-3 text-xs text-text-primary focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              >
                <option value="10">10 Leads</option>
                <option value="20">20 Leads</option>
                <option value="30">30 Leads</option>
                <option value="50">50 Leads</option>
              </select>
            </div>
          </div>
        )}

        {/* Action Button & Search Progress Bar */}
        <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex-1 w-full">
            {isSearching ? (
              <div className="space-y-1.5 w-full">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-primary flex items-center gap-1.5">
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    {progressSteps[progressStep]}
                  </span>
                  <span className="text-text-secondary text-[11px]">
                    Step {progressStep + 1} of {progressSteps.length}
                  </span>
                </div>
                <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-primary transition-all duration-300 rounded-full"
                    style={{ width: `${((progressStep + 1) / progressSteps.length) * 100}%` }}
                  />
                </div>
              </div>
            ) : (
              <p className="text-xs text-text-secondary">
                Google Places Platform discovery active. Only authorized publicly available business records are returned.
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={isSearching}
            className="w-full sm:w-auto min-w-[160px] inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-primary-dark transition-all disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {isSearching ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Searching...</span>
              </>
            ) : (
              <>
                <Search className="w-4 h-4" />
                <span>Find Leads</span>
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

