const points = [
  {
    title: "Experienced Writers",
    desc: "Highly qualified professionals with subject expertise.",
  },
  {
    title: "Plagiarism-Free Work",
    desc: "100% original content with plagiarism checks.",
  },
  {
    title: "On-Time Delivery",
    desc: "We strictly follow deadlines, no exceptions.",
  },
  {
    title: "24/7 Support",
    desc: "Our support team is always available for you.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        
        {/* Left */}
        <div>
          <h2 className="text-3xl font-bold">
            Why Choose Writeright?
          </h2>
          <p className="mt-4 text-gray-600">
            We focus on quality, reliability, and customer satisfaction.
          </p>

          <div className="mt-8 space-y-5">
            {points.map((item, index) => (
              <div key={index} className="flex gap-4">
                <div className="w-3 h-3 mt-2 bg-indigo-600 rounded-full"></div>
                <div>
                  <h4 className="font-semibold">{item.title}</h4>
                  <p className="text-sm text-gray-600">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right (image placeholder) */}
        <div className="hidden md:block">
          <div className="w-full h-80 bg-indigo-100 rounded-2xl"></div>
        </div>
      </div>
    </section>
  );
}
