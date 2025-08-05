import "./dashboard.css";

interface DashboardProps {
  children: React.ReactNode;
}

const Dashboard = ({ children }: DashboardProps) => {
  return <section>{children}</section>;
};

export default Dashboard;
