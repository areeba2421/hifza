const AboutPage = () => {
  return (
    <div className="text-center">
      <img
        src="new.jpg"
        alt="About"
        className="mx-auto rounded-full shadow-lg mb-6"
      />
      <h2 className="text-3xl font-bold">About Us</h2>
      <p className="text-gray-600 mt-2">
        We are learning Next.js 15 with TailwindCSS. This is the About page.
      </p>
    </div>
  );
};

export default AboutPage;