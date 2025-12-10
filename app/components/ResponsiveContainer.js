export default function ResponsiveContainer({ children }) {
  return (
    <div
      className="
        max-w-7xl mx-auto 
        px-4            /* Mobile */
        sm:px-6         /* Small tablets */
        md:px-10        /* Tablets */
        lg:px-16        /* Laptops */
        xl:px-24        /* Large desktops */
        w-full
      "
    >
      {children}
    </div>
  );
}
