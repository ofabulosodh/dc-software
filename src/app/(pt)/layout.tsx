import { Footer } from "@/components/layout/Footer";

export default function PortugueseLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      {children}
      <Footer />
    </>
  );
}
