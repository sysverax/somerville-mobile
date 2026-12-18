"use client";

import { useState } from "react";
import { PRIMARY_PHONE, SHOP_PHONES } from "@/src/lib/shopPhones";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Clock, Send, CheckCircle } from "lucide-react";
import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";
import { Textarea } from "@/src/components/ui/textarea";
import { Label } from "@/src/components/ui/label";
import { useToast } from "@/src/hooks/use-toast";
import Layout from "@/src/components/layout/Layout";
import { link } from "fs";

const ContactPage = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setIsSubmitting(false);
    setIsSubmitted(true);
    toast({
      title: "Message Sent!",
      description: "We'll get back to you as soon as possible.",
    });
  };

  const contactInfo = [
    {
      icon: Phone,
      title: "Phone",
      content: (
        <>
          {SHOP_PHONES.map((phone, i) => (
            <span key={phone.label}>
              {i > 0 && <br />}
              {phone.label}: {phone.display}
            </span>
          ))}
        </>
      ),
      link: PRIMARY_PHONE.href,
    },
    {
      icon: Mail,
      title: "Email",
      content:
        process.env.NEXT_PUBLIC_SHOP_EMAIL || "info@somervillemobile.com.au",
      link: `mailto:${process.env.NEXT_PUBLIC_SHOP_EMAIL || "info@somervillemobile.com.au"}`,
    },
    {
      icon: MapPin,
      title: "Address",
      content: (
        <>
          {process.env.NEXT_PUBLIC_SHOP_ADDRESS ||
            "Shop 14, 49 Eramosa Road West, Somerville, VIC 3912"}
        </>
      ),
      // link: `https://maps.google.com/?q=${encodeURIComponent(
      //   process.env.NEXT_PUBLIC_SHOP_ADDRESS ||
      //     "Shop 14, 49 Eramosa Road West, Somerville, VIC 3912",
      // )}`,
      link:
        process.env.NEXT_PUBLIC_SHOP_LOCATION_URL ||
        "https://maps.google.com/?q=Shop+14,+49+Eramosa+Road+West,+Somerville+VIC+3912",
    },
  ];

  const businessHours = [
    { day: "Monday", hours: "10:00 AM – 5:00 PM" },
    { day: "Tuesday", hours: "10:00 AM – 5:00 PM" },
    { day: "Wednesday", hours: "10:00 AM – 5:00 PM" },
    { day: "Thursday", hours: "10:00 AM – 5:00 PM" },
    { day: "Friday", hours: "10:00 AM – 5:00 PM" },
    { day: "Saturday", hours: "10:30 AM – 3:30 PM" },
    { day: "Sunday", hours: "11:00 AM – 2:30 PM" },
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative pt-20 pb-12 md:pb-10 lg:pb-20  overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-background" />
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl mx-auto text-center"
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Get in <span className="text-primary">Touch</span>
            </h1>
            <p className="text-xl text-muted-foreground">
              Have a question, need a repair quote, or want to book an
              appointment? <br />
              We're here to help. Reach out to us using any of the methods
              below.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-0 sm:py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {contactInfo.map((info, index) => (
              <motion.a
                key={info.title}
                href={info.link}
                target={info.title === "Address" ? "_blank" : undefined}
                rel={
                  info.title === "Address" ? "noopener noreferrer" : undefined
                }
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="flex items-start gap-4 p-6 rounded-2xl bg-card border border-border/50 hover:border-primary/30 transition-colors group"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                  <info.icon className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-bold mb-1">{info.title}</h3>
                  <p className="text-muted-foreground text-sm">
                    {info.content}
                  </p>
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <h2 className="text-2xl font-bold mb-6">Send Us a Message</h2>

              {isSubmitted ? (
                <div className="bg-card rounded-2xl border border-border/50 p-12 text-center">
                  <div className="w-16 h-16 rounded-full bg-green-500/10 flex items-center justify-center mx-auto mb-6">
                    <CheckCircle className="h-8 w-8 text-green-500" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">Thank You!</h3>
                  <p className="text-muted-foreground mb-6">
                    Your message has been sent successfully. We'll get back to
                    you as soon as possible.
                  </p>
                  <Button
                    onClick={() => {
                      setIsSubmitted(false);
                      setFormData({
                        name: "",
                        email: "",
                        phone: "",
                        message: "",
                      });
                    }}
                  >
                    Send Another Message
                  </Button>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="bg-card rounded-2xl border border-border/50 p-8 space-y-6"
                >
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name *</Label>
                    <Input
                      id="name"
                      name="name"
                      placeholder="Enter your name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address *</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="Enter your email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      placeholder="Enter your phone number"
                      value={formData.phone}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message">Message *</Label>
                    <Textarea
                      id="message"
                      name="message"
                      placeholder="How can we help you?"
                      rows={5}
                      value={formData.message}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    className="w-full gap-2"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      "Sending..."
                    ) : (
                      <>
                        <Send className="h-4 w-4" />
                        Send Message
                      </>
                    )}
                  </Button>

                  <p className="text-xs text-muted-foreground text-center">
                    By submitting this form, you agree to our{" "}
                    <a href="/privacy" className="text-primary hover:underline">
                      Privacy Policy
                    </a>
                    .
                  </p>
                </form>
              )}
            </motion.div>

            {/* Business Hours & Map */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-8"
            >
              {/* Business Hours */}
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Clock className="h-5 w-5 text-primary" />
                  </div>
                  <h2 className="text-2xl font-bold">Business Hours</h2>
                </div>
                <div className="bg-card rounded-2xl border border-border/50 p-6">
                  <div className="space-y-3">
                    {businessHours.map((item) => (
                      <div
                        key={item.day}
                        className="flex justify-between items-center"
                      >
                        <span className="text-foreground">{item.day}</span>
                        <span
                          className={
                            item.hours === "Closed"
                              ? "text-muted-foreground"
                              : "text-primary font-medium"
                          }
                        >
                          {item.hours}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Location */}
              <div id="find-us" className="scroll-mt-24">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <MapPin className="h-5 w-5 text-primary" />
                  </div>
                  <h2 className="text-2xl font-bold">Find Us</h2>
                </div>
                <div className="bg-card rounded-2xl border border-border/50 overflow-hidden">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3143.0839458047!2d145.17085!3d-38.2264!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6ad5db0e30a0a00f%3A0x7dc12e0c0c0c0c0!2s49%20Eramosa%20Rd%20W%2C%20Somerville%20VIC%203912!5e0!3m2!1sen!2sau!4v1707360000000!5m2!1sen!2sau"
                    width="100%"
                    height="300"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Somerville Mobile Location"
                    className="grayscale hover:grayscale-0 transition-all duration-500"
                  />
                  <div className="p-4">
                    <p className="text-sm text-muted-foreground">
                      Shop 14, <br />
                      49 Eramosa Road West,
                      <br />
                      Somerville, VIC 3912
                    </p>
                    <a
                      href="https://maps.google.com/?q=Shop+14,+49+Eramosa+Road+West,+Somerville+VIC+3912"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-primary hover:underline mt-2 inline-block"
                    >
                      Get Directions →
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-secondary/20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl mx-auto text-center"
          >
            <h2 className="text-3xl font-bold mb-4">Need an Urgent Repair?</h2>
            <p className="text-muted-foreground mb-6">
              Book an appointment online or call us directly for same-day
              service.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button
                size="lg"
                className="bg-gradient-primary hover:opacity-90 text-primary-foreground"
                asChild
              >
                <a href="/booking">Book Appointment</a>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <a href={PRIMARY_PHONE.href}>Call Now</a>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default ContactPage;
