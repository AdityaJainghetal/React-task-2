// import React, { useState, useEffect } from 'react';
// import Sidebar from './components/Sidebar';
// import ResumeCard from './components/ResumeCard';
// import axios from 'axios';
// import ResumeBuilder from './components/ResumeBuilder';

// const App = () => {
//   const [resumes, setResumes] = useState([]);
//   const [view, setView] = useState('list'); // 'list' ya 'builder'
//   const [editingResumeId, setEditingResumeId] = useState(null); // null = new, number = edit

//   // Fetch resumes on load
//   useEffect(() => {
//     axios.get('http://localhost:3001/resumes')
//       .then(res => setResumes(res.data))
//       .catch(() => {
//         // Fallback data agar server off ho
        
//       });
//   }, []);

//   // Create New Resume
//   const handleCreateNew = () => {
//     setEditingResumeId(null); // new resume
//     setView('builder');
//   };

//   // Edit Existing Resume
//   const handleEditResume = (id) => {
//     setEditingResumeId(id);
//     setView('builder');
//   };

//   // Back to Resumes List
//   const handleBack = () => {
//     setView('list');
//     setEditingResumeId(null);

//     // Optional: Save hone ke baad list refresh kar sakte ho
//     // axios.get(...).then(setResumes);
//   };

//   return (
//     <div className="flex min-h-screen bg-gray-50">
//       <Sidebar />

//       <div className="flex-1 ml-64">
//         {view === 'list' ? (
//           <>
//             {/* Header */}
//             <header className="bg-white shadow-sm border-b border-gray-200 px-8 py-6 flex justify-between items-center">
//               <div>
//                 <h1 className="text-3xl font-bold text-gray-900">My Resumes</h1>
//                 <p className="text-gray-600 mt-1">Create and manage your professional resumes</p>
//               </div>

//               <button
//                 onClick={handleCreateNew}
//                 className="bg-orange-500 hover:bg-orange-600 text-white px-7 py-3.5 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all flex items-center gap-3 transform hover:scale-105"
//               >
//                 <span className="text-2xl">+</span>
//                 Create New Resume
//               </button>
//             </header>

//             {/* Resumes Grid */}
//             <main className="p-8">
//               {resumes.length === 0 ? (
//                 <div className="text-center py-24">
//                   <div className="text-gray-400 text-6xl mb-4">📄</div>
//                   <h3 className="text-xl font-medium text-gray-600">No resumes yet</h3>
//                   <p className="text-gray-500 mt-2">Start by creating your first professional resume</p>
//                   <button
//                     onClick={handleCreateNew}
//                     className="mt-6 bg-orange-500 text-white px-6 py-3 rounded-lg hover:bg-orange-600"
//                   >
//                     Create Resume
//                   </button>
//                 </div>
//               ) : (
//                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
//                   {resumes.map((resume) => (
//                     <div
//                       key={resume.id}
//                       onClick={() => handleEditResume(resume.id)}
//                       className="cursor-pointer transform hover:scale-105 transition-all duration-200"
//                     >
//                       <ResumeCard resume={resume} />
//                     </div>
//                   ))}
//                 </div>
//               )}
//             </main>
//           </>
//         ) : (
//           // Resume Builder View
//           <ResumeBuilder
//             resumeId={editingResumeId}
//             onBack={handleBack}
//           />
//         )}
//       </div>
//     </div>
//   );
// };

// export default App;

import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import ResumeCard from './components/ResumeCard';
import axios from 'axios';
import ResumeBuilder from './components/ResumeBuilder';

const App = () => {
  const [resumes, setResumes] = useState([]);
  const [view, setView] = useState('list'); // 'list' or 'builder'
  const [editingResumeId, setEditingResumeId] = useState(null); // null = new, number = edit existing

  // Fetch all resumes on mount
  useEffect(() => {
    const fetchResumes = async () => {
      try {
        const res = await axios.get('http://localhost:3001/resumes');
        setResumes(res.data);
      } catch (error) {
        console.error('Failed to fetch resumes:', error);
        // Optional: fallback dummy data
        // setResumes([]);
      }
    };

    if (view === 'list') {
      fetchResumes();
    }
  }, [view]); // Refresh list jab bhi list view mein aayein

  // Create New Resume
  const handleCreateNew = () => {
    setEditingResumeId(null); // null means new resume
    setView('builder');
  };

  // Edit Existing Resume
  const handleEditResume = (id) => {
    setEditingResumeId(id);
    setView('builder');
  };

  // Back to Dashboard
  const handleBack = () => {
    setView('list');
    setEditingResumeId(null);
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />

      <div className="flex-1 ml-64">
        {view === 'list' ? (
          <>
            {/* Header */}
            <header className="bg-white shadow-sm border-b border-gray-200 px-8 py-6 flex justify-between items-center">
              <div>
                <h1 className="text-3xl font-bold text-gray-900">My Resumes</h1>
                <p className="text-gray-600 mt-1">Create and manage your professional resumes</p>
              </div>

              <button
                onClick={handleCreateNew}
                className="bg-orange-500 hover:bg-orange-600 text-white px-7 py-3.5 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all flex items-center gap-3 transform hover:scale-105"
              >
                <span className="text-2xl">+</span>
                Create New Resume
              </button>
            </header>

            {/* Resumes Grid */}
            <main className="p-8">
              {resumes.length === 0 ? (
                <div className="text-center py-24">
                  <div className="text-gray-400 text-6xl mb-4">📄</div>
                  <h3 className="text-xl font-medium text-gray-600">No resumes yet</h3>
                  <p className="text-gray-500 mt-2">Start by creating your first professional resume</p>
                  <button
                    onClick={handleCreateNew}
                    className="mt-6 bg-orange-500 text-white px-6 py-3 rounded-lg hover:bg-orange-600 transition"
                  >
                    Create Resume
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                  {resumes.map((resume) => {
                    // Card ke liye clean data banao
                    const cardData = {
                      id: resume.id,
                      userName: `${resume.personal?.firstName || ''} ${resume.personal?.lastName || ''}`.trim() || 'Unnamed Resume',
                      title: resume.personal?.jobTarget || 'No Job Title',
                      updatedAt: new Date().toLocaleDateString('en-US', {
                        month: 'long',
                        day: 'numeric',
                        year: 'numeric',
                      }),
                    };

                    return (
                      <div
                        key={resume.id}
                        onClick={() => handleEditResume(resume.id)}
                        className="cursor-pointer transform hover:scale-105 transition-all duration-300"
                      >
                        <ResumeCard resume={cardData} />
                      </div>
                    );
                  })}
                </div>
              )}
            </main>
          </>
        ) : (
          // Resume Builder View
          <ResumeBuilder
            resumeId={editingResumeId} // null = new, id = edit
            onBack={handleBack}
            onSaveSuccess={() => setView('list')} // Optional: save hone ke baad direct list par
          />
        )}
      </div>
    </div>
  );
};

export default App;