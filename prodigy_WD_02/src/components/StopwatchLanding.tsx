import React from 'react';
import Stopwatch from './Stopwatch';
import { Timer, Flag } from 'lucide-react';

const StopwatchLanding: React.FC = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="text-center py-8 md:py-12">
        <div className="flex items-center justify-center gap-3 mb-4">
          <div className="p-3 rounded-xl bg-primary/10">
            <Timer className="h-8 w-8 text-primary" />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-foreground">
            Precision Timer
          </h1>
        </div>
        <p className="text-lg text-secondary-foreground max-w-md mx-auto px-4">
          Track your time with precision. Perfect for workouts, study sessions, and productivity.
        </p>
      </header>

      {/* Main Stopwatch */}
      <main className="px-4 pb-12">
        <Stopwatch />
      </main>

      {/* Features */}
      <section className="max-w-4xl mx-auto px-4 py-12">
        <div className="grid md:grid-cols-3 gap-8">
          <div className="text-center space-y-3">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto">
              <div className="w-6 h-6 bg-primary rounded-full"></div>
            </div>
            <h3 className="font-semibold text-foreground">High Precision</h3>
            <p className="text-sm text-secondary-foreground">
              Accurate timing down to centiseconds for precise measurements.
            </p>
          </div>
          
          <div className="text-center space-y-3">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto">
              <Flag className="w-6 h-6 text-primary" />
            </div>
            <h3 className="font-semibold text-foreground">Lap Tracking</h3>
            <p className="text-sm text-secondary-foreground">
              Record multiple lap times to track intervals and performance.
            </p>
          </div>
          
          <div className="text-center space-y-3">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto">
              <div className="flex gap-1">
                <div className="w-2 h-2 bg-primary rounded-full"></div>
                <div className="w-2 h-2 bg-primary rounded-full"></div>
                <div className="w-2 h-2 bg-primary rounded-full"></div>
              </div>
            </div>
            <h3 className="font-semibold text-foreground">Responsive Design</h3>
            <p className="text-sm text-secondary-foreground">
              Works perfectly on desktop, tablet, and mobile devices.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center py-8 border-t border-border">
        <p className="text-sm text-secondary-foreground">
          Built with precision and care for accurate time tracking.
        </p>
      </footer>
    </div>
  );
};

export default StopwatchLanding;