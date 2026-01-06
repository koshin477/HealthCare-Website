export default function ContactForm() {
  return (
    <div className="bg-white rounded-2xl shadow-md p-8 space-y-4">
      <h2 className="text-2xl font-semibold mb-2">Send Us a Message</h2>
      <p className="text-gray-500 mb-6 text-sm">
        Fill out the form and our team will get back to you shortly.
      </p>

      <div>
        <label className="text-sm text-gray-600">Full Name</label>
        <input type="text" placeholder="Your name" className="w-full mt-1 px-4 py-3 border rounded-lg focus:ring-2 focus:ring-yellow-400 outline-none" />
      </div>

      <div>
        <label className="text-sm text-gray-600">Email Address</label>
        <input type="email" placeholder="you@example.com" className="w-full mt-1 px-4 py-3 border rounded-lg focus:ring-2 focus:ring-yellow-400 outline-none" />
      </div>

      <div>
        <label className="text-sm text-gray-600">Message</label>
        <textarea rows="4" placeholder="Write your message here..." className="w-full mt-1 px-4 py-3 border rounded-lg focus:ring-2 focus:ring-yellow-400 outline-none resize-none" />
      </div>

      <button className="w-full bg-black text-white py-3 rounded-xl font-medium hover:opacity-90 transition">
        Send Message
      </button>
    </div>
  );
}
