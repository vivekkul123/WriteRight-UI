const reviews = [
  {
    name: "Amit Sharma",
    role: "MBA Student",
    feedback:
      "Writeright helped me with my SOP. Very professional and timely service.",
  },
  {
    name: "Neha Verma",
    role: "PhD Scholar",
    feedback:
      "Excellent research quality and plagiarism-free content.",
  },
  {
    name: "Rahul Jain",
    role: "Job Seeker",
    feedback:
      "My resume got shortlisted after their expert rewrite.",
  },
];

export default function Testimonials() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center">
          What Our Clients Say
        </h2>

        <div className="mt-12 grid md:grid-cols-3 gap-8">
          {reviews.map((item, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition"
            >
              <p className="text-gray-600 text-sm">
                “{item.feedback}”
              </p>

              <div className="mt-6">
                <h4 className="font-semibold">{item.name}</h4>
                <span className="text-xs text-gray-500">
                  {item.role}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
