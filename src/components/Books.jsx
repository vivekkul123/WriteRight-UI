export default function Books() {
  return (
    <section className="py-24 bg-gray-100 text-center">
      <h2 className="text-3xl font-bold">
        Curriculum Books for Schools
      </h2>

      <div className="mt-14 flex justify-center gap-8 flex-wrap">
        {["book1","book2"].map((b) => (
          <div key={b} className="w-64 bg-white shadow-lg rounded-xl">
            <img src={`/images/books/${b}.jpg`} className="h-44 w-full object-cover" />
            <h3 className="py-4 font-semibold">
              Handwriting Curriculum
            </h3>
          </div>
        ))}
      </div>
    </section>
  );
}
