import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Building2,
  Mail,
  Phone,
  User,
  BadgeCheck,
  Briefcase,
  Network,
  UserCog,
  Info,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import StatusBadge from './StatusBadge';

function InfoRow({ icon: Icon, label, value }) {
  if (!value) return null;
  return (
    <div className="flex items-start gap-3 py-3">
      <div className="w-9 h-9 rounded-xl bg-primary/5 flex items-center justify-center shrink-0 mt-0.5">
        <Icon className="w-4 h-4 text-primary/70" />
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-[11px] font-medium text-muted-foreground uppercase tracking-wider">{label}</p>
        <p className="text-sm font-medium text-foreground mt-0.5 break-words">{value}</p>
      </div>
    </div>
  );
}

export default function EmployeeDetailModal({ employee, onClose }) {
  if (!employee) return null;

  const initials = employee.name_en
    ? employee.name_en.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
    : 'NA';

  return (
    <AnimatePresence>
      {employee && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/30 backdrop-blur-sm"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none"
          >
            <div className="w-full max-w-lg bg-white rounded-3xl shadow-2xl shadow-black/10 overflow-hidden pointer-events-auto max-h-[90vh] flex flex-col">
              {/* Profile Header */}
              <div className="relative bg-gradient-to-br from-primary via-blue-600 to-secondary p-8 text-white">
                {/* Close button */}
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={onClose}
                  className="absolute top-4 right-4 h-9 w-9 p-0 rounded-full bg-white/10 hover:bg-white/20 text-white"
                >
                  <X className="w-4 h-4" />
                </Button>

                {/* Decorative circles */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/4" />
                <div className="absolute bottom-0 left-8 w-20 h-20 bg-white/5 rounded-full translate-y-1/2" />

                <div className="relative flex items-center gap-5">
                  {/* Avatar */}
                  {employee.avatar_url ? (
                    <img
                      src={employee.avatar_url}
                      alt={employee.name_en}
                      className="w-20 h-20 rounded-2xl object-cover ring-4 ring-white/20 shadow-lg"
                    />
                  ) : (
                    <div className="w-20 h-20 rounded-2xl bg-white/15 ring-4 ring-white/20 shadow-lg flex items-center justify-center">
                      <span className="text-2xl font-bold text-white/90">{initials}</span>
                    </div>
                  )}
                  <div>
                    <h2 className="text-xl font-bold font-prompt leading-tight">{employee.name_th}</h2>
                    <p className="text-white/80 text-sm mt-0.5">{employee.name_en}</p>
                    <div className="flex items-center gap-2 mt-2.5">
                      <span className="px-2.5 py-0.5 rounded-md bg-white/15 text-xs font-mono font-medium">
                        {employee.employee_id}
                      </span>
                      <StatusBadge status={employee.status} />
                    </div>
                  </div>
                </div>
              </div>

              {/* Detail Body */}
              <div className="flex-1 overflow-y-auto p-6 space-y-0 divide-y divide-border/30">
                <InfoRow icon={Briefcase} label="Position" value={employee.position} />
                <InfoRow icon={Building2} label="Company" value={employee.company} />
                <InfoRow icon={Network} label="Division" value={employee.division} />
                <InfoRow icon={Phone} label="Office Number" value={employee.office_number} />
                <InfoRow icon={Mail} label="Email" value={employee.email} />
                <InfoRow icon={UserCog} label="Manager" value={employee.manager} />
              </div>

              {/* Footer notice */}
              <div className="px-6 py-4 bg-muted/30 border-t border-border/30">
                <div className="flex items-start gap-2.5">
                  <Info className="w-4 h-4 text-muted-foreground shrink-0 mt-0.5" />
                  <p className="text-[11px] text-muted-foreground font-prompt leading-relaxed">
                    หากต้องการแก้ไขข้อมูล กรุณาติดต่อฝ่ายทรัพยากรบุคคล (HR) ของบริษัท
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}