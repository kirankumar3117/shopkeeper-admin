export default function Header() {
  return (
    <header className="h-16 bg-white shadow-sm flex items-center justify-end px-6">
      <div className="flex items-center gap-3">
        <img
          src="https://i.pravatar.cc/40"
          alt="profile"
          className="w-10 h-10 rounded-full"
        />
        <span className="font-medium text-gray-700">
          John Admin
        </span>
      </div>
    </header>
  );
}
