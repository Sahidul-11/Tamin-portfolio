import Navbar from "@/components/Navbar";
import "./globals.css";
import Footer from "@/components/Footer";


export const metadata = {
  title: "Tamim Hossain | Portfolio",
  description: "Personal portfolio of Tamim Hossain - IT & Management student at DIU",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
     <body className='min-h-screen'>
  <Navbar />
  <div className="flex flex-col justify-between h-full">
    <main className="">{children}</main>
  <Footer />
  </div>
</body>

    </html>
  );
}
