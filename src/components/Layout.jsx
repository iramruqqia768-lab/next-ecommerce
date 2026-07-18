// "use client";

// import { usePathname } from "next/navigation";
// import Navbar from "@/components/Navbar";
// import Footer from "@/components/Footer";
// import Sidebar from "@/components/Sidebar";
// import Dnav from "@/components/Dnav";

// export default function Layout({ children }) {
//   const pathname = usePathname();
//   const isAdmin = pathname.startsWith("/admin");

//   return (
//     <div className="min-h-screen bg-white dark:bg-black text-black dark:text-white">

//       {isAdmin ? (
//         <div className="flex min-h-screen">
//           <Sidebar />
//           <div className="flex-1">
//             <Dnav />
//             <div className="p-5">{children}</div>
//           </div>
//         </div>
//       ) : (
//         <>
//           <Navbar />
//           <div className="p-5">{children}</div>
//           <Footer />
//         </>
//       )}

//     </div>
//   );
// }
"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";

export default function RootLayout({ children }) {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <html>
      <body>
        <Navbar/>
        {children}
      </body>
    </html>
  );
}