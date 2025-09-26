import NotificationCenter from '@/components/notifications/NotificationCard';
import Head from 'next/head';
import Sidebar from '@/components/Sidebar';
const NotificationsPage = () => {
  return (
    <div className=" top-0">
      <Sidebar />
      <Head>
        <title>Kanban Notification Center</title>
        <meta name="description" content="Kanban board notification center" />
      </Head>
      <NotificationCenter />
    </div>
  );
};

export default NotificationsPage;
