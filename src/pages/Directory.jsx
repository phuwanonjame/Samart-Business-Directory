import React, { useState, useMemo } from 'react';
import { base44 } from '@/api/base44Client';
import { useQuery } from '@tanstack/react-query';

import HeroBackground from '@/components/directory/HeroBackground';
import AppHeader from '@/components/directory/AppHeader';
import SearchPanel from '@/components/directory/SearchPanel';
import EmployeeTable from '@/components/directory/EmployeeTable';
import EmployeeDetailModal from '@/components/directory/EmployeeDetailModal';

export default function Directory() {
  const [searchQuery, setSearchQuery] = useState('');
  const [appliedQuery, setAppliedQuery] = useState('');
  const [filterDivision, setFilterDivision] = useState('All Divisions');
  const [selectedEmployee, setSelectedEmployee] = useState(null);

  const { data: employees, isLoading } = useQuery({
    queryKey: ['employees'],
    queryFn: () => base44.entities.Employee.list('-created_date', 500),
    initialData: [],
  });

  const filteredEmployees = useMemo(() => {
    let result = employees || [];

    // Division filter
    if (filterDivision && filterDivision !== 'All Divisions') {
      result = result.filter((e) => e.division === filterDivision);
    }

    // Search query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter((e) =>
        [e.employee_id, e.name_th, e.name_en, e.position, e.division, e.email]
          .filter(Boolean)
          .some((val) => val.toLowerCase().includes(q))
      );
    }

    return result;
  }, [employees, searchQuery, filterDivision]);

  const handleSearch = () => {
    // Search is applied in real-time via filteredEmployees
  };

  return (
    <div className="min-h-screen relative">
      <HeroBackground />
      <AppHeader />
      <SearchPanel
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        filterDivision={filterDivision}
        setFilterDivision={setFilterDivision}
        onSearch={handleSearch}
        totalResults={filteredEmployees.length}
      />
      <EmployeeTable
        employees={filteredEmployees}
        isLoading={isLoading}
        searchQuery={searchQuery}
        onSelectEmployee={setSelectedEmployee}
      />
      <EmployeeDetailModal
        employee={selectedEmployee}
        onClose={() => setSelectedEmployee(null)}
      />
    </div>
  );
}