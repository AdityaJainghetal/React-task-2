import React from 'react';

const Sidebar = () => {
  const menuItems = [
    { icon: "🏠", label: "Dashboard" },
    { icon: "💼", label: "AI LinkedIn Optimizer" },
    { icon: "📸", label: "AI Headshot" },
    { icon: "📄", label: "AI Resume Builder", active: true },
    { icon: "✉️", label: "AI Cover Letter" },
    { icon: "🔍", label: "AI Job Search" },
    { icon: "📊", label: "AI Job Tracker" },
    { icon: "🎤", label: "AI Interview Coach" },
  ];

  return (
    <div className="w-64 bg-white border-r border-gray-200 h-screen fixed left-0 top-0 flex flex-col">
      <div className="p-6">
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <span className="text-orange-500 text-3xl">🚀</span> Career Ignitor
        </h1>
      </div>

      <nav className="flex-1 px-4">
        {menuItems.map((item, i) => (
          <div
            key={i}
            className={`flex items-center gap-3 px-4 py-3 rounded-lg mb-2 cursor-pointer transition ${
              item.active ? "bg-orange-50 text-orange-600" : "hover:bg-gray-100"
            }`}
          >
            <span>{item.icon}</span>
            <span className={item.active ? "font-semibold" : ""}>{item.label}</span>
          </div>
        ))}
      </nav>

      <div className="p-6 border-t">
        <div className="bg-gradient-to-r from-orange-50 to-orange-100 rounded-2xl p-6 text-center">
          <div className="text-4xl mb-3">⬆️</div>
          <h3 className="font-bold mb-2">Level Up with CareerIgnitor Premium</h3>
          <p className="text-sm text-gray-600 mb-4">
            Supercharge your career with advanced analytics, faster reviews, and exclusive tools.
          </p>
          <button className="bg-gray-900 text-white px-6 py-2 rounded-lg font-medium">
            Upgrade Premium
          </button>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;