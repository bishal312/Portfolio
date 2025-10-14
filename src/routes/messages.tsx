import { createSignal, Show, For } from "solid-js";

export default function MessagePage() {
  const [authenticated, setAuthenticated] = createSignal(false);
  const [email, setEmail] = createSignal("");
  const [password, setPassword] = createSignal("");
  const [messages, setMessages] = createSignal<any[]>([]);
  const [loading, setLoading] = createSignal(false);

  const handleLogin = async (e: Event) => {
    e.preventDefault();
    setLoading(true);

    try {
      const authHeader = "Basic " + btoa(`${email()}:${password()}`);
      const res = await fetch("http://localhost:5000/api/messages", {
        headers: { Authorization: authHeader }
      });

      if (!res.ok) {
        alert("Access denied or invalid credentials!");
        setLoading(false);
        return;
      }

      const data = await res.json();
      setMessages(data.messages ?? []);
      setAuthenticated(true);
    } catch (err) {
      console.error(err);
      alert("Server error, try again later.");
    }

    setLoading(false);
  };

  return (
    <main class="min-h-screen bg-gray-900 text-white p-10 flex flex-col items-center">
      <Show when={authenticated()} fallback={
        <form onSubmit={handleLogin} class="bg-gray-800 p-6 rounded-xl textfont shadow-lg flex flex-col gap-4 w-[300px]">
          <h1 class="text-2xl font-bold text-center p-2">Admin Login</h1>
          <input type="email" placeholder="Email" value={email()} onInput={(e) => setEmail(e.currentTarget.value)} required class="p-2 rounded bg-gray-700 border border-gray-600 focus:outline-none" />
          <input type="password" placeholder="Password" value={password()} onInput={(e) => setPassword(e.currentTarget.value)} required class="p-2 rounded bg-gray-700 border border-gray-600 focus:outline-none" />
          <button type="submit" class="bg-emerald-500 hover:bg-emerald-600 py-2 rounded text-white font-semibold">
            Access Messages
          </button>
        </form>
      }>
        <section class="w-full max-w-2xl bg-gray-800 p-6 rounded-xl shadow-xl">
          <h1 class="text-3xl font-bold mb-4 text-center pt-2 textfont">Messages</h1>
          <Show when={!loading()} fallback={<p class="text-white text-center">Loading messages...</p>}>
            <For each={messages()}>
              {(msg) => (
                <div class="border-b border-gray-700 textfont py-3">
                  <p><strong>Name:</strong> {msg.name}</p>
                  <p><strong>Email:</strong> {msg.email}</p>
                  <p><strong>Message:</strong> {msg.message}</p>
                  <p class="text-gray-400 text-sm">{new Date(msg.createdAt).toLocaleString()}</p>
                </div>
              )}
            </For>
          </Show>
        </section>
      </Show>
    </main>
  );
}
