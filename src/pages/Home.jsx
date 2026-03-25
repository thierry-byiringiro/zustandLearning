import { Link } from "react-router-dom";

const stats = [
  { title: "Active Users", value: "1,256", icon: "👤", description: "People with active profiles" },
  { title: "Published Posts", value: "643", icon: "📝", description: "Posts available in feed" },
  { title: "Pending Actions", value: "21", icon: "⏳", description: "Open tasks for review" },
];

const features = [
  {
    title: "Fast Lookup",
    description: "Search and view users quickly using direct routes and IDs.",
    key: "🧭",
  },
  {
    title: "Latest Posts",
    description: "See the fresh content stream and individual detail pages.",
    key: "🚀",
  },
  {
    title: "User Management",
    description: "Edit users in the store using your existing zustand setup.",
    key: "⚙️",
  },
];

function Home() {
  return (
    <div className="space-y-8">
      <section className="p-8 bg-white rounded-xl shadow-sm">
        <h1 className="text-3xl font-bold text-gray-900 mb-3">Welcome to the Dashboard</h1>
        <p className="text-gray-600 max-w-2xl">
          Start from here to manage users and browse posts. Use the top menu to navigate quickly and find details by id.
        </p>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {stats.map((item) => (
          <article key={item.title} className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
            <div className="text-2xl mb-3">{item.icon}</div>
            <p className="text-xs uppercase tracking-wide text-gray-500">{item.title}</p>
            <h2 className="text-3xl font-bold text-gray-900">{item.value}</h2>
            <p className="text-sm text-gray-500 mt-2">{item.description}</p>
          </article>
        ))}
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {features.map((feature) => (
          <div key={feature.title} className="rounded-xl border border-gray-200 bg-white p-6 hover:border-blue-400 transition-colors">
            <div className="text-3xl mb-3">{feature.key}</div>
            <h3 className="text-xl font-semibold text-gray-900">{feature.title}</h3>
            <p className="text-gray-600 mt-2">{feature.description}</p>
          </div>
        ))}
      </section>

      <section className="bg-white rounded-xl shadow-sm p-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Start exploring</h2>
        <div className="flex flex-col sm:flex-row gap-3">
          <Link
            to="/users"
            className="inline-flex items-center justify-center px-5 py-3 bg-blue-600 text-white rounded-md font-medium hover:bg-blue-700 transition-colors"
          >
            Go to Users
          </Link>
          <Link
            to="/posts"
            className="inline-flex items-center justify-center px-5 py-3 border border-blue-600 text-blue-600 rounded-md font-medium hover:bg-blue-50 transition-colors"
          >
            Go to Posts
          </Link>
        </div>
      </section>
    </div>
  );
}

export default Home;