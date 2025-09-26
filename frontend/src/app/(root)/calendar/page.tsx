'use client ';
import type { NextPage } from 'next';
import Head from 'next/head';
import KanbanCalendar from '@/components/calendars/kanbancalendar';

const Home: NextPage = () => {
  return (
    <>
      <Head>
        <title>Kanban Calendar Task Manager</title>
        <meta name="description" content="Kanban Calendar Task Manager" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <KanbanCalendar />
    </>
  );
};

export default Home;
