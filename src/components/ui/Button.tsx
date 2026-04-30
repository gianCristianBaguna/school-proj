type ButtonProps = {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "outline";
  onClick?: () => void;
};

export default function Button({
  children,
  variant = "primary",
  onClick,
}: ButtonProps) {
  const base =
    "px-5 py-2 rounded-lg font-medium transition duration-300";

  const styles = {
    primary:
      "bg-gradient-to-r from-blue-500 to-purple-600 hover:opacity-90",
    secondary: "bg-gray-700 hover:bg-gray-600",
    outline: "border border-gray-500 hover:bg-gray-800",
  };

  return (
    <button onClick={onClick} className={`${base} ${styles[variant]}`}>
      {children}
    </button>
  );
}