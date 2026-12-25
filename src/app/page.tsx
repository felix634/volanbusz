import Experience from '@/components/home/Experience';
import Gatekeeper from '@/components/home/Gatekeeper';
import Nav from '@/components/home/Nav';
import Hero from '@/components/home/Hero';
import StopsBand from '@/components/home/StopsBand';
import GroupPhoto from '@/components/home/GroupPhoto';
import Crew from '@/components/home/Crew';
import Missions from '@/components/home/Missions';
import Footer from '@/components/home/Footer';
import Countdown from '@/components/xmas/Countdown';
import Snow from '@/components/xmas/Snow';

export default function Home() {
  return (
    <Experience>
      <Snow />
      <Gatekeeper />
      <Nav />
      <main className="relative w-full">
        <Hero />
        <StopsBand />
        <Countdown />
        <GroupPhoto />
        <Crew />
        <Missions />
      </main>
      <Footer />
    </Experience>
  );
}
