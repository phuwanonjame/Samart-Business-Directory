import React from 'react';
import { SearchX } from 'lucide-react';
import { motion } from 'framer-motion';

export default function EmptyState({ searchQuery }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="flex flex-col items-center justify-center py-20 px-4"
    >
      <div className="w-16 h-16 rounded-2xl bg-muted/60 flex items-center justify-center mb-5">
        <SearchX className="w-7 h-7 text-muted-foreground/60" />
      </div>
      <h3 className="text-lg font-semibold text-foreground mb-1.5 font-inter">ไม่พบผลลัพธ์</h3>
      <p className="text-sm text-muted-foreground font-prompt text-center max-w-sm">
        {searchQuery
          ? `ไม่พบข้อมูลที่ตรงกับ "${searchQuery}" กรุณาลองค้นหาด้วยคำค้นอื่น`
          : 'ยังไม่มีข้อมูลพนักงานในระบบ'}
      </p>
    </motion.div>
  );
}