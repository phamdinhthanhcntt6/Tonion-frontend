interface Props {
  label: string;
  className?: string;
}

const Logo = ({ label, className }: Props) => {
  return (
    <div
      className={`relative w-12 h-12 flex items-center justify-center cursor-pointer ${className}`}
    >
      <div className="absolute -top-6 z-10 flex items-center justify-center w-24 h-24 group">
        <div className="absolute inset-0 bg-[#0ABFAC] [clip-path:polygon(50%_0%,100%_25%,100%_75%,50%_100%,0%_75%,0%_25%)] transition-transform group-hover:scale-105" />

        <div className="absolute inset-[3px] bg-white [clip-path:polygon(50%_0%,100%_25%,100%_75%,50%_100%,0%_75%,0%_25%)] flex items-center justify-center transition-transform group-hover:scale-105">
          <span className="text-[#0ABFAC] font-extrabold text-xl tracking-wider">
            {label}
          </span>
        </div>
      </div>
    </div>
  );
};

export default Logo;
