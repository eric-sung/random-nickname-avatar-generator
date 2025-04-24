import Link from 'next/link';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="w-full bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-700 py-6 mt-12">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0">
            <p className="text-slate-600 dark:text-slate-400">
              © {currentYear} Random Nickname & Avatar Generator. All rights reserved.
            </p>
          </div>
          
          <div className="flex space-x-6">
            <Link 
              href="/privacy" 
              className="text-slate-600 hover:text-primary dark:text-slate-400 dark:hover:text-primary text-sm"
            >
              Privacy Policy
            </Link>
            <Link 
              href="/terms" 
              className="text-slate-600 hover:text-primary dark:text-slate-400 dark:hover:text-primary text-sm"
            >
              Terms of Service
            </Link>
            <Link 
              href="/contact" 
              className="text-slate-600 hover:text-primary dark:text-slate-400 dark:hover:text-primary text-sm"
            >
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
