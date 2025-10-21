import React, { useState } from 'react';
import { BackgroundBeams } from '@/components/ui/background-beams';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';

const WaitlistSection: React.FC = () => {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email || !email.includes('@')) {
      toast({
        title: "Invalid email",
        description: "Please enter a valid email address.",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      toast({
        title: "You're on the list!",
        description: "We'll notify you when we launch.",
      });
      setEmail('');
      setIsSubmitting(false);
    }, 1000);
  };

  return (
    <section id="waitlist" className="min-h-screen relative flex items-center justify-center px-6 py-20 overflow-hidden font-rational" style={{ backgroundColor: '#f4e2ed' }}>
      <BackgroundBeams />
      
      <div className="max-w-4xl mx-auto text-center relative z-10">
        <h2 className="text-5xl md:text-7xl font-black text-cow-dark mb-6 leading-tight">
          Join the Waitlist
        </h2>
        
        <p className="text-lg md:text-xl text-cow-dark/80 max-w-2xl mx-auto mb-12">
          Be among the first to experience the future of apprenticeship matching. 
          Swipe your way to your dream Lehrstelle and get notified when we launch.
        </p>
        
        <form onSubmit={handleSubmit} className="max-w-md mx-auto">
          <div className="flex flex-col sm:flex-row gap-4">
            <Input
              type="email"
              placeholder="your.email@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 h-12 bg-white/10 border-cow-dark/30 text-cow-dark placeholder:text-cow-dark/60 focus:border-cow-blue focus:ring-cow-blue"
              disabled={isSubmitting}
            />
            <Button
              type="submit"
              disabled={isSubmitting}
              className="h-12 px-8 font-bold text-lg"
              style={{ backgroundColor: '#d49ce9', color: '#42076d' }}
            >
              {isSubmitting ? 'Joining...' : 'Join Waitlist'}
            </Button>
          </div>
        </form>
        
        <p className="text-sm text-cow-dark/60 mt-6">
          No spam, ever. We respect your inbox.
        </p>
      </div>
    </section>
  );
};

export default WaitlistSection;
