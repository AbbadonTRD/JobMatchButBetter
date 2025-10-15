import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

// --- SVG Icon Components ---
const BriefcaseIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 text-white">
    <path d="M12.378 1.602a.75.75 0 00-.756 0L3 6.632l9 5.25 9-5.25-8.622-5.03zM21.75 7.93l-9 5.25v9l8.628-5.032a.75.75 0 00.372-.648V7.93zM11.25 22.18v-9l-9-5.25v8.57a.75.75 0 00.372.648l8.628 5.032z" />
  </svg>
);

const CalendarDaysIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 text-white">
    <path fillRule="evenodd" d="M6.75 2.25A.75.75 0 017.5 3v1.5h9V3A.75.75 0 0118 2.25s.75 0 .75.75v1.5a.75.75 0 01-.75.75H7.5A.75.75 0 016.75 6V3.75A.75.75 0 016.75 2.25zM4.125 7.5h15.75a.375.375 0 01.375.375v11.25a.375.375 0 01-.375.375H4.125a.375.375 0 01-.375-.375V7.875A.375.375 0 014.125 7.5z" clipRule="evenodd" />
  </svg>
);

const DocumentTextIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 text-white">
    <path fillRule="evenodd" d="M5.625 1.5c-1.036 0-1.875.84-1.875 1.875v17.25c0 1.035.84 1.875 1.875 1.875h12.75c1.035 0 1.875-.84 1.875-1.875V12.75A3.75 3.75 0 0016.5 9h-1.875a.375.375 0 01-.375-.375V6.75A3.75 3.75 0 009 3H5.625zM12.75 3.161c.263 0 .514.05.742.144l4.338 2.169a.75.75 0 01.258.258l2.17 4.338c.093.188.143.39.143.599v5.823a1.875 1.875 0 01-1.875 1.875H5.625a.375.375 0 01-.375-.375V3.375c0-.207.168-.375.375-.375h7.125c.163 0 .323.017.476.05v-.044z" clipRule="evenodd" />
  </svg>
);

const notifications = [
  { id: 1, icon: <BriefcaseIcon />, bgColor: "bg-blue-500", title: "New Job Match:", company: "Google", details: { position: "UX/UI Designer", date: "2m ago" } },
  { id: 2, icon: <CalendarDaysIcon />, bgColor: "bg-green-500", title: "Interview Request:", company: "Microsoft", details: { position: "Software Engineer", date: "1h ago" } },
  { id: 3, icon: <DocumentTextIcon />, bgColor: "bg-yellow-500", title: "Application Viewed:", company: "Apple", details: { position: "Product Manager", date: "4h ago" } },
];

export const InteractiveNotifications = () => {
  const [expandedId, setExpandedId] = useState<number | null>(null);

  const handleToggle = (id: number) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <div className="w-full h-full bg-white overflow-hidden">
      <div className="pt-8 pb-4 px-4 bg-white/80 backdrop-blur-sm sticky top-0 border-b border-stone-200 z-10">
        <h3 className="font-bold text-xl text-stone-900">Notifications</h3>
      </div>
      <div className="p-3 space-y-3">
        {notifications.map((item) => (
          <motion.div key={item.id} layout className="bg-white p-3 rounded-lg border-2 border-stone-200 overflow-hidden">
            <motion.div layout="position" className="flex gap-3 items-center cursor-pointer" onClick={() => handleToggle(item.id)}>
              <div className={`w-8 h-8 ${item.bgColor} rounded-lg flex-shrink-0 flex items-center justify-center`}>
                {item.icon}
              </div>
              <p className="font-semibold text-sm text-stone-900">
                {item.title} <span className="font-normal text-stone-600">{item.company}</span>
              </p>
              <motion.div animate={{ rotate: expandedId === item.id ? 180 : 0 }} className="ml-auto">
                <svg className="w-4 h-4 text-stone-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </motion.div>
            </motion.div>

            <AnimatePresence>
              {expandedId === item.id && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto', marginTop: '12px' }}
                  exit={{ opacity: 0, height: 0, marginTop: 0 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                >
                  <div className="border-t-2 border-stone-200 pt-3">
                    <p className="text-sm font-semibold text-stone-800">{item.details.position}</p>
                    <p className="text-xs text-stone-500 mb-3">{item.details.date}</p>
                    <button className="w-full text-center text-sm font-bold bg-stone-800 text-white py-2 rounded-md">View Details</button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
