import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-primary py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-12 h-12 bg-primary-foreground rounded-xl flex items-center justify-center text-2xl">
                🐄
              </div>
              <h3 className="text-2xl font-bold text-primary-foreground">
                The Milk Juggers
              </h3>
            </div>
            <p className="text-primary-foreground/80 leading-relaxed max-w-md">
              Revolutionizing job searching with smart matching technology. 
              Connect with your perfect career opportunity today.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-primary-foreground mb-4">Platform</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">For Job Seekers</a></li>
              <li><a href="#" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">For Employers</a></li>
              <li><a href="#" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">How It Works</a></li>
              <li><a href="#" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">Success Stories</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-primary-foreground mb-4">Contact</h4>
            <ul className="space-y-2">
              <li><a href="mailto:hello@milkjuggers.com" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">hello@milkjuggers.com</a></li>
              <li><a href="tel:+1-555-MILK-JOB" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">+1 (555) MILK-JOB</a></li>
              <li><span className="text-primary-foreground/80">San Francisco, CA</span></li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-primary-foreground/20 pt-8 flex flex-col md:flex-row items-center justify-between">
          <p className="text-primary-foreground/60 text-sm mb-4 md:mb-0">
            © 2024 The Milk Juggers. All rights reserved.
          </p>
          <div className="flex space-x-6">
            <a href="#" className="text-primary-foreground/60 hover:text-primary-foreground text-sm transition-colors">Privacy Policy</a>
            <a href="#" className="text-primary-foreground/60 hover:text-primary-foreground text-sm transition-colors">Terms of Service</a>
            <a href="#" className="text-primary-foreground/60 hover:text-primary-foreground text-sm transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;