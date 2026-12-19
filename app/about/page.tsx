import { Activities, PhotoHero } from '@/components/';

export default function About() {
  return (
    <div id='top' className='animate-fade-in'>
      <PhotoHero
        image='/assets/img/stock/teamphoto.jpeg'
        alt='KDT members posing together on stage'
        title='What is KDT?'
        description='KDT is the K-Pop Dance Team at UBCO. We dance, choreograph and perform together to share Korean pop culture and have fun.'
      />
      <Activities />
    </div>
  );
}
