"use client";

import ThemeToggle from "@/components/platform/ThemeToggle";
import { useAuth } from "@/context/AuthContext";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

function Navbar() {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const { isAuthenticated, user, signOut, loading } = useAuth();

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (e) => {
      if (e.key === "Escape") setOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [open]);

  const handleLogout = () => {
    signOut();
    setOpen(false);
    router.push("/login");
  };

  return (
    <header className="navbar">
      <nav className="navlinks navbar__left">
        <Link href="/" className="active">
          Home
        </Link>
        <Link href="#">Streams</Link>
        <Link href="#">Party</Link>
        <Link href="#">Premium</Link>
      </nav>

      <div className="brand navbar__brand">GAMOR</div>

      <div className="navbar__right">
        <div className="userlinks navbar__actionsDesktop">
          <ThemeToggle />
          {loading ? null : isAuthenticated ? (
            <>
              <span className="signin" aria-live="polite">
                {user?.name ?? "Gamer"}
              </span>
              <button type="button" className="cta" onClick={handleLogout}>
                Logout
              </button>
            </>
          ) : (
            <>
              <Link href="/login" className="signin">
                Sign in
              </Link>
              <Link href="/register" className="cta">
                Create account
              </Link>
            </>
          )}
        </div>

        <div className="navbar__actionsMobile">
          <ThemeToggle />
          <button
            type="button"
            className="iconBtn"
            aria-label="Open menu"
            aria-expanded={open}
            onClick={() => setOpen(true)}
          >
            <span className="burger" aria-hidden="true" />
          </button>
        </div>
      </div>

      {open && (
        <div className="mobileMenu" role="dialog" aria-modal="true">
          <button
            type="button"
            className="mobileMenu__backdrop"
            aria-label="Close menu"
            onClick={() => setOpen(false)}
          />

          <div className="mobileMenu__panel">
            <div className="mobileMenu__head">
              <span className="mobileMenu__title">Menu</span>
              <button
                type="button"
                className="iconBtn"
                aria-label="Close menu"
                onClick={() => setOpen(false)}
              >
                ✕
              </button>
            </div>

            <nav className="mobileMenu__nav" onClick={() => setOpen(false)}>
              <Link href="/" className="mobileMenu__link">
                Home
              </Link>
              <Link href="#" className="mobileMenu__link">
                Streams
              </Link>
              <Link href="#" className="mobileMenu__link">
                Party
              </Link>
              <Link href="#" className="mobileMenu__link">
                Premium
              </Link>
            </nav>

            <div className="mobileMenu__cta" onClick={() => setOpen(false)}>
              {loading ? null : isAuthenticated ? (
                <button
                  type="button"
                  className="btn btn--soft"
                  onClick={handleLogout}
                >
                  Logout
                </button>
              ) : (
                <>
                  <Link href="/login" className="btn btn--soft">
                    Sign in
                  </Link>
                  <Link href="/register" className="btn btn--primary">
                    Create account
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;
