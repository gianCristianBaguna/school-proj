export default function Contact() {
  return (
    <section id="contact">
      <h2 className="text-3xl font-bold text-center mb-8">
        Contact Me
      </h2>

      <form className="max-w-xl mx-auto space-y-4">
        <input
          className="w-full p-3 rounded bg-gray-900 border border-gray-700"
          placeholder="Your Name"
        />

        <input
          className="w-full p-3 rounded bg-gray-900 border border-gray-700"
          placeholder="Email"
        />

        <textarea
          className="w-full p-3 rounded bg-gray-900 border border-gray-700"
          rows={5}
          placeholder="Message"
        />

        <button className="w-full bg-blue-600 hover:bg-blue-700 p-3 rounded">
          Send Message
        </button>
      </form>
    </section>
  );
}