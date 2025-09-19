import React from "react";

const Home: React.FC = () => {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen text-center">
      <img
        src="/front.jpg"
        alt="Home"
        width={150}
        height={150}
        className="mb-6 rounded-full shadow-lg"
      />
      <h1 className="text-4xl font-bold">Welcome to My Website</h1>
      <p className="mt-4 text-lg">This is the home page of our simple Next.js app.</p>
    </main>
  );
};

export default Home;
