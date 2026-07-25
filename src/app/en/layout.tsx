import { Footer } from "@/components/layout/Footer";

export default function EnglishLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      {children}
      <Footer locale="en" />
    </>
  );
}
