'use client';

import { useCallback, useEffect, useState } from 'react';
import { useAuth, useToast } from '@/hooks';
import { supabase } from '@/lib';
import type { Link } from '@/types';
import { Edit, Trash2, ArrowUpDown, Plus } from 'lucide-react';
import { IconLinkWide } from '@/components/';
import { fallbackLinks } from '@/lib/data';
import { Button, Spinner } from '@/components/ui';
import { getDelayClass, isScheduledLinkVisible } from '@/utils';
import * as HomeActions from '@/components/HomeActions';

function isLinkVisible(link: Link) {
  if (!link.scheduled_at) return true;
  return isScheduledLinkVisible(link.scheduled_at);
}

export function LinkTrees() {
  const [links, setLinks] = useState<Link[]>([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();
  const { toast } = useToast();

  const fetchLinks = useCallback(
    async (options?: { silent?: boolean }) => {
      try {
        if (!options?.silent) setLoading(true);
        const { data, error } = await supabase
          .from('links')
          .select('*')
          .order('order', { ascending: true })
          .order('date', { ascending: false });

        if (error) {
          console.error('Fetch error details:', error);
          throw error;
        }

        if (data && data.length > 0) {
          setLinks(data);
        } else {
          setLinks(fallbackLinks);
        }
      } catch (error) {
        toast.error('Failed to load links from database');
        setLinks(fallbackLinks);
        throw error;
      } finally {
        setLoading(false);
      }
    },
    [toast]
  );

  useEffect(() => {
    void Promise.resolve().then(() => fetchLinks({ silent: true }));
  }, [fetchLinks]);

  return (
    <div className='mt-8 flex w-full flex-col gap-3'>
      {user && (
        <div className='mb-1 flex flex-wrap gap-2'>
          {/* Add Link Button */}
          <HomeActions.AddEdit
            onLinkSaved={fetchLinks}
            trigger={
              <Button variant='default'>
                <Plus /> Add
              </Button>
            }
          />

          {/* Edit Link Button */}
          <HomeActions.AddEdit
            links={links}
            onLinkSaved={fetchLinks}
            trigger={
              <Button variant='secondary'>
                <Edit /> Edit
              </Button>
            }
          />

          {/* Delete Link Button */}
          <HomeActions.Delete
            links={links}
            onLinkDeleted={fetchLinks}
            trigger={
              <Button variant='secondary'>
                <Trash2 /> Delete
              </Button>
            }
          />

          {/* Reorder Links Button */}
          <HomeActions.Reorder
            links={links}
            onLinksReordered={fetchLinks}
            trigger={
              <Button variant='secondary'>
                <ArrowUpDown /> Reorder
              </Button>
            }
          />
        </div>
      )}

      {loading ? (
        <div className='flex min-h-60 items-center justify-center'>
          <Spinner className='size-10' />
        </div>
      ) : (
        (user ? links : links.filter(isLinkVisible)).map((link, index) => {
          const isPendingSchedule = Boolean(
            user && link.scheduled_at && !isScheduledLinkVisible(link.scheduled_at)
          );

          return (
            <IconLinkWide
              key={link.id || link.label}
              iconType={link.iconType}
              label={link.label}
              link={link.link}
              date={link.date}
              price={link.price}
              scheduledAt={isPendingSchedule ? link.scheduled_at : undefined}
              className={`fade-in-from-bottom ${getDelayClass(index)}`}
            />
          );
        })
      )}
    </div>
  );
}
