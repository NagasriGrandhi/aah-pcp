import { Member } from "@shared/types";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight } from "lucide-react";

interface MembersTableProps {
  members: Member[];
  providerName: string;
  memberCount: number;
  onReassign: (member: Member) => void;
  isLoading?: boolean;
}

export default function MembersTable({
  members,
  providerName,
  memberCount,
  onReassign,
  isLoading,
}: MembersTableProps) {
  const getStatusBadge = (status: string) => {
    const colors: Record<string, { bg: string; text: string }> = {
      Active: { bg: "bg-green-100 dark:bg-green-900/30", text: "text-green-800 dark:text-green-300" },
      Pending: { bg: "bg-yellow-100 dark:bg-yellow-900/30", text: "text-yellow-800 dark:text-yellow-300" },
      Inactive: { bg: "bg-gray-100 dark:bg-gray-900/30", text: "text-gray-800 dark:text-gray-300" },
    };

    const color = colors[status] || colors.Inactive;
    return (
      <span className={`text-xs font-medium px-2 py-1 rounded ${color.bg} ${color.text}`}>
        {status}
      </span>
    );
  };

  return (
    <div className="bg-white dark:bg-slate-900 rounded-lg shadow-sm border border-slate-200 dark:border-slate-800 p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
            Members for: {providerName}
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            {memberCount} members
          </p>
        </div>
      </div>

      {members.length > 0 ? (
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-700">
                <th className="px-4 py-3 text-left text-sm font-semibold text-slate-900 dark:text-white">
                  Member ID
                </th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-slate-900 dark:text-white">
                  Name
                </th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-slate-900 dark:text-white">
                  Status
                </th>
                <th className="px-4 py-3 text-right text-sm font-semibold text-slate-900 dark:text-white">
                  Action
                </th>
              </tr>
            </thead>
            <tbody>
              {members.map((member) => (
                <tr
                  key={member.id}
                  className="border-b border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
                >
                  <td className="px-4 py-3 text-sm text-slate-900 dark:text-white">
                    {member.memberId}
                  </td>
                  <td className="px-4 py-3 text-sm text-slate-900 dark:text-white font-medium">
                    {member.name}
                  </td>
                  <td className="px-4 py-3 text-sm">
                    {getStatusBadge(member.status)}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <Button
                      onClick={() => onReassign(member)}
                      disabled={isLoading}
                      className="bg-orange-500 hover:bg-orange-600 text-white gap-2 text-sm"
                    >
                      <ArrowRight className="w-4 h-4" />
                      Reassign
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="text-center py-8">
          <p className="text-slate-600 dark:text-slate-400">
            Select a member to reassign them to another provider.
          </p>
        </div>
      )}
    </div>
  );
}
