import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Home, ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <div className='min-h-screen flex items-center justify-center bg-gray-50 px-4'>
      <div className='text-center'>
        <h1 className='text-6xl font-bold text-gray-900'>404</h1>
        <h2 className='text-xl font-semibold mt-4'>Page Not Found</h2>
        <p className='text-gray-600 mt-2'>The page you are looking for does not exist.</p>
        <div className='flex gap-4 justify-center mt-6'>
          <Link href='/'>
            <Button>
              <Home className='h-4 w-4 mr-2' />Go Home
            </Button>
          </Link>
          <Link href='javascript:history.back()'>
            <Button variant='outline'>
              <ArrowLeft className='h-4 w-4 mr-2' />Go Back
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
