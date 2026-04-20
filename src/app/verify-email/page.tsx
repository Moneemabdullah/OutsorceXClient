'use client';

import { useState, use } from 'react';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Loader2 } from 'lucide-react';
import apiClient from '@/lib/axios';

export default function VerifyEmailPage({ searchParams }: { searchParams: Promise<{ token?: string }> }) {
  const params = use(searchParams);
  const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading');
  const [errorMsg, setErrorMsg] = useState<string>('Verifying...');

  useState(() => {
    const verifyEmail = async () => {
      if (!params.token) {
        setStatus('error');
        setErrorMsg('Invalid verification token');
        return;
      }
      try {
        await apiClient.post('/auth/verify-email', { token: params.token });
        setStatus('success');
        setErrorMsg('');
      } catch (err: any) {
        setStatus('error');
        setErrorMsg(err.response?.data?.message || 'Verification failed');
      }
    };
    verifyEmail();
  });

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <Card className="w-full max-w-md">
        <CardHeader className="space-y-1 text-center">
          <CardTitle className="text-2xl font-bold">Email Verification</CardTitle>
        </CardHeader>
        <CardContent>
          {status === 'loading' && (
            <div className="flex items-center justify-center py-8">
              <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
            </div>
          )}
          {status === 'success' && (
            <div className="text-center">
              <p className="text-green-600 mb-4">Email verified successfully!</p>
              <Link href="/login">
                <Button>Go to Login</Button>
              </Link>
            </div>
          )}
          {status === 'error' && (
            <div className="text-center">
              <p className="text-red-600 mb-4">{errorMsg}</p>
              <Link href="/login">
                <Button variant="outline">Back to Login</Button>
              </Link>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}