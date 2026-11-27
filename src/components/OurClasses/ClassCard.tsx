interface ClassCardProps {
  title: string;
  image: string;
  description?: string;
}

function ClassCard({ title, image, description }: ClassCardProps) {
  return (
    <div className="relative mx-auto h-95 w-full max-w-112.5 cursor-pointer px-4 sm:px-0">
      <div className="bg-primary-500 animate mobile-show-overlay absolute z-20 flex h-full w-full flex-col items-center justify-center px-5 text-center text-white opacity-0 focus-within:opacity-90 hover:opacity-90">
        <p className="text-2xl font-semibold">{title}</p>
        {description && <p className="mt-5 text-sm">{description}</p>}
      </div>
      <img
        src={image}
        alt={title}
        className="h-full w-full object-cover object-center rounded-md shadow-md"
      />
    </div>
  );
}

export default ClassCard;
