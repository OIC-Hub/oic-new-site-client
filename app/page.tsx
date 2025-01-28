import Image from "next/image";
import NavBar from "./components/layouts/navbar";
import Head from "next/head";
export default function Home() {
  return (
    <main>
      <Head>
        <link rel="icon" href="/favicon/favicon.ico" />
      </Head>
      <NavBar />
      Home Page
      </main>
  );
}
