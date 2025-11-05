import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ArrowLeft, Check } from "lucide-react";
import { Provider, Member } from "@shared/types";

interface ReassignmentModalProps {
  isOpen: boolean;
  member: Member | null;
  currentProvider: Provider | null;
  targetProvider: Provider | null;
  providers: Provider[];
  onSelectProvider: (provider: Provider) => void;
  onConfirm: (reason: string) => void;
  onBack: () => void;
  onClose: () => void;
  isLoading?: boolean;
}

export default function ReassignmentModal({
  isOpen,
  member,
  currentProvider,
  targetProvider,
  providers,
  onSelectProvider,
  onConfirm,
  onBack,
  onClose,
  isLoading,
}: ReassignmentModalProps) {
  const [reason, setReason] = useState("");
  const [selectedTargetProvider, setSelectedTargetProvider] = useState<Provider | null>(targetProvider);

  const handleSelectProvider = (provider: Provider) => {
    setSelectedTargetProvider(provider);
    onSelectProvider(provider);
  };

  const handleConfirm = () => {
    onConfirm(reason);
    setReason("");
    setSelectedTargetProvider(null);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
          <DialogTitle className="text-2xl font-bold">
            Reassign Member to Provider
          </DialogTitle>
        </DialogHeader>

        {member && currentProvider && (
          <div className="space-y-6">
            {/* Selected Member Section */}
            <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
              <h3 className="font-semibold text-slate-900 dark:text-white mb-3">
                Selected Member
              </h3>
              <div className="space-y-2">
                <div>
                  <div className="text-sm text-slate-600 dark:text-slate-400">
                    Member
                  </div>
                  <div className="font-medium text-slate-900 dark:text-white">
                    {member.name} • {member.memberId}
                  </div>
                </div>
                <div>
                  <div className="text-sm text-slate-600 dark:text-slate-400">
                    Current Provider
                  </div>
                  <div className="font-medium text-slate-900 dark:text-white">
                    {currentProvider.name} (NPI {currentProvider.npi})
                  </div>
                </div>
              </div>
            </div>

            {/* Target Provider Section */}
            <div>
              <h3 className="font-semibold text-slate-900 dark:text-white mb-3">
                Target Provider
              </h3>
              
              {selectedTargetProvider ? (
                <div className="space-y-4">
                  <div className="bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg p-4">
                    <div className="font-medium text-slate-900 dark:text-white">
                      {selectedTargetProvider.name}
                    </div>
                    <div className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                      {selectedTargetProvider.specialty} • {selectedTargetProvider.location}
                    </div>
                    <div className="text-sm text-slate-600 dark:text-slate-400">
                      NPI {selectedTargetProvider.npi}
                    </div>
                  </div>

                  <Button
                    onClick={() => setSelectedTargetProvider(null)}
                    variant="outline"
                    className="w-full gap-2"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    Change Provider
                  </Button>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-3 max-h-96 overflow-y-auto">
                  {providers
                    .filter((p) => p.id !== currentProvider.id)
                    .map((provider) => (
                      <button
                        key={provider.id}
                        onClick={() => handleSelectProvider(provider)}
                        className="text-left p-3 border border-slate-200 dark:border-slate-700 rounded-lg hover:border-primary dark:hover:border-primary hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                      >
                        <div className="font-medium text-slate-900 dark:text-white">
                          {provider.name}
                        </div>
                        <div className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                          {provider.specialty} • {provider.location}
                        </div>
                        <div className="text-sm text-slate-500 dark:text-slate-500">
                          NPI {provider.npi}
                        </div>
                      </button>
                    ))}
                </div>
              )}
            </div>

            {/* Reason Section */}
            <div>
              <h3 className="font-semibold text-slate-900 dark:text-white mb-3">
                Reason for Reassignment
              </h3>
              <textarea
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                placeholder="Enter optional note..."
                className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-primary resize-none h-24"
              />
            </div>

            {selectedTargetProvider && (
              <div className="text-sm text-slate-600 dark:text-slate-400">
                You selected: {selectedTargetProvider.name} (NPI {selectedTargetProvider.npi}). Review and
                confirm.
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex gap-3 pt-4 border-t border-slate-200 dark:border-slate-700">
              <Button
                onClick={onBack}
                variant="outline"
                className="flex-1 gap-2"
                disabled={isLoading}
              >
                <ArrowLeft className="w-4 h-4" />
                Back
              </Button>
              <Button
                onClick={handleConfirm}
                disabled={!selectedTargetProvider || isLoading}
                className="flex-1 bg-orange-500 hover:bg-orange-600 text-white gap-2"
              >
                <Check className="w-4 h-4" />
                Confirm Reassignment
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
