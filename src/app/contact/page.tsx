"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Metadata } from 'next';
import { Mail, Phone, MessageSquare, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";


const formSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  email: z.string().email({ message: "Please enter a valid email." }),
  message: z.string().min(10, { message: "Message must be at least 10 characters." }),
});

// This is a client page, so we can't export metadata directly.
// We'll set it in the layout or a parent server component if needed.
/*
export const metadata: Metadata = {
  title: 'Contact Us',
  description: 'Get in touch with Kalika Papers Hub. Contact Raj Dhonnat for orders and inquiries via phone, email, or WhatsApp.',
};
*/

export default function ContactPage() {
  const { toast } = useToast();
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values);
    toast({
      title: "Message Sent!",
      description: "Thank you for contacting us. We will get back to you shortly.",
    });
    form.reset();
  }
  
  return (
    <div className="container mx-auto px-4 md:px-6 py-12 md:py-20">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-headline font-bold tracking-tighter sm:text-5xl">Get in Touch</h1>
        <p className="mt-4 max-w-2xl mx-auto text-muted-foreground md:text-lg">
          We're here to help. Contact us for orders, inquiries, or any questions you may have.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-12">
        <div className="space-y-8">
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="font-headline">Contact Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <a href="tel:+917558369158" className="flex items-center gap-4 group">
                <Phone className="h-6 w-6 text-primary group-hover:scale-110 transition-transform" />
                <span className="text-foreground group-hover:text-primary transition-colors">+91 75583 69158</span>
              </a>
              <a href="mailto:rajdhonnar@gmail.com" className="flex items-center gap-4 group">
                <Mail className="h-6 w-6 text-primary group-hover:scale-110 transition-transform" />
                <span className="text-foreground group-hover:text-primary transition-colors">rajdhonnar@gmail.com</span>
              </a>
              <a href="https://wa.me/917558369158" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 group">
                <MessageSquare className="h-6 w-6 text-primary group-hover:scale-110 transition-transform" />
                <span className="text-foreground group-hover:text-primary transition-colors">Order on WhatsApp</span>
              </a>
               <div className="flex items-center gap-4">
                <MapPin className="h-6 w-6 text-primary" />
                <span className="text-foreground">Gala Number 4, Near Navjeevan Day School, Dubere Naka, Sinnar</span>
              </div>
            </CardContent>
          </Card>
        </div>

        <div>
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="font-headline">Send us a Message</CardTitle>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Name</FormLabel>
                        <FormControl>
                          <Input placeholder="Your Name" {...field} />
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
                        <FormLabel>Email</FormLabel>
                        <FormControl>
                          <Input placeholder="your.email@example.com" {...field} />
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
                        <FormLabel>Message</FormLabel>
                        <FormControl>
                          <Textarea placeholder="How can we help you today?" className="min-h-[120px]" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button type="submit" className="w-full bg-accent text-accent-foreground hover:bg-accent/90" disabled={form.formState.isSubmitting}>
                    {form.formState.isSubmitting ? "Sending..." : "Send Message"}
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
