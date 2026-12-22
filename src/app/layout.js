import "./globals.css";

export const metadata = {
  title: "Jesse Munene | Mr. 50K for Westlands 2027",
  description:
    "Jesse Munene’s Mr. 50K campaign for 50,000 votes across the five wards of Westlands Constituency in the 2027 General Election.",
  icons: {
    icon: "/jesse-munene-portrait.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
