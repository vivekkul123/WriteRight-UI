export default function Blogs() {
  return (
    <section className="py-24 bg-gray-100 text-center">
      <h2 className="text-3xl font-semibold leading-snug mb-4">Latest Blogs & Articles</h2>

      <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-8 px-10">
        {[1,2,3].map((i) => (
          <div
            key={i}
            className="bg-white rounded-xl shadow-lg overflow-hidden hover:-translate-y-2 transition"
          >
            <img src={`/images/blogs/blog${i}.jpg`} className="h-52 w-full object-cover" />
            <div className="p-5 text-left">
              <h3 className="font-semibold text-lg mb-2">
                Handwriting Tips for Students
              </h3>
              <p className="text-16 text-gray-600">
                Learn how handwriting improves memory and learning.
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
