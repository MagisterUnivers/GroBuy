import { Header } from "@/components/Header/Header";
import { ParentWrapper } from "@/components/Wrappers/ParentWrapper";

export const generateMetadata = async (): Promise<MetadataResultTitle> => {
  return {
    title: "GB - Main Page",
    openGraph: {
      title: "GB - Main Page",
    },
  };
};

const Page = async (): Promise<React.ReactNode> => {
  // if we fetch - do here
  return (
    <>
      <header>
        <Header />
      </header>
      <main className="relative">
        <ParentWrapper />
      </main>
      <footer className="hidden" />
    </>
  );
};

export default Page;
