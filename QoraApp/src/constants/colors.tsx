import { Appearance } from "react-native";

const isDark = Appearance.getColorScheme() === "dark";
export const colors = {
    background: isDark ? "#121212" : "#F5F7FA",
    card: isDark ? "#1E1E1E" : "#FFFFFF",
    text: isDark ? "#FFFFFF" : "#111827",
    subText: isDark ? "#9CA3AF" : "#6B7280",
    border: isDark ? "#2D2D2D" : "#E5E7EB",
    primary: "#2563EB",
    danger: "#DC2626",
  };