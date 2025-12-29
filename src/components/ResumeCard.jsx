import React from 'react';

const ResumeCard = ({ resume }) => {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-lg transition cursor-pointer">
      <div className="bg-gradient-to-b from-gray-50 to-white p-6">
        <div className="bg-gray-200 border-2 border-dashed rounded-xl w-full h-48 mb-4" />
        <h3 className="font-semibold text-lg">{resume.userName}</h3>
        <p className="text-2xl font-bold mt-2">{resume.title}</p>
      </div>
      <div className="px-6 py-4 bg-gradient-to-r from-gray-900 to-gray-800 text-white">
        <p className="text-sm">{resume.updatedAt}</p>
      </div>
    </div>
  );
};

export default ResumeCard;