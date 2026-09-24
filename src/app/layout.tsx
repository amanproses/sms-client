import type { Metadata } from "next";
import { Geist, Geist_Mono, Lato, Montserrat, Poppins } from "next/font/google";
import "./globals.css";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import NextTopLoader from "nextjs-toploader";
import { PageTitleProvider } from "@/context/pageTitleContext";
import { ChatProvider } from "@/context/chatContext";

// const geistSans = Geist({
//   variable: "--font-geist-sans",
//   subsets: ["latin"],
// });

// const fontLato = Lato({
//   variable: "--font-lato",
//   weight: ["100", "300", "400", "700", "900"], // choose weights you want
//   subsets: ["latin"],
// });

const fontPoppins = Poppins({
  variable: "--font-poppins",
  weight: ["100", "300", "400", "700", "900", "200", "500", "600", "800"], // choose weights you want
  subsets: ["latin"],
});

// const geistMono = Geist_Mono({
//   variable: "--font-geist-mono",
//   subsets: ["latin"],
// });

export const metadata: Metadata = {
  title: "THE RINGS",
  description: "Change the game",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${fontPoppins.variable} antialiased`}>
        <NextTopLoader />
        <ToastContainer
          position="top-center"
          autoClose={1500}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          style={{ zIndex: 10000001 }} // Or a higher value than your modal
          toastClassName="!z-[10000001]" // Ensure individual toasts also get it
          className="!z-[10000001]" // For the container itself
        />
        <ChatProvider>
          <PageTitleProvider>{children}</PageTitleProvider>
        </ChatProvider>
      </body>
    </html>
  );
}
