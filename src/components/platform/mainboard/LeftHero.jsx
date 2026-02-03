import Link from "next/link";

export default function LeftHero() {
  return (
    <div className="heroLeft">
      <h1 className="heroLeft__title">
        start <span className="heroLeft__accent">streaming</span>
        <br />
        games
        <br />
        differently
      </h1>

      <p className="heroLeft__subtitle">
        gamor now has <strong>stream party</strong> platform
      </p>

      <div className="heroLeft__actions">
        <Link href="/register" className="btn btn--soft">
          Create account
        </Link>
        <Link href="/login" className="btn btn--link">
          Sign in
        </Link>
      </div>
    </div>
  );
}
