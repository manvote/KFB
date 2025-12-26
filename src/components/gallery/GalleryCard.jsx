const GalleryCard = ({ image, title, category }) => {
  return (
    <div className="group relative overflow-hidden rounded-2xl border border-yellow-500/20">
      
      {/* Image */}
      <img
        src={image}
        alt={title}
        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/60 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

      {/* Text */}
      <div className="absolute bottom-6 left-6 z-10 opacity-0 transition-all duration-300 group-hover:opacity-100">
        <h3 className="text-xl font-serif text-white">
          {title}
        </h3>
        <p className="mt-1 text-sm font-medium text-yellow-400">
          {category}
        </p>
      </div>
    </div>
  );
};

export default GalleryCard;
