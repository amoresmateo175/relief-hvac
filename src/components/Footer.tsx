export default function Footer() {
  return (
    <footer className="bg-[var(--primary-dark)] text-white py-6 text-center">
      <p>© {new Date().getFullYear()} Relief HVAC. All rights reserved.</p>
    </footer>
  );
}