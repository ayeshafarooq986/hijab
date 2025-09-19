import React from "react";

// Contact page with simple layout
export default function Contact() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-yellow-100 text-center">
      {/* Image - circle */}
      <img
        src="/ansa.jpg"
        alt="Contact"
        width={160}
        height={160}
        className="rounded-full shadow-xl border-4 border-yellow-400 mb-6"
      />

      <h1 className="text-3xl font-bold text-yellow-700">Contact Us</h1>
      <p className="mt-4 text-gray-800 text-md max-w-md leading-relaxed">
        If you have feedback, questions, or suggestions, let us know.  
        We love to hear from people and improve our work together.
      </p>
    </div>
  );
}
