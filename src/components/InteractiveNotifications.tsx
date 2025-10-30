import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

// --- Brand Logo SVG Icon Components ---
const GoogleIcon = () => (
  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path
      d="M22.56 12.25C22.56 11.42 22.49 10.62 22.36 9.84H12V14.4H18.15C17.92 15.73 17.24 16.89 16.21 17.62V20.25H19.95C21.66 18.69 22.56 16.25 22.56 12.25Z"
      fill="#4285F4"
    />
    <path
      d="M12 23C15.24 23 17.95 21.84 19.95 20.25L16.21 17.62C15.1 18.33 13.69 18.75 12 18.75C9.13 18.75 6.69 16.92 5.82 14.31H2.07V16.94C3.92 20.44 7.64 23 12 23Z"
      fill="#34A853"
    />
    <path
      d="M5.82 14.31C5.59 13.62 5.45 12.86 5.45 12C5.45 11.14 5.59 10.38 5.82 9.69V7.06H2.07C1.41 8.39 1 10.14 1 12C1 13.86 1.41 15.61 2.07 16.94L5.82 14.31Z"
      fill="#FBBC05"
    />
    <path
      d="M12 5.25C13.84 5.25 15.34 5.97 16.51 7.04L20.03 3.54C17.95 1.62 15.24 1 12 1C7.64 1 3.92 3.56 2.07 7.06L5.82 9.69C6.69 7.08 9.13 5.25 12 5.25Z"
      fill="#EA4335"
    />
  </svg>
);
const MicrosoftIcon = () => (
  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M11.4 11.4H1V1H11.4V11.4Z" fill="#F25022" />
    <path d="M23 11.4H12.6V1H23V11.4Z" fill="#7FBA00" />
    <path d="M11.4 23H1V12.6H11.4V23Z" fill="#00A4EF" />
    <path d="M23 23H12.6V12.6H23V23Z" fill="#FFB900" />
  </svg>
);
const AppleIcon = () => (
  <svg className="w-5 h-5 text-gray-800" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M19.4532 12.332C19.4712 10.028 21.0532 8.356 21.2332 8.236C20.1552 6.818 18.5152 6.304 17.6912 6.262C16.0312 6.096 14.4892 7.152 13.6652 7.152C12.8412 7.152 11.0212 6.138 9.53123 6.198C7.81123 6.28 6.22723 7.234 5.38523 8.652C3.52523 11.83 4.96523 16.4 6.78523 18.6C7.65923 19.646 8.73723 20.84 10.1272 20.81C11.4592 20.78 11.8412 19.966 13.6472 19.966C15.4532 19.966 15.7772 20.81 17.1892 20.792C18.6612 20.774 19.5352 19.646 20.4092 18.6C21.0332 17.882 21.4932 16.946 21.6732 15.932C20.1312 15.118 19.4352 13.82 19.4532 12.332Z" />
    <path d="M16.3312 4.414C15.7652 5.022 15.3452 5.854 15.1652 6.784C15.3632 6.802 16.1492 6.946 16.9352 6.47C17.5192 5.862 17.9392 4.994 18.1192 4.09C17.5532 4.072 16.8972 4.144 16.3312 4.414Z" />
  </svg>
);

// Updated content for Swiss Apprenticeships
const notifications = [
  {
    id: 1,
    icon: <GoogleIcon />,
    bgColor: "bg-white",
    title: "Neues Match:",
    company: "Google",
    details: {
      position: "Applikationsentwickler EFZ",
      date: "2m ago",
      description:
        "Google sucht Lernende für die Applikationsentwicklung. Du wirst an internen Tools mitarbeiten und moderne Web-Technologien erlernen.",
    },
  },
  {
    id: 2,
    icon: <MicrosoftIcon />,
    bgColor: "bg-white",
    title: "Einladung zum Gespräch:",
    company: "Microsoft",
    details: {
      position: "Informatiker EFZ",
      date: "1h ago",
      description:
        "Das Cloud & AI Team von Microsoft hat deine Bewerbung geprüft und lädt dich zu einem virtuellen Gespräch ein. Bitte wähle einen passenden Termin aus.",
    },
  },
  {
    id: 3,
    icon: <AppleIcon />,
    bgColor: "bg-white",
    title: "Bewerbung angesehen:",
    company: "Apple",
    details: {
      position: "Mediamatiker EFZ",
      date: "4h ago",
      description:
        "Deine Bewerbung für die Lehrstelle als Mediamatiker wurde vom Team bei Apple angesehen. Du wirst über die nächsten Schritte informiert.",
    },
  },
];

