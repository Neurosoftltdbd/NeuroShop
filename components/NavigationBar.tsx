import Link from "next/link";

export default function NavigationBar() {
        
  const navigationItems = [
    {
      name: "Home",
      href: "/",
    },
    {
      name: "Products",
      href: "/products",
    },
    {
      name: "Services",
      href: "/services",
    },
    {
      name: "About",
      href: "/about",
    },
    {
      name: "Contact",
      href: "/contact",
    },
  ];
  return (
    <nav className="w-full space-x-8 py-4 shadow-md bg-linear-to-r from-green-400 to-blue-500 dark:from-gray-800 dark:to-gray-900">
      <div className="flex justify-between items-center w-full max-w-7xl mx-auto">
        <h2 className="text-2xl font-bold">
          <Link href="/">NeuroShop</Link>
        </h2>
        <ul className="flex gap-3 list-none">
          {navigationItems.map((item) => (
            <li key={item.name} className={`text-white hover:font-bold transition-all ease-in-out duration-300 cursor-pointer`}>
              <Link href={item.href}>{item.name}</Link>
            </li>
          ))}
        </ul>
        <div>
          <button className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 cursor-pointer">
            <Link href="/login">Login</Link>
          </button>
        </div>
      </div>
    </nav>
  );
}
