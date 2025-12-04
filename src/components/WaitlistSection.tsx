import React, { useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { BackgroundBeams } from '@/components/ui/background-beams';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { z } from 'zod';

const emailSchema = z.string()
  .trim()
  .email({ message: "Please enter a valid email address" })
  .min(1, { message: "Email cannot be empty" })
  .max(255, { message: "Email is too long" });

const WaitlistSection: React.FC = () => {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate email with Zod
    const validationResult = emailSchema.safeParse(email);
    if (!validationResult.success) {
      toast({
        title: "Invalid email",
        description: validationResult.error.errors[0].message,
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);
    const normalizedEmail = email.trim().toLowerCase();
    
    try {
      console.log('Submitting email to Brevo:', normalizedEmail);
      
      const response = await fetch('https://api.brevo.com/v3/contacts', {
        method: 'POST',
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json',
          'api-key': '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'
        },
        body: JSON.stringify({
          email: normalizedEmail,
          listIds: [3],
          updateEnabled: false
        })
      });

      if (response.status === 201) {
        // Success
        toast({
          title: "You're on the list!",
          description: "We'll notify you when we launch.",
        });
        setEmail('');
        console.log('Successfully added to Brevo waitlist');
      } else if (response.status === 400) {
        // Duplicate email or validation error
        const errorData = await response.json();
        const isDuplicate = errorData.code === 'duplicate_parameter' ||
                           errorData.message?.toLowerCase().includes('duplicate') || 
                           errorData.message?.toLowerCase().includes('already exists') ||
                           errorData.message?.toLowerCase().includes('already associated');
        
        toast({
          title: isDuplicate ? "Already on the list!" : "Invalid email",
          description: isDuplicate 
            ? "You're already on our waitlist! We'll notify you soon." 
            : "Please check your email address and try again.",
          variant: isDuplicate ? "default" : "destructive",
        });
      } else if (response.status === 401) {
        // Invalid API key
        toast({
          title: "Configuration error",
          description: "Please contact support.",
          variant: "destructive",
        });
        console.error('Brevo API authentication failed');
      } else if (response.status === 429) {
        // Rate limit
        toast({
          title: "Too many requests",
          description: "Please try again in a few minutes.",
          variant: "destructive",
        });
      } else {
        // Other errors
        const errorData = await response.json().catch(() => ({}));
        toast({
          title: "Something went wrong",
          description: errorData.message || "Please try again later.",
          variant: "destructive",
        });
        console.error('Brevo API error:', response.status, errorData);
      }
    } catch (error) {
      // Network errors
      console.error('Network error:', error);
      toast({
        title: "Network error",
        description: "Unable to connect. Please check your internet connection.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const { scrollYProgress } = useScroll();
  const decorY1 = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const decorY2 = useTransform(scrollYProgress, [0, 1], [0, 80]);

  return (
    <section id="waitlist" className="min-h-screen relative flex items-center justify-center px-4 sm:px-6 py-20 overflow-hidden font-rational" style={{ backgroundColor: '#f4e2ed' }}>
      <BackgroundBeams />
      
      {/* Parallax decorative circles */}
      <motion.div 
        className="absolute top-1/4 right-10 w-[200px] h-[200px] rounded-full opacity-20 pointer-events-none"
        style={{ 
          background: 'radial-gradient(circle, hsl(321 44% 75%) 0%, transparent 70%)',
          y: decorY1,
        }}
      />
      <motion.div 
        className="absolute bottom-1/4 left-10 w-[180px] h-[180px] rounded-full opacity-15 pointer-events-none"
        style={{ 
          background: 'radial-gradient(circle, hsl(270 60% 80%) 0%, transparent 70%)',
          y: decorY2,
        }}
      />
      
      <div className="max-w-4xl mx-auto text-center relative z-10">
        <h2 className="text-4xl sm:text-5xl md:text-7xl font-black text-cow-dark mb-6 leading-tight">
          Join the Waitlist
        </h2>
        
        <p className="text-lg md:text-xl text-cow-dark/80 max-w-2xl mx-auto mb-12">
          Be among the first to experience the future of apprenticeship matching. 
          Swipe your way to your dream role and get notified when we launch.
        </p>
        
        <form onSubmit={handleSubmit} className="max-w-md mx-auto">
          <div className="flex flex-col sm:flex-row gap-4">
            <Input
              type="email"
              placeholder="your.email@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 h-12 bg-white/10 border-cow-dark/30 text-cow-dark placeholder:text-cow-dark/60 transition-all duration-300 focus:border-cow-blue focus:ring-cow-blue focus:scale-[1.02] focus:shadow-lg"
              style={{ transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)' }}
              disabled={isSubmitting}
            />
            <Button
              type="submit"
              disabled={isSubmitting}
              className="h-12 px-8 font-bold text-lg transition-all duration-300 hover:scale-105 hover:-translate-y-0.5 hover:shadow-lg active:scale-100"
              style={{ backgroundColor: '#d49ce9', color: '#42076d', transitionTimingFunction: 'cubic-bezier(0.34, 1.56, 0.64, 1)' }}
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
