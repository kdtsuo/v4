'use client';
import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { DollarSign, ExternalLink } from 'lucide-react';
import { Text } from '@/components/Text';
import { Spinner } from '@/components/ui/spinner';
import { Alert, AlertDescription } from '@/components/ui/alert';
import type { ClubData, MerchItem } from '@/types';
import { getDelayClass } from '@/utils';
import { ExpandableGridSection } from './ExpandableGridSection';
import { MediaCard } from './MediaCard';
import { Badge } from './ui/badge';
import { Card, CardHeader, CardContent, CardFooter } from './ui/card';
import {
  Dialog,
  DialogContent,
  DialogTrigger,
  DialogClose,
  DialogTitle,
} from './ui/dialog';
import { Button } from './ui/button';

function MerchDetailsDialog({ item }: { item: MerchItem }) {
  const isFree = item.price.toLowerCase().includes('free');

  return (
    <DialogContent
      className='overflow-hidden p-0 sm:max-w-lg flex flex-col max-h-[70vh]
        sm:max-h-[85vh]'
    >
      {/* Visually hidden title for accessibility — Radix requires a DialogTitle */}
      <DialogTitle className='sr-only'>{item.title}</DialogTitle>

      <Card className='border-0 gap-0 py-0 flex flex-col min-h-0 flex-1'>
        <div className='flex-1 min-h-0 overflow-y-auto'>
          <div className='relative w-full'>
            <Image
              src={item.image}
              alt={item.title}
              width={800}
              height={600}
              className='w-full h-auto object-contain'
              sizes='(max-width: 640px) 100vw, 32rem'
            />
            <div className='absolute top-4 left-4 flex gap-1.5'>
              <Badge variant={isFree ? 'green' : 'default'}>{item.price}</Badge>
              {item.preOrder && <Badge variant='secondary'>Pre-order</Badge>}
            </div>
          </div>

          <CardHeader className='py-2 border-b'>
            <Text variant='hd-md'>{item.title}</Text>
          </CardHeader>

          <CardContent className='flex flex-col gap-2 pt-2'>
            <div className='flex flex-col gap-2'>
              <div className='flex items-center text-muted-foreground'>
                <DollarSign className='size-4 shrink-0' />
                <Text as='span' variant='default' size='sm'>
                  {item.price === 'free' ? 'Free' : item.price.split('$')[1]}
                </Text>
              </div>
            </div>
            <div className='border-t py-3'>
              {item.description ? (
                <div
                  className='rubric-description'
                  dangerouslySetInnerHTML={{ __html: item.description }}
                />
              ) : (
                <Text variant='default' size='sm' className='text-muted-foreground'>
                  No description available.
                </Text>
              )}
            </div>
          </CardContent>
        </div>

        <CardFooter
          className='flex flex-col-reverse sm:flex-row flex-wrap justify-end gap-2
            border-t p-4 shrink-0'
        >
          <DialogClose asChild>
            <Button variant='outline' className='w-full sm:w-auto'>
              Close
            </Button>
          </DialogClose>
          <Button asChild className='w-full sm:w-auto'>
            <Link href={item.link} target='_blank' rel='noopener noreferrer'>
              <ExternalLink /> {isFree ? 'Claim on Rubric' : 'Buy on Rubric'}
            </Link>
          </Button>
        </CardFooter>
      </Card>
    </DialogContent>
  );
}

function MerchCard({ item, index }: { item: MerchItem; index: number }) {
  const isFree = item.price.toLowerCase().includes('free');

  return (
    <Dialog>
      <DialogTrigger asChild>
        <MediaCard
          className={`fade-in-from-bottom ${getDelayClass(index)}`}
          title={item.title}
          media={
            <Image
              src={item.image}
              alt=''
              fill
              className='t200e object-cover group-hover:scale-105'
              sizes='(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw'
            />
          }
          badges={
            <>
              <Badge variant={isFree ? 'green' : 'default'}>{item.price}</Badge>
              {item.preOrder && <Badge variant='secondary'>Pre-order</Badge>}
            </>
          }
        />
      </DialogTrigger>

      <MerchDetailsDialog item={item} />
    </Dialog>
  );
}

export function Merchandise() {
  const [merchandise, setMerchandise] = useState<MerchItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchMerchandise() {
      try {
        setLoading(true);
        const response = await fetch('/api/club');
        if (!response.ok) throw new Error('Failed to fetch club data');
        const data: ClubData = await response.json();
        setMerchandise(data.merchandise ?? []);
        setError(null);
      } catch (err) {
        console.error('Error fetching merchandise:', err);
        setError('Failed to load merchandise. Please try again later.');
      } finally {
        setLoading(false);
      }
    }
    fetchMerchandise();
  }, []);

  if (!loading && !error && merchandise.length === 0) return null;

  return (
    <section className='container mx-auto mt-20 px-4'>
      <Text variant='hd-xl' className='mb-6'>
        Merchandise
      </Text>

      {loading && (
        <div className='flex min-h-[240px] items-center justify-center'>
          <Spinner className='w-10 h-10' />
        </div>
      )}

      {!loading && error && (
        <Alert variant='destructive'>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {!loading && !error && (
        <ExpandableGridSection
          items={merchandise}
          renderCard={(item, index) => <MerchCard item={item} index={index} />}
        />
      )}
    </section>
  );
}
