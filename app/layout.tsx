import { ThemeProvider } from 'next-themes';
import Navbar from './components/Navbar';
import './globals.css';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      
      <body className="transition-colors duration-300">
        
       
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem={true}>
          
        
          <div className="min-h-screen flex flex-col">
            <Navbar />
            <main className="flex-grow">
              {children}
            </main>
          </div>
          
        </ThemeProvider>
      </body>
    </html>
  );
}