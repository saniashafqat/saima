// app/page.jsx

const Home = () => {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen p-8 bg-red-50">
      <div className="text-center">
        <img
          src="/restaurant.jpg"
          alt="Restaurant Front"
          className="w-full max-w-2xl rounded-lg shadow-lg mx-auto"
        />
        <h1 className="text-4xl font-bold mt-6 text-red-800">Welcome to Our Restaurant</h1>
        <p className="mt-2 text-gray-700">
          Serving delicious food with love and tradition.
        </p>
      </div>
    </main>
  );
};

export default Home;
