import { useState } from "react";
import GalleryCard from "./GalleryCard";
import { galleryItems } from "./galleryData";

const filters = [
  "All",
  "Luxury Events",
  "Weddings",
  "Corporate",
  "DJ Nights",
  "Celebrations",
];

const Gallery = () => {
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredItems =
    activeFilter === "All"
      ? galleryItems
      : galleryItems.filter(
          (item) => item.category === activeFilter
        );

  return (
    <section className="bg-black py-20 text-white">
      <div className="mx-auto max-w-7xl px-4">
        
        {/* Heading */}
        <h2 className="text-center font-serif text-4xl text-yellow-400">
          Our Gallery
        </h2>

        {/* Sub text */}
        <p className="mx-auto mt-4 max-w-2xl text-center text-sm text-gray-300">
          A visual journey through the extraordinary events we've crafted
          with royal elegance and precision.
        </p>

        {/* Filter Buttons */}
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`rounded-full px-6 py-2 text-sm font-medium transition-all
                ${
                  activeFilter === filter
                    ? "bg-yellow-400 text-black"
                    : "border border-yellow-400/40 text-white hover:bg-yellow-400 hover:text-black"
                }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item) => (
            <GalleryCard
              key={item.id}
              image={item.image}
              title={item.title}
              category={item.category}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
