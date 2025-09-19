// Home page with slight changes
export default function HomePage() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-blue-100 text-center">
      {/* Image - rounded-lg */}
      <img
        src="/ansa.jpg"
        alt="Home"
        width={160}
        height={160}
        className="rounded-lg shadow-md border-4 border-blue-400 mb-6"
      />

      <h1 className="text-4xl font-bold text-blue-800">Home Page</h1>
      <p className="mt-4 text-lg text-gray-700 max-w-md leading-relaxed">
        Welcome to the homepage of our Next.js project.  
        It is styled with TailwindCSS and built using TypeScript.  
        This is a simple starting point for a clean web app.
      </p>
    </main>
  );
}