const screenAnimation = {
  initial: { x: "100%", opacity: 0 },
  animate: { x: 0, opacity: 1 },
  exit: { x: "-100%", opacity: 0 },
  transition: { duration: 0.3, ease: [0.36, 0.66, 0.04, 1] },
};

export const InteractiveNotifications = () => {
  const [expandedId, setExpandedId] = useState(null);
  const [viewingDetails, setViewingDetails] = useState(null);

  const handleToggle = (id) => setExpandedId(expandedId === id ? null : id);

  const selectedNotification = notifications.find((n) => n.id === viewingDetails);

  return (
    <div
      className="w-full h-full bg-white overflow-hidden relative"
      style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
    >
      <AnimatePresence>
        {!viewingDetails ? (
          <motion.div key="list" {...screenAnimation} className="absolute inset-0">
            <div className="pt-8 pb-4 px-4 bg-white/80 backdrop-blur-sm sticky top-0 border-b border-stone-200 z-10">
              <h3 className="font-bold text-xl text-stone-900">Meldungen</h3> {/* Notifications in German */}
            </div>
            <div className="p-3 space-y-3">
              {notifications.map((item) => (
                <motion.div
                  key={item.id}
                  layout
                  className="bg-white p-3 rounded-lg border-2 border-stone-200 overflow-hidden"
                >
                  <motion.div
                    layout="position"
                    className="flex gap-3 items-center cursor-pointer"
                    onClick={() => handleToggle(item.id)}
                  >
                    <div
                      className={`w-8 h-8 ${item.bgColor} border border-stone-200 rounded-lg flex-shrink-0 flex items-center justify-center`}
                    >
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
                        animate={{ opacity: 1, height: "auto", marginTop: "12px" }}
                        exit={{ opacity: 0, height: 0, marginTop: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                      >
                        <div className="border-t-2 border-stone-200 pt-3">
                          <p className="text-sm font-semibold text-stone-800">{item.details.position}</p>
                          <p className="text-xs text-stone-500 mb-3">{item.details.date}</p>
                          <button
                            onClick={() => setViewingDetails(item.id)}
                            className="w-full text-center text-sm font-bold bg-stone-800 text-white py-2 rounded-md hover:bg-stone-900 transition-colors"
                          >
                            Details anzeigen
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </div>
          </motion.div>
        ) : (
          <motion.div key="details" {...screenAnimation} className="absolute inset-0 bg-white p-4">
            <div className="pt-4 pb-4">
              <button
                onClick={() => setViewingDetails(null)}
                className="flex items-center gap-1 text-sm font-bold text-stone-600 hover:text-black"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                Zurück
              </button>
            </div>
            {selectedNotification && (
              <div className="flex flex-col h-full">
                <div className="flex gap-3 items-center mb-4">
                  <div
                    className={`w-10 h-10 ${selectedNotification.bgColor} border border-stone-200 rounded-lg flex-shrink-0 flex items-center justify-center`}
                  >
                    {selectedNotification.icon}
                  </div>
                  <div>
                    <h4 className="font-extrabold text-lg text-stone-900">{selectedNotification.company}</h4>
                    <p className="font-semibold text-sm text-stone-600">{selectedNotification.details.position}</p>
                  </div>
                </div>
                <p className="text-sm text-stone-700 leading-relaxed flex-grow">
                  {selectedNotification.details.description}
                </p>
                <button className="w-full mt-auto bg-green-500 text-white font-bold py-3 rounded-md hover:bg-green-600 transition-colors">
                  Antworten
                </button>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
