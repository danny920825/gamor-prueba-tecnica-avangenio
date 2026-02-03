import Categories from "@/components/platform/Categories";
import MainBoard from "@/components/platform/mainboard/MainBoard";

export default function Home() {
  return (
    <div className="page">
      <MainBoard />
      <Categories />
    </div>
  );
}
