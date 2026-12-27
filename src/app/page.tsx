import { AuthenticitySplit } from '@/components/home/AuthenticitySplit';
import { GoalDiscovery } from '@/components/home/GoalDiscovery';
import { HeroLab } from '@/components/home/HeroLab';
import { ProtocolTimeline24h } from '@/components/home/ProtocolTimeline24h';
import { StackTeaser } from '@/components/home/StackTeaser';

export default function HomePage() {
  return (
    <>
      <HeroLab />
      <ProtocolTimeline24h />
      <GoalDiscovery />
      <AuthenticitySplit />
      <StackTeaser />
    </>
  );
}
