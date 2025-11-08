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
     <body className=''>
  <Navbar />
  <main className="min-h-screen">{children}</main>
  <Footer />
</body>

    </html>
  );
}
