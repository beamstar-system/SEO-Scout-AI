import React, { useState } from 'react';
import { SearchForm } from './components/SearchForm';
import { LeadCard } from './components/LeadCard';
import { OutreachModal } from './components/OutreachModal';
import { Lead, SearchParams } from './types';
import { findLeads } from './services/geminiService';

const App: React.FC = () => {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async (params: SearchParams) => {
    setIsLoading(true);
    setError(null);
    setHasSearched(true);
    setLeads([]);
    
    try {
      const results = await findLeads(params.niche, params.location);
      setLeads(results);
    } catch (err: any) {
      setError(err.message || "Something went wrong.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 pb-20">
      {/* Navbar */}
      <nav className="bg-white border-b border-slate-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center gap-2">
              <div className="bg-indigo-600 p-2 rounded-lg">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <span className="font-bold text-xl tracking-tight text-slate-800">SEO Scout AI</span>
            </div>
            <div className="text-sm text-slate-500">
              Powered by <span className="font-semibold text-indigo-600">Gemini 2.5</span>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        
        {/* Search Section */}
        <div className="mb-12">
          <SearchForm onSearch={handleSearch} isLoading={isLoading} />
        </div>

        {/* Results Section */}
        {error && (
           <div className="max-w-2xl mx-auto bg-red-50 border border-red-200 rounded-lg p-4 text-center text-red-600 mb-8 animate-in fade-in slide-in-from-top-2">
             {error}
           </div>
        )}

        {!isLoading && hasSearched && leads.length === 0 && !error && (
          <div className="text-center py-12 text-slate-500">
            <p className="text-lg">No leads found. Try a broader niche or different location.</p>
          </div>
        )}

        {leads.length > 0 && (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-slate-800">Identified Opportunities</h2>
              <span className="bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full text-sm font-medium">
                {leads.length} Leads Found
              </span>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {leads.map((lead) => (
                <div key={lead.id} className="h-full">
                  <LeadCard 
                    lead={lead} 
                    onGenerateOutreach={setSelectedLead} 
                  />
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      {/* Detail/Action Modal */}
      {selectedLead && (
        <OutreachModal 
          lead={selectedLead} 
          onClose={() => setSelectedLead(null)} 
        />
      )}
    </div>
  );
};

export default App;