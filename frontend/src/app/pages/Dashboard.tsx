import { Sidebar } from "../components/Sidebar";
import { Header } from "../components/Header";
import { ChartCard } from "../components/ChartCard";
import { userAccessData, userSignupData } from "../data/mockData";

export function Dashboard() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar />
      <Header title="ダッシュボード" />

      <main className="ml-64 pt-16">
        <div className="p-8">
          <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
            <ChartCard title="ユーザーアクセス" data={userAccessData} />
            <ChartCard title="ユーザー登録数" data={userSignupData} />
          </div>
        </div>
      </main>
    </div>
  );
}
