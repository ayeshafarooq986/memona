import React from "react";

const Contact: React.FC = () => {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen text-center">
      <img
        src="/front.jpg"
        alt="Contact"
        width={150}
        height={150}
        className="mb-6 rounded-full shadow-lg"
      />
      <h1 className="text-4xl font-bold">Contact Us</h1>
      <p className="mt-4 text-lg">Get in touch with us via email or social media.</p>
    </main>
  );
};

export default Contact;
