import { useState, useEffect } from 'react';
import { Search, Plus, LogOut, BookOpen } from 'lucide-react';
import AddClassDialog from './AddClassDialogue';
import ClassCard from './ClassCard';
import { ClassItem } from '../types';
import { useNavigate } from "react-router-dom";

function MainDashboard() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState<string>('all');
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [classes, setClasses] = useState<ClassItem[]>([]);
  const [departments, setDepartments] = useState<string[]>(['all']);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  const handleLogout = (e: React.FormEvent) => {
    e.preventDefault();
    navigate("/");
  };

  const handleClassSelect = (e: React.FormEvent, course: string) => {
    e.preventDefault();
    navigate(`/reviews/${course}`);
  };

  useEffect(() => {
    // Fetch classes from backend API and map them into the ClassItem shape used by the UI.
    // Backend endpoint (server) should be running on port 4000 (see backend/server.js change).
    const fetchClasses = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch('http://localhost:4000/api/main');
        if (!res.ok) throw new Error(`Failed to fetch classes: ${res.status}`);
        const data = await res.json();

        // Map backend rows to ClassItem; backend provides fields like subject_course and course_title.
        const mapped: ClassItem[] = (data || []).map((row: any, idx: number) => ({
          id: row.id ?? idx,
          code: row.subject_course ?? row.subject_course2 ?? 'UNKNOWN',
          name: row.course_title ?? row.subject_course ?? 'No title',
          department: row.fcc_requirement_group ?? row.fcc_requirement ?? 'Unknown',
          professors: row.professors ?? [''],
          description: row.description ?? '',
          overallRating: row.avg_rating ?? 0,
          totalReviews: row.num_reviews ?? 0,
          reviews: [],
        }));

        setClasses(mapped);

        // derive departments
        const depts = Array.from(new Set(mapped.map((c) => c.department))).filter(Boolean);
        setDepartments(['all', ...depts]);
      } catch (err: any) {
        console.error(err);
        setError(err.message || String(err));
      } finally {
        setLoading(false);
      }
    };

    fetchClasses();
  }, []);

  const filteredClasses = classes.filter((classItem) => {
    const matchesSearch = 
      classItem.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      classItem.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      // classItem.professors.toLowerCase().includes(searchQuery.toLowerCase()) ||
      classItem.description.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesDepartment = selectedDepartment === 'all' || classItem.department === selectedDepartment;
    
    return matchesSearch && matchesDepartment;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-xl font-bold text-blue-600">Class Database</h1>
            <button 
              onClick={handleLogout}
              className="flex items-center gap-2 px-3 py-2 text-sm border border-gray-300 rounded hover:bg-gray-50"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </button>
          </div>

          {/* Search and Add */}
          <div className="flex gap-3">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search for a class..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 text-sm border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
              />
            </div>
            <button 
              onClick={() => setShowAddDialog(true)}
              className="flex items-center gap-2 px-4 py-2 text-sm text-white bg-black rounded hover:bg-gray-800"
            >
              <Plus className="w-4 h-4" />
              Add Class
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-6 py-6">
        {/* Department Filters */}
        <div className="mb-6">
          <h3 className="text-sm font-bold mb-3 text-black">Departments</h3>
          <div className="flex flex-wrap gap-2">
            {departments.map((dept) => (
              <button
                key={dept}
                onClick={() => setSelectedDepartment(dept)}
                className={`px-3 py-1.5 text-sm rounded transition-colors ${
                  selectedDepartment === dept
                    ? 'bg-black text-white'
                    : 'bg-white text-black border border-gray-300 hover:bg-gray-50'
                }`}
              >
                {dept === 'all' ? 'All Departments' : dept}
              </button>
            ))}
          </div>
        </div>

        {/* Class List */}
        <div className="space-y-4">
          {loading && (
            <div className="text-center py-12 text-gray-500">Loading classes...</div>
          )}
          
          {error && (
            <div className="text-center py-12 text-red-500">Error: {error}</div>
          )}

          {!loading && !error && filteredClasses.map((classItem) => (
            <div
              key={classItem.id}
              className="bg-white rounded-lg border border-gray-200 shadow-sm hover:shadow-md cursor-pointer transition-shadow p-6"
              onClick={(e) => handleClassSelect(e, classItem.code)}
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-blue-100 rounded flex items-center justify-center flex-shrink-0">
                  <BookOpen className="w-6 h-6 text-blue-600" />
                </div>

                <div className="flex-1 min-w-0">
                  <h2 className="text-lg font-semibold text-blue-600 hover:underline mb-1">
                    {classItem.code} - {classItem.name}
                  </h2>
                  <p className="text-sm text-gray-700 mb-2">{
                    classItem.professors.length > 3 
                    ? classItem.professors.slice(0, 3).join(", ") + ", ..." 
                    : classItem.professors.join(", ")}
                  </p>
                  <span className="inline-block px-2 py-0.5 text-xs bg-gray-200 text-gray-800 rounded">
                    {classItem.department}
                  </span>
                  {classItem.description && (
                    <p className="text-sm text-gray-600 mt-3">{classItem.description}</p>
                  )}
                </div>

                <div className="text-right flex-shrink-0">
                  <div className="text-4xl font-bold text-blue-600 leading-none">
                    {classItem.overallRating.toFixed(1)}
                  </div>
                  <div className="text-xs text-gray-500 mt-1">{classItem.totalReviews} reviews</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredClasses.length === 0 && !loading && (
          <div className="text-center py-12 text-gray-500">
            No classes found. Try adjusting your search or filters.
          </div>
        )}
      </div>

      <AddClassDialog
        open={showAddDialog}
        onClose={() => setShowAddDialog(false)}
      />
    </div>
  );
}

export default MainDashboard;