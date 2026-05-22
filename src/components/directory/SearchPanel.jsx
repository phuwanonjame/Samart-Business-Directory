import React from 'react';
import { Search, ChevronDown, Sparkles } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { motion } from 'framer-motion';

const DIVISIONS = [
  'All Divisions',
  'Technology',
  'Human Resources',
  'Finance',
  'Marketing',
  'Operations',
  'Sales',
  'Legal',
  'Engineering',
];

export default function SearchPanel({ searchQuery, setSearchQuery, filterDivision, setFilterDivision, onSearch, totalResults }) {
  const handleKeyDown = (e) => {
    if (e.key === 'Enter') onSearch();
  };

  return (
    <section className="pt-12 pb-6 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto text-center">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/5 border border-primary/10 mb-6">
            <Sparkles className="w-3.5 h-3.5 text-primary" />
            <span className="text-xs font-medium text-primary tracking-wide">Enterprise Employee Directory</span>
          </div>
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground tracking-tight font-inter">
            Samart Business
            <span className="bg-gradient-to-r from-primary to-blue-500 bg-clip-text text-transparent"> Directory</span>
          </h2>
          
          <p className="mt-4 text-base sm:text-lg text-muted-foreground font-prompt max-w-2xl mx-auto">
            ค้นหาข้อมูลพนักงาน ค้นหาง่าย รวดเร็ว และแม่นยำ
          </p>
        </motion.div>

        {/* Search Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15, ease: 'easeOut' }}
          className="mt-8"
        >
          <div className="glass-strong rounded-2xl p-4 sm:p-6 shadow-xl shadow-black/[0.03] max-w-3xl mx-auto">
            <div className="flex flex-col sm:flex-row gap-3">
              {/* Division filter */}
              <Select value={filterDivision} onValueChange={setFilterDivision}>
                <SelectTrigger className="w-full sm:w-48 h-12 rounded-xl bg-white border-border/50 text-sm font-medium">
                  <SelectValue placeholder="All Divisions" />
                </SelectTrigger>
                <SelectContent>
                  {DIVISIONS.map((d) => (
                    <SelectItem key={d} value={d}>{d}</SelectItem>
                  ))}
                </SelectContent>
              </Select>

              {/* Search input */}
              <div className="flex-1 relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="ค้นหาด้วยชื่อ, รหัสพนักงาน, ตำแหน่ง..."
                  className="h-12 pl-11 pr-4 rounded-xl bg-white border-border/50 text-sm font-prompt placeholder:text-muted-foreground/60"
                />
              </div>

              {/* Search button */}
              <Button
                onClick={onSearch}
                className="h-12 px-8 rounded-xl bg-gradient-to-r from-primary to-blue-600 hover:from-primary/90 hover:to-blue-600/90 text-white font-semibold shadow-lg shadow-primary/20 transition-all duration-200 hover:shadow-xl hover:shadow-primary/30"
              >
                <Search className="w-4 h-4 mr-2" />
                ค้นหา
              </Button>
            </div>

            {/* Result count */}
            {totalResults !== null && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="mt-4 pt-3 border-t border-border/30"
              >
                <p className="text-xs text-muted-foreground font-prompt">
                  พบผลลัพธ์ <span className="font-semibold text-foreground">{totalResults}</span> รายการ
                </p>
              </motion.div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}