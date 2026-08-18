import Anotamy from "@/components/Home/Anotamy";
import Header from "@/components/Home/Header";
import Overview from "@/components/Home/Overview";
import Specialists from "@/components/Home/Specialists";

export default function Home() {
  return (
    <>
      <div className="bg-blue-200/20">
        <Header />
        <Overview />
        <Specialists />
        <Anotamy />
      </div>
    </>
  );
}
