export default function Contact() {
  return (
    <div className="max-w-md mx-auto bg-white p-8 rounded-3xl shadow-2xl">
      <h2 className="text-2xl font-bold mb-6">Get in Touch</h2>
      <input className="w-full mb-4 p-4 border rounded-2xl" placeholder="Name" />
      <input className="w-full mb-4 p-4 border rounded-2xl" placeholder="Email" />
      <textarea className="w-full mb-4 p-4 border rounded-2xl" placeholder="Message" rows={4} />
      <button className="w-full py-4 bg-slate-900 text-white rounded-2xl font-bold">Send Message</button>
    </div>
  );
}