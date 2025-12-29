import React, { useState, useEffect } from 'react';
import ResumeCard from './ResumeCard';

const ResumesList = () => {
  const [resumes, setResumes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch('http://localhost:3001/resumes')
      .then((res) => {
        if (!res.ok) throw new Error('Failed to fetch resumes');
        return res.json();
      })
      .then((data) => {
        // Sirf needed fields extract kar lo card ke liye
        const formattedResumes = data.map((resume) => ({
          id: resume.id,
          userName: `${resume.personal.firstName || ''} ${resume.personal.lastName || ''}`.trim() || 'Unnamed User',
          title: resume.personal.jobTarget || 'No Job Title',
          updatedAt: new Date().toLocaleDateString('en-US', {
            month: 'long',
            day: 'numeric',
            year: 'numeric',
          }), // Ya real date save karo backend mein
        }));
        setResumes(formattedResumes);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError('Could not load resumes. Is json-server running?');
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-xl text-gray-600">Loading resumes...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-xl text-red-600 text-center">
          {error}
          <p className="text-sm mt-4 text-gray-500">
            Run: <code className="bg-gray-200 px-2 py-1 rounded">npx json-server --watch db.json --port 3001</code>
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">My Resumes</h1>
        <p className="text-gray-600 mb-10">Click on a resume to edit or view</p>

        {resumes.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-xl text-gray-500">No resumes found. Create your first one!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {resumes.map((resume) => (
              <ResumeCard key={resume.id} resume={resume} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ResumesList;