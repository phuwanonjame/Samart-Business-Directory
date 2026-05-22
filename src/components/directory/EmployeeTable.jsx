import React from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Eye } from 'lucide-react';
import { Button } from '@/components/ui/button';
import StatusBadge from './StatusBadge';
import TableSkeleton from './TableSkeleton';
import EmptyState from './EmptyState';

const PAGE_SIZE = 10;

export default function EmployeeTable({ employees, isLoading, searchQuery, onSelectEmployee }) {
  const [page, setPage] = React.useState(0);

  React.useEffect(() => {
    setPage(0);
  }, [employees]);

  const totalPages = Math.ceil((employees?.length || 0) / PAGE_SIZE);
  const paged = employees?.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE) || [];

  return (
    <section className="px-4 sm:px-6 lg:px-8 pb-16">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="glass-strong rounded-2xl shadow-xl shadow-black/[0.03] overflow-hidden"
        >
          {/* Table header label */}
          <div className="px-6 py-4 border-b border-border/30 flex items-center justify-between">
            <h3 className="text-sm font-semibold text-foreground">
              รายชื่อพนักงาน
            </h3>
            <span className="text-xs text-muted-foreground font-prompt">
              {employees?.length || 0} รายการ
            </span>
          </div>

          {isLoading ? (
            <TableSkeleton />
          ) : !employees || employees.length === 0 ? (
            <EmptyState searchQuery={searchQuery} />
          ) : (
            <>
              {/* Table */}
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-muted/30">
                      <th className="px-6 py-3.5 text-left text-[11px] font-semibold text-muted-foreground uppercase tracking-wider">Employee ID</th>
                      <th className="px-6 py-3.5 text-left text-[11px] font-semibold text-muted-foreground uppercase tracking-wider">ชื่อ-นามสกุล (TH)</th>
                      <th className="px-6 py-3.5 text-left text-[11px] font-semibold text-muted-foreground uppercase tracking-wider hidden md:table-cell">Name (EN)</th>
                      <th className="px-6 py-3.5 text-left text-[11px] font-semibold text-muted-foreground uppercase tracking-wider hidden lg:table-cell">Position</th>
                      <th className="px-6 py-3.5 text-left text-[11px] font-semibold text-muted-foreground uppercase tracking-wider hidden sm:table-cell">Division</th>
                      <th className="px-6 py-3.5 text-left text-[11px] font-semibold text-muted-foreground uppercase tracking-wider">Status</th>
                      <th className="px-6 py-3.5 text-right text-[11px] font-semibold text-muted-foreground uppercase tracking-wider w-20"></th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/20">
                    {paged.map((emp, i) => (
                      <motion.tr
                        key={emp.id}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.25, delay: i * 0.03 }}
                        onClick={() => onSelectEmployee(emp)}
                        className="group cursor-pointer hover:bg-primary/[0.02] transition-colors duration-150"
                      >
                        <td className="px-6 py-4">
                          <span className="text-sm font-mono font-medium text-primary/80">{emp.employee_id}</span>
                        </td>
                        <td className="px-6 py-4">
                          <span className="text-sm font-medium text-foreground font-prompt">{emp.name_th}</span>
                        </td>
                        <td className="px-6 py-4 hidden md:table-cell">
                          <span className="text-sm text-muted-foreground">{emp.name_en}</span>
                        </td>
                        <td className="px-6 py-4 hidden lg:table-cell">
                          <span className="text-sm text-muted-foreground">{emp.position}</span>
                        </td>
                        <td className="px-6 py-4 hidden sm:table-cell">
                          <span className="inline-flex px-2.5 py-0.5 text-xs font-medium rounded-md bg-muted/50 text-muted-foreground">
                            {emp.division}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <StatusBadge status={emp.status} />
                        </td>
                        <td className="px-6 py-4 text-right">
                          <Button
                            variant="ghost"
                            size="sm"
                            className="opacity-0 group-hover:opacity-100 transition-opacity h-8 w-8 p-0 rounded-lg"
                          >
                            <Eye className="w-4 h-4 text-muted-foreground" />
                          </Button>
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="px-6 py-4 border-t border-border/30 flex items-center justify-between">
                  <p className="text-xs text-muted-foreground font-prompt">
                    แสดง {page * PAGE_SIZE + 1} - {Math.min((page + 1) * PAGE_SIZE, employees.length)} จาก {employees.length}
                  </p>
                  <div className="flex items-center gap-1.5">
                    <Button
                      variant="outline"
                      size="sm"
                      disabled={page === 0}
                      onClick={() => setPage(p => p - 1)}
                      className="h-8 w-8 p-0 rounded-lg"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </Button>
                    {Array.from({ length: Math.min(totalPages, 5) }).map((_, i) => {
                      const pageNum = totalPages <= 5 ? i : Math.max(0, Math.min(page - 2, totalPages - 5)) + i;
                      return (
                        <Button
                          key={pageNum}
                          variant={page === pageNum ? 'default' : 'ghost'}
                          size="sm"
                          onClick={() => setPage(pageNum)}
                          className={`h-8 w-8 p-0 rounded-lg text-xs font-medium ${
                            page === pageNum ? 'bg-primary text-primary-foreground shadow-sm' : ''
                          }`}
                        >
                          {pageNum + 1}
                        </Button>
                      );
                    })}
                    <Button
                      variant="outline"
                      size="sm"
                      disabled={page >= totalPages - 1}
                      onClick={() => setPage(p => p + 1)}
                      className="h-8 w-8 p-0 rounded-lg"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              )}
            </>
          )}
        </motion.div>
      </div>
    </section>
  );
}