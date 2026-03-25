import Link from "next/link";

const Menu = () => {
  const menus = [
    { key: "music", href: "/music", label: "Music" },
    { key: "video", href: "/video", label: "Video" },
    { key: "logo", href: "/", label: "LOGO" },
    { key: "marketplace", href: "/marketplace", label: "Marketplace" },
    { key: "voting", href: "/voting", label: "Voting" },
  ];

  return (
    <div className="bg-[#f6f7f6] flex justify-around items-center px-2 relative shadow-sm">
      {menus.map((item: { key: string; label: string; href: string }) => (
        <div key={item.key} className="flex items-center justify-center">
          {item.key === "logo" ? (
            <div className="relative w-12 h-12 flex items-center justify-center">
              <Link
                href={item.href}
                className="absolute -top-6 z-10 flex items-center justify-center w-24 h-24 group"
              >
                <div className="absolute inset-0 bg-[#0ABFAC] [clip-path:polygon(50%_0%,100%_25%,100%_75%,50%_100%,0%_75%,0%_25%)] transition-transform group-hover:scale-105"></div>

                <div className="absolute inset-[3px] bg-white [clip-path:polygon(50%_0%,100%_25%,100%_75%,50%_100%,0%_75%,0%_25%)] flex items-center justify-center transition-transform group-hover:scale-105">
                  <span className="text-[#0ABFAC] font-extrabold text-xl tracking-wider">
                    {item.label}
                  </span>
                </div>
              </Link>
            </div>
          ) : (
            <Link
              href={item.href}
              className="font-bold text-xl text-[#A1ABB2] hover:text-[#0ABFAC] transition-colors"
            >
              {item.label}
            </Link>
          )}
        </div>
      ))}
    </div>
  );
};

export default Menu;
