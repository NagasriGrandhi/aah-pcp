import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Building2 } from "lucide-react";
import SearchProviders from "@/components/SearchProviders";
import MembersTable from "@/components/MembersTable";
import ReassignmentModal from "@/components/ReassignmentModal";
import { Provider, Member } from "@shared/types";
import { mockProviders, mockMembers } from "@shared/mockData";

export default function Index() {
  const [providers, setProviders] = useState<Provider[]>(mockProviders);
  const [members, setMembers] = useState<Member[]>(mockMembers);
  const [selectedProvider, setSelectedProvider] = useState<Provider | null>(
    mockProviders[0]
  );
  const [selectedMember, setSelectedMember] = useState<Member | null>(null);
  const [targetProvider, setTargetProvider] = useState<Provider | null>(null);
  const [isReassignmentModalOpen, setIsReassignmentModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [searchResults, setSearchResults] = useState<Provider[]>(mockProviders);

  const selectedProviderMembers = members.filter(
    (m) => m.providerId === selectedProvider?.id
  );

  const handleSearch = async (firstName: string, lastName: string, npi: string) => {
    setIsLoading(true);
    try {
      const params = new URLSearchParams();
      if (firstName) params.append("firstName", firstName);
      if (lastName) params.append("lastName", lastName);
      if (npi) params.append("npi", npi);

      const response = await fetch(
        `/api/providers/search?${params.toString()}`
      );
      const data = await response.json();
      setSearchResults(data.results);
      
      if (data.results.length > 0) {
        setSelectedProvider(data.results[0]);
      }
    } catch (error) {
      console.error("Search error:", error);
      setSearchResults(mockProviders);
    } finally {
      setIsLoading(false);
    }
  };

  const handleReassignClick = (member: Member) => {
    setSelectedMember(member);
    setTargetProvider(null);
    setIsReassignmentModalOpen(true);
  };

  const handleReassignConfirm = async (reason: string) => {
    if (!selectedMember || !targetProvider || !selectedProvider) return;

    setIsLoading(true);
    try {
      const response = await fetch("/api/providers/reassign", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          memberId: selectedMember.id,
          fromProviderId: selectedProvider.id,
          toProviderId: targetProvider.id,
          reason: reason || "No reason provided",
        }),
      });

      if (response.ok) {
        setMembers((prev) =>
          prev.map((m) =>
            m.id === selectedMember.id
              ? { ...m, providerId: targetProvider.id }
              : m
          )
        );

        setIsReassignmentModalOpen(false);
        setSelectedMember(null);
        setTargetProvider(null);
      }
    } catch (error) {
      console.error("Reassignment error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <div className="max-w-7xl mx-auto p-6">
        {/* Header */}
        <div className="mb-8 flex items-center gap-3">
          <div className="bg-primary text-primary-foreground p-3 rounded-lg">
            <Building2 className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
              Provider Management
            </h1>
            <p className="text-slate-600 dark:text-slate-400">
              Manage providers and assign members across teams
            </p>
          </div>
        </div>

        {/* Search Section */}
        <SearchProviders onSearch={handleSearch} isLoading={isLoading} />

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Providers Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white dark:bg-slate-900 rounded-lg shadow-sm border border-slate-200 dark:border-slate-800 p-4 sticky top-6">
              <h2 className="text-sm font-semibold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                <Building2 className="w-4 h-4" />
                Providers ({searchResults.length})
              </h2>
              <div className="space-y-2 max-h-[calc(100vh-300px)] overflow-y-auto">
                {searchResults.map((provider) => (
                  <button
                    key={provider.id}
                    onClick={() => {
                      setSelectedProvider(provider);
                      setSelectedMember(null);
                      setTargetProvider(null);
                    }}
                    className={`w-full text-left px-3 py-2 rounded-lg transition-colors ${
                      selectedProvider?.id === provider.id
                        ? "bg-primary text-primary-foreground"
                        : "bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-slate-100 hover:bg-slate-200 dark:hover:bg-slate-700"
                    }`}
                  >
                    <div className="font-medium text-sm truncate">
                      {provider.name}
                    </div>
                    <div
                      className={`text-xs mt-1 ${
                        selectedProvider?.id === provider.id
                          ? "opacity-80"
                          : "text-slate-500 dark:text-slate-400"
                      }`}
                    >
                      NPI: {provider.npi}
                    </div>
                    <div
                      className={`text-xs ${
                        selectedProvider?.id === provider.id
                          ? "opacity-80"
                          : "text-slate-500 dark:text-slate-400"
                      }`}
                    >
                      {provider.specialty} • {provider.location}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Members Section */}
          <div className="lg:col-span-3">
            {selectedProvider && (
              <MembersTable
                members={selectedProviderMembers}
                providerName={selectedProvider.name}
                memberCount={selectedProvider.memberCount}
                onReassign={handleReassignClick}
                isLoading={isLoading}
              />
            )}
          </div>
        </div>
      </div>

      {/* Reassignment Modal */}
      <ReassignmentModal
        isOpen={isReassignmentModalOpen}
        member={selectedMember}
        currentProvider={selectedProvider}
        targetProvider={targetProvider}
        providers={providers}
        onSelectProvider={setTargetProvider}
        onConfirm={handleReassignConfirm}
        onBack={() => {
          setTargetProvider(null);
          setSelectedMember(null);
        }}
        onClose={() => setIsReassignmentModalOpen(false)}
        isLoading={isLoading}
      />
    </div>
  );
}
