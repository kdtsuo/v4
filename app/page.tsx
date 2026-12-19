import {
  Discover,
  LinkTrees,
  Events,
  Merchandise,
  OrbitPhoto,
  PageTitle,
} from '@/components/';

export default function Home() {
  return (
    <div
      id='top'
      className='animate-fade-in y2k-sky overflow-x-clip pt-24 pb-16 md:pt-28'
    >
      <section
        className='container mx-auto grid grid-cols-1 items-start gap-8 px-4
          lg:grid-cols-2 lg:gap-12'
      >
        <div>
          <PageTitle
            title={
              <>
                All things <span className='whitespace-nowrap'>K-pop</span> at UBCO
              </>
            }
            description='Dance classes, events, performances and meetups for all K‑pop fans.'
          />
          <LinkTrees />
        </div>
        <OrbitPhoto
          src='/assets/img/stock/showcase.jpeg'
          alt='KDT dancers on stage at the K-Fest showcase, arms raised'
        />
      </section>
      <Events />
      <Merchandise />
      <Discover />
    </div>
  );
}
