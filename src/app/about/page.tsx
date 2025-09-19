// About page using arrow function
const About = () => {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center bg-green-100 text-center">
      {/* Image - rounded-2xl */}
      <img
        src="/ansa.jpg"
        alt="About"
        width={160}
        height={160}
        className="rounded-2xl shadow-lg border-2 border-green-500 mb-6"
      />

      <h2 className="text-3xl font-semibold text-green-700">About Us</h2>
      <p className="mt-4 text-gray-600 text-base max-w-lg leading-loose">
        This page tells you about our work and mission.  
        We focus on building projects with modern tools.  
        Every step is about growth and improvement.
      </p>
    </section>
  );
};

export default About;
