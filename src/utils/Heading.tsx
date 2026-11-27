interface HeadingProps {
  children: React.ReactNode;
}

function Heading({ children }: HeadingProps) {
  return (
    <h2 className="basis-3/5 font-montserrat text-3xl font-bold">{children}</h2>
  );
}

export default Heading;
