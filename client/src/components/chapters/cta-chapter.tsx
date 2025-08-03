import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { insertContactSchema } from '@shared/schema';
import { apiRequest } from '@/lib/queryClient';
import { useToast } from '@/hooks/use-toast';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Mail, MessageCircle, Clock } from 'lucide-react';
import type { InsertContact } from '@shared/schema';
import { useLanguage } from '@/hooks/use-language';

export const CtaChapter = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const { t } = useLanguage();

  const form = useForm<InsertContact>({
    resolver: zodResolver(insertContactSchema),
    defaultValues: {
      name: '',
      email: '',
      message: '',
      phone: '',
      projectType: ''
    }
  });

  const createContactMutation = useMutation({
    mutationFn: async (data: InsertContact) => {
      const response = await apiRequest('POST', '/api/contacts', data);
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: t.formSuccessTitle,
        description: t.formSuccessDescription,
      });
      queryClient.invalidateQueries({ queryKey: ['/api/contacts'] });
      form.reset();
      setIsModalOpen(false);
    },
    onError: () => {
      toast({
        title: t.formErrorTitle,
        description: t.formErrorDescription,
        variant: 'destructive'
      });
    }
  });

  const onSubmit = (data: InsertContact) => {
    createContactMutation.mutate(data);
  };

  return (
    <section 
      id="chapter5" 
      className="chapter relative flex items-center justify-center overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, var(--rich-black) 0%, var(--charcoal) 25%, var(--cosmic) 50%, var(--electric) 75%, var(--amber) 100%)',
        backgroundSize: '300% 300%',
        animation: 'gradient-shift 15s ease infinite'
      }}
    >
      {/* Animated background layer */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          background: 'linear-gradient(135deg, var(--rich-black) 0%, var(--charcoal) 25%, var(--cosmic) 50%, var(--electric) 75%, var(--amber) 100%)',
          backgroundSize: '300% 300%',
          animation: 'gradient-shift 15s ease infinite',
          opacity: 0.9
        }}
      ></div>
      <div className="absolute inset-0 bg-black bg-opacity-30 z-1"></div>
      
      {/* Floating elements */}
      <div className="absolute top-20 right-20 w-40 h-40 bg-electric opacity-10 rounded-full animate-float z-2" style={{ animationDelay: '-2s' }}></div>
      <div className="absolute bottom-32 left-32 w-28 h-28 bg-amber opacity-15 animate-morph z-2" style={{ animationDelay: '-2s' }}></div>

      <div className="relative z-10 text-center max-w-5xl mx-auto px-6">
        <h2 className="text-5xl md:text-7xl font-bold mb-8 text-reveal" data-testid="cta-title">
          <span className="gradient-text">
            {t.ctaTitle}
          </span>
        </h2>
        
        <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto text-reveal" style={{ animationDelay: '0.3s' }}>
          {t.ctaSubtitle}
        </p>
        
        <div className="flex flex-col md:flex-row gap-6 justify-center items-center mb-16 text-reveal" style={{ animationDelay: '0.6s' }}>
          <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
            <DialogTrigger asChild>
              <button className="cta-energy relative px-12 py-6 text-xl font-bold rounded-2xl z-10 transform hover:scale-105 transition-transform" data-testid="button-start-mvp">
                <span className="relative z-10">{t.ctaButton}</span>
              </button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-md bg-charcoal border-gray-700">
              <DialogHeader>
                <DialogTitle className="text-electric">{t.formTitle}</DialogTitle>
              </DialogHeader>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>{t.formName}</FormLabel>
                        <FormControl>
                          <Input {...field} data-testid="input-name" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>{t.formEmail}</FormLabel>
                        <FormControl>
                          <Input type="email" {...field} data-testid="input-email" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>{t.formPhone}</FormLabel>
                        <FormControl>
                          <Input {...field} value={field.value || ''} data-testid="input-phone" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="projectType"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>{t.formProjectType}</FormLabel>
                        <FormControl>
                          <Input placeholder={t.formProjectTypePlaceholder} {...field} value={field.value || ''} data-testid="input-project-type" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>{t.formMessage}</FormLabel>
                        <FormControl>
                          <Textarea 
                            placeholder={t.formMessagePlaceholder}
                            className="h-24"
                            {...field} 
                            data-testid="textarea-message"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button 
                    type="submit" 
                    className="w-full bg-gradient-to-r from-electric to-amber hover:from-amber hover:to-electric"
                    disabled={createContactMutation.isPending}
                    data-testid="button-submit-contact"
                  >
                    {createContactMutation.isPending ? t.formSubmitting : t.formSubmit}
                  </Button>
                </form>
              </Form>
            </DialogContent>
          </Dialog>
          
        </div>
        
        {/* Contact info */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto text-reveal" style={{ animationDelay: '0.9s' }}>
          <a 
            href="mailto:info.kickmvp@gmail.com"
            className="glass-effect rounded-xl p-6 text-center transition-all duration-300 hover:scale-105 hover:bg-white/10 hover:border-electric/50 cursor-pointer group"
          >
            <Mail className="w-8 h-8 text-electric mb-4 mx-auto group-hover:scale-110 transition-transform" />
            <h3 className="font-semibold mb-2 group-hover:text-electric transition-colors">Email</h3>
            <p className="text-gray-400 group-hover:text-gray-300 transition-colors">info.kickmvp@gmail.com</p>
          </a>
          
          <a 
            href="https://t.me/kickmvp"
            target="_blank"
            rel="noopener noreferrer"
            className="glass-effect rounded-xl p-6 text-center transition-all duration-300 hover:scale-105 hover:bg-white/10 hover:border-amber/50 cursor-pointer group"
          >
            <MessageCircle className="w-8 h-8 text-amber mb-4 mx-auto group-hover:scale-110 transition-transform" />
            <h3 className="font-semibold mb-2 group-hover:text-amber transition-colors">Telegram</h3>
            <p className="text-gray-400 group-hover:text-gray-300 transition-colors">@kickmvp</p>
          </a>
          
        </div>
      </div>
    </section>
  );
};
