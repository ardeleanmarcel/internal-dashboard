import Link from "next/link";

export default function BackLink() {
  return (
    <Link
      href="/"
      className="text-sm text-blue-600 hover:underline"
    >
      &larr; Back to Projects
    </Link>
  );
}
