import Button from "../../components/ui/Button";

export default function Hero() {
  return (
    <section className="min-h-screen flex flex-col justify-center items-center text-center relative overflow-hidden">
      
      {/* Background Glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-900/30 via-purple-900/20 to-transparent blur-3xl"></div>

      <div className="relative z-10">
        <h1 className="text-5xl md:text-6xl font-bold">
          Hi, I’m <span className="text-blue-400">Gian</span>
        </h1>

        <p className="text-gray-400 mt-4 text-lg">
          Frontend Developer | React & Next.js Enthusiast
        </p>

        <div className="flex gap-4 justify-center mt-8">
          <Button>View Projects</Button>
          <Button variant="outline">Contact Me</Button>
        </div>
      </div>
    </section>
  );
}