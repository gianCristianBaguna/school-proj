export default function Header() {
  return (
    <header className="sticky top-0 z-50 backdrop-blur bg-gray-950/70 border-b border-gray-800">
      <nav className="flex justify-between items-center px-6 py-4 md:px-16">
        <h1 className="text-xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 text-transparent bg-clip-text">
          MyPortfolio
        </h1>

        <div className="flex gap-6 text-sm text-gray-300">
          <a href="#home" className="hover:text-white">Home</a>
          <a href="#about" className="hover:text-white">About</a>
          <a href="#projects" className="hover:text-white">Projects</a>
          <a href="#contact" className="hover:text-white">Contact</a>
        </div>
      </nav>
    </header>
  );
}