import Link from "next/link";

function BackButton() {
  return (
    <Link href="/" className="Back__Button">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        className=""
        viewBox="0 0 24 24"
      >
        <path stroke="none" d="M0 0h24v24H0z"></path>
        <path d="M7 6v12M18 6l-6 6 6 6"></path>
      </svg>
    </Link>
  );
}

export default BackButton;
