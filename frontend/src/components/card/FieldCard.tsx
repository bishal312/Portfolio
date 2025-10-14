import { createSignal } from "solid-js";

export default function ContactForm() {
  const [name, setName] = createSignal("");
  const [email, setEmail] = createSignal("");
  const [message, setMessage] = createSignal("");
  const [loading, setLoading] = createSignal(false);
  const [response, setResponse] = createSignal("");

  const handleSubmit = async (e: Event) => {
    e.preventDefault();
    setLoading(true);
    setResponse("");

    try {
      const res = await fetch("http://localhost:5000/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name(),
          email: email(),
          message: message(),
        }),
      });

      // Always check if server returns JSON
      const contentType = res.headers.get("content-type");
      let data;
      if (contentType && contentType.includes("application/json")) {
        data = await res.json();
      } else {
        const text = await res.text();
        console.error("Server did not return JSON:", text);
        setResponse("❌ Server error, please try again later.");
        setLoading(false);
        return;
      }

      if (data.success) {
        setResponse("✅ Message sent successfully!");
        setName("");
        setEmail("");
        setMessage("");
      } else {
        setResponse(`❌ Failed: ${data.error}`);
      }
    } catch (err) {
      console.error(err);
      setResponse("❌ Failed: Server error");
    }

    setLoading(false);
  };

  return (
    <div class="w-full max-w-md mx-auto bg-gray-800 text-white rounded-xl shadow-lg p-6">
      <h2 class="text-2xl font-bold mb-4 text-center textfont">Contact Me</h2>
      <form onSubmit={handleSubmit} class="flex flex-col gap-4">
        <input
          type="text"
          placeholder="Name"
          value={name()}
          onInput={(e) => setName(e.currentTarget.value)}
          required
          class="outline-1 rounded-md p-2 textfont text-gray-200"
        />
        <input
          type="email"
          placeholder="Email"
          value={email()}
          onInput={(e) => setEmail(e.currentTarget.value)}
          required
          class="outline-1 rounded-md p-2 textfont text-gray-200"
        />
        <textarea
          placeholder="Message"
          value={message()}
          onInput={(e) => setMessage(e.currentTarget.value)}
          rows={4}
          required
          class="outline-1 rounded-md p-2 textfont text-gray-200"
        />
        <button
          type="submit"
          class="bg-red-600 textfont hover:bg-red-700 py-2 rounded-md font-semibold disabled:opacity-50"
          disabled={loading()}
        >
          {loading() ? "Sending..." : "Send Message"}
        </button>
        <p class="mt-2 textfont text-sm">{response()}</p>
      </form>
    </div>
  );
}


// class="outline-1 rounded-md p-2 textfont text-gray-200"