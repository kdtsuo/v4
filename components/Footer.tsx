import { Button } from '@/components/ui/button';
import { SocialLinks } from '@/lib/data';
import Image from 'next/image';
import { ChevronRight } from 'lucide-react';
import { Text } from '@/components/Text';
import { getDelayClass } from '@/utils';

export function Footer() {
  return (
    <footer className='border-t py-10'>
      <div className='container mx-auto px-4'>
        <div className='flex justify-center items-center flex-col gap-4'>
          {/* Right: social links */}
          <div className='flex items-center md:justify-end flex-col md:flex-row gap-3
            flex-1'>
            {SocialLinks.map((link, index) => (
              <Button
                key={link.href}
                variant='link'
                size='sm'
                asChild
                className={`fade-in-from-bottom ${getDelayClass(index)} px-0
                text-foreground max-md:h-10`}
              >
                <a
                  href={link.href}
                  target='_blank'
                  rel='noopener noreferrer'
                  className='flex items-center gap-1.5'
                >
                  <Image
                    src={link.icon}
                    alt=''
                    width={16}
                    height={16}
                    className='size-4 not-dark:invert-100 dark:invert-0'
                  />
                  {link.title}
                </a>
              </Button>
            ))}
          </div>
          {/* Left: copyright, built by, photo credit */}
          <div className='flex flex-col gap-3 flex-1'>
            <Text variant='muted' size='sm'>
              &copy; est. 2023-{new Date().getFullYear()} KDT (&quot;KPop Dance
              Team&quot;)
            </Text>
            <div
              className='flex items-center justify-center gap-2 text-sm
                text-muted-foreground'
            >
              <Text variant='muted' size='sm'>
                built by
              </Text>
              <a
                href='https://web8th.com'
                target='_blank'
                rel='noreferrer'
                className='py-2'
              >
                <Image
                  src='/8th_svg.svg'
                  alt='Web8th'
                  width={48}
                  height={30}
                  className='not-dark:invert-100'
                />
              </a>
              <ChevronRight className='text-muted-foreground size-4' />
              <a
                href='https://rinm.dev'
                target='_blank'
                rel='noreferrer'
                className='py-2'
              >
                <Image
                  src='/assets/img/rmlogo.png'
                  alt='Rin Meng'
                  width={48}
                  height={27}
                  className='not-dark:invert-100'
                />
              </a>
            </div>
            <Text variant='muted' size='sm'>
              All photos provided by{' '}
              <a
                className='underline hover:opacity-70 transition-opacity'
                href='https://www.tsengphoto.ca/'
                target='_blank'
                rel='noreferrer'
              >
                Tseng Photography
              </a>
              .
            </Text>
          </div>
        </div>
      </div>
    </footer>
  );
}
