import React, { useEffect, useState } from 'react';
import { io, Socket } from 'socket.io-client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { MapPin } from 'lucide-react';

interface LiveTrackingMapProps {
  jobId: string;
  isWorker: boolean; // true if this user is sharing location, false if viewing
}

export const LiveTrackingMap: React.FC<LiveTrackingMapProps> = ({ jobId, isWorker }) => {
  const [socket, setSocket] = useState<Socket | null>(null);
  const [location, setLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Connect to the backend socket
    const newSocket = io(import.meta.env.VITE_API_URL || 'http://localhost:5000');
    setSocket(newSocket);

    if (!isWorker) {
      // Employer side: subscribe to location updates
      newSocket.emit('location:subscribe', jobId);
      newSocket.on('location:updated', (data: { lat: number; lng: number }) => {
        setLocation({ lat: data.lat, lng: data.lng });
      });
    }

    return () => {
      newSocket.disconnect();
    };
  }, [jobId, isWorker]);

  useEffect(() => {
    if (isWorker && socket) {
      // Worker side: track geolocation and emit
      if (!navigator.geolocation) {
        setError('Geolocation is not supported by your browser');
        return;
      }

      const watchId = navigator.geolocation.watchPosition(
        (position) => {
          const lat = position.coords.latitude;
          const lng = position.coords.longitude;
          setLocation({ lat, lng });
          socket.emit('location:update', { jobId, lat, lng });
        },
        (err) => {
          setError(err.message);
        },
        { enableHighAccuracy: true, maximumAge: 10000, timeout: 5000 }
      );

      return () => {
        navigator.geolocation.clearWatch(watchId);
      };
    }
  }, [isWorker, socket, jobId]);

  return (
    <Card className="border border-slate-200 dark:border-slate-800 shadow-sm mt-6">
      <CardHeader className="bg-slate-50 dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800 rounded-t-xl">
        <CardTitle className="text-lg flex items-center gap-2">
          <MapPin className="w-5 h-5 text-green-600" /> 
          Live Location Tracking
        </CardTitle>
      </CardHeader>
      <CardContent className="p-6 text-center bg-white dark:bg-slate-950">
        {error ? (
          <p className="text-red-500 text-sm font-medium">{error}</p>
        ) : location ? (
          <div className="space-y-4">
            <div className="inline-flex items-center justify-center p-4 bg-green-50 dark:bg-green-900/10 rounded-full mb-2">
              <div className="w-4 h-4 bg-green-500 rounded-full animate-ping absolute"></div>
              <div className="w-4 h-4 bg-green-600 rounded-full relative z-10"></div>
            </div>
            <p className="text-slate-700 dark:text-slate-300 font-medium">
              {isWorker ? "Broadcasting your live location..." : "Worker's live location:"}
            </p>
            <p className="text-sm text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-slate-900 px-4 py-2 rounded-lg inline-block border border-slate-100 dark:border-slate-800">
              Latitude: {location.lat.toFixed(6)} <br />
              Longitude: {location.lng.toFixed(6)}
            </p>
            {!isWorker && (
              <div className="mt-4">
                <a 
                  href={`https://www.google.com/maps?q=${location.lat},${location.lng}`} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-green-600 hover:text-green-700 font-semibold hover:underline text-sm"
                >
                  Open in Google Maps &rarr;
                </a>
              </div>
            )}
          </div>
        ) : (
          <div className="py-8 flex flex-col items-center justify-center">
             <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-600 mb-4"></div>
             <p className="text-slate-500">
               {isWorker ? "Acquiring your location..." : "Waiting for worker to share location..."}
             </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
};
