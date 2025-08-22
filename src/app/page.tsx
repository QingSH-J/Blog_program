import Image from "next/image";
import CommitCard from "../../components/homeui/commitcard";
export default function Home() {
  return (
  <div className="flex w-full h-screen bg-red-100">
      <div className="flex flex-col w-1/2 h-screen bg-red-200  items-center">
          <h1 className="text-lg font-serif font-bold pt-20">
              Welcome to QsyRead
          </h1>
          <div className="flex flex-col pt-10">
              <CommitCard />
          </div>
    </div>
  </div>
  );
}
