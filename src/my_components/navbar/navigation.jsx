import { Link } from "react-router-dom";
import { useContext, useState } from "react";
import { DataContext } from "../../context/context";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { ModeToggle } from "./theme_toggle";

export function Navigation() {
  const { user } = useContext(DataContext);
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="border-b bg-background">
      <div className="max-w-[1200px] mx-auto flex items-center justify-between px-4 sm:px-6 md:px-8 py-4 relative">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 hover:text-orange-500">
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight">
            Anwar&apos;s
          </h1>
        </Link>

        {/* Desktop & Tablet Navigation */}
        <nav className="hidden md:flex gap-6 lg:gap-8 text-sm lg:text-base font-medium text-foreground">
          <Link to="/" className="hover:underline hover:text-orange-500 underline-offset-4">
            Home
          </Link>
          <Link to="/menu" className="hover:underline hover:text-orange-500 underline-offset-4">
            Menu
          </Link>
          <a
            href="/#reservations"
            className="hover:underline hover:text-orange-500 underline-offset-4"
          >
            Reservations
          </a>
          <a href="/#contact" className="hover:underline hover:text-orange-500 underline-offset-4">
            Contact
          </a>
          {user.isAuthenticated === false ? (
            <>
              <Link to="/login"  className="hover:underline hover:text-orange-500 underline-offset-4">
                Login
              </Link>
              <Link to="/signup" className="hover:underline hover:text-orange-500 underline-offset-4">
                Sign up
              </Link>
            </>
          ) : (
            <Link to="/profile" className="hover:underline hover:text-orange-500 underline-offset-4">
              Hi {user.data.fullName}
            </Link>
          )}
          <ModeToggle/>
        </nav>

        {/* Hamburger (mobile only) */}
        <div className="md:hidden flex gap-x-1">
          <ModeToggle/>
          <button
            className="md:hidden p-2 rounded-lg hover:bg-muted transition-colors"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle Menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Animated Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="md:hidden absolute top-16 left-0 w-full bg-background border-t shadow-lg z-50"
          >
            <div className="flex flex-col items-center gap-5 py-6 text-base font-medium text-foreground">
              <Link
                to="/"
                onClick={() => setIsOpen(false)}
                className="hover:underline underline-offset-4"
              >
                Home
              </Link>
              <Link
                to="/menu"
                onClick={() => setIsOpen(false)}
                className="hover:underline underline-offset-4"
              >
                Menu
              </Link>
              <Link
                to="/#reservations"
                onClick={() => setIsOpen(false)}
                className="hover:underline underline-offset-4"
              >
                Reservations
              </Link>
              <Link
                to="/#contact"
                onClick={() => setIsOpen(false)}
                className="hover:underline underline-offset-4"
              >
                Contact
              </Link>
              {user.isAuthenticated === false ? (
                <>
                  <Link
                    to="/login"
                    onClick={() => setIsOpen(false)}
                    className="hover:underline underline-offset-4"
                  >
                    Login
                  </Link>
                  <Link
                    to="/signup"
                    onClick={() => setIsOpen(false)}
                    className="hover:underline underline-offset-4"
                  >
                    Sign up
                  </Link>
                </>
              ) : (
                <Link
                  to="/profile"
                  onClick={() => setIsOpen(false)}
                  className="hover:underline underline-offset-4"
                >
                  Hi {user.data.fullName}
                </Link>
              )}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
