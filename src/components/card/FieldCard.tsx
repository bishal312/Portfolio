export default function ContactForm() {
  return (
    <div class="w-full mx-auto bg-gray-800 text-white rounded-xl shadow-lg p-6">
      <h2 class="text-2xl font-bold mb-4 text-center">Contact Me</h2>
      <form class="flex flex-col gap-4">
        <div class="flex flex-col">
          <label for="name" class="mb-1 font-medium text-left">Name</label>
          <input
            type="text"
            id="name"
            placeholder="Your Name"
            class="rounded-md p-2 text-gray-400 textfont outline-1"
          />
        </div>
        <div class="flex flex-col">
          <label for="email" class="mb-1 font-medium text-left">Email</label>
          <input
            type="email"
            id="email"
            placeholder="your@email.com"
            class="rounded-md p-2 text-gray-400 textfont outline-1"
          />
        </div>
        <div class="flex flex-col">
          <label for="message" class="mb-1 font-medium text-left">Message</label>
          <textarea
            id="message"
            placeholder="Your message..."
            rows={4}
            class="rounded-md p-2 text-gray-400 textfont outline-1"
          />
        </div>
        <button
          type="submit"
          class="bg-red-600 hover:bg-red-700 transition-colors textfont py-2 rounded-md font-semibold"
        >
          Send Message
        </button>
      </form>
    </div>
  );
}