export default function Footer() {
  return (
    <footer className="mt-12 bg-slate-900 py-6 text-center text-sm text-slate-100">
      <p>
        &copy; {new Date().getFullYear()} RoomFinder. Find an affordable room that fits your budget.
      </p>
    </footer>
  );
}
