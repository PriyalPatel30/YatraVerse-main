// src/components/Badge.jsx

// export const Badge = ({ children, className = "" }) => {
//   return (
//     <span className={`inline-block text-xs font-semibold px-3 py-1 rounded-full ${className}`}>
//       {children}
//     </span>
//   );
// };

// export default Badge;
export const Badge = ({ children, className = "", variant = "solid" }) => {
  const variantClass = {
    solid: "bg-blue-100 text-blue-800",
    outline: "border border-blue-500 text-blue-500",
    ghost: "text-blue-600",
  }[variant] || "";

  return (
    <span
      className={`inline-block text-xs font-semibold px-3 py-1 rounded-full ${variantClass} ${className}`}
    >
      {children}
    </span>
  );
};

export default Badge;

