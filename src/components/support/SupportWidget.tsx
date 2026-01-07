import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  X,
  Send,
  Mail,
  Phone,
  MessageCircle,
  HelpCircle,
  Clock,
  CheckCircle2
} from "lucide-react";
import { toast } from "sonner";

interface SupportWidgetProps {
  onClose: () => void;
}

export const SupportWidget = ({ onClose }: SupportWidgetProps) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Construct mailto link with form data
    const mailtoLink = `mailto:faas.mechdesign@gmail.com?subject=${encodeURIComponent(formData.subject)}&body=${encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    )}`;

    // Open default mail client
    window.open(mailtoLink); // or window.location.href = mailtoLink;

    toast.success("Opening your email client...", {
      description: "Please send the generated email to submit your request.",
    });

    setFormData({ name: "", email: "", subject: "", message: "" });
    setIsSubmitting(false);
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const faqs = [
    {
      question: "How do I create a new portfolio?",
      answer: "Navigate to 'My Portfolios' and click the 'Create New Portfolio' button. Choose a template or start from scratch.",
    },
    {
      question: "Can I customize templates?",
      answer: "Yes! All templates are fully customizable. You can modify colors, fonts, layouts, and content to match your style.",
    },
    {
      question: "How do I publish my portfolio?",
      answer: "Once you're happy with your portfolio, click the 'Publish' button. You'll get a unique URL to share with others.",
    },
    {
      question: "Is my data secure?",
      answer: "Absolutely. We use industry-standard encryption and security practices to protect your data.",
    },
    {
      question: "Can I export my portfolio?",
      answer: "Yes, you can export your portfolio as HTML/CSS or PDF from the portfolio settings menu.",
    },
  ];

  return (
    <Card className="fixed bottom-4 right-4 w-96 h-[600px] flex flex-col shadow-2xl z-50 border-2">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b bg-gradient-to-r from-primary/10 to-primary/5">
        <div className="flex items-center gap-2">
          <div className="relative">
            <MessageCircle className="w-5 h-5 text-primary" />
            <span className="absolute -top-1 -right-1 w-2 h-2 bg-green-500 rounded-full animate-pulse" />
          </div>
          <div>
            <h3 className="font-semibold">24/7 Support</h3>
            <p className="text-xs text-muted-foreground flex items-center gap-1">
              <Clock className="w-3 h-3" />
              Always available
            </p>
          </div>
        </div>
        <Button
          variant="ghost"
          size="icon"
          onClick={onClose}
          className="hover:bg-primary/10"
        >
          <X className="w-4 h-4" />
        </Button>
      </div>

      {/* Content */}
      <Tabs defaultValue="contact" className="flex-1 flex flex-col">
        <TabsList className="grid w-full grid-cols-2 mx-4 mt-4">
          <TabsTrigger value="contact">Contact</TabsTrigger>
          <TabsTrigger value="faq">FAQ</TabsTrigger>
        </TabsList>

        <TabsContent value="contact" className="flex-1 mt-0">
          <ScrollArea className="h-[calc(600px-180px)] p-4">
            <div className="space-y-4">
              {/* Quick Contact Options */}
              <div className="space-y-2">
                <h4 className="text-sm font-semibold">Quick Contact</h4>
                <div className="grid grid-cols-2 gap-2">
                  <Button
                    variant="outline"
                    className="w-full justify-start"
                    onClick={() => window.open(
                      "https://wa.me/919884118812?text=Hello%2C%20I%20need%20support%20with%20the%20Portfolio%20Builder.",
                      "_blank"
                    )}
                  >
                    <MessageCircle className="w-4 h-4 mr-2 text-green-600" />
                    WhatsApp
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full justify-start"
                    onClick={() => window.open(
                      "mailto:faas.mechdesign@gmail.com?subject=Portfolio%20Support%20Request&body=Hello%2C%0D%0A%0D%0AI%20need%20assistance%20with%3A%20"
                    )}
                  >
                    <Mail className="w-4 h-4 mr-2" />
                    Email
                  </Button>
                </div>
              </div>

              {/* Contact Info */}
              <div className="bg-muted/50 rounded-lg p-3 space-y-2">
                <div className="flex items-center gap-2 text-sm">
                  <Mail className="w-4 h-4 text-primary" />
                  <span>faas.mechdesign@gmail.com</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Phone className="w-4 h-4 text-primary" />
                  <span>+91 98841 18812</span>
                </div>
              </div>

              {/* Contact Form */}
              <div className="space-y-2">
                <h4 className="text-sm font-semibold">Send us a message</h4>
                <form onSubmit={handleSubmit} className="space-y-3">
                  <Input
                    name="name"
                    placeholder="Your Name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                  />
                  <Input
                    name="email"
                    type="email"
                    placeholder="Your Email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                  />
                  <Input
                    name="subject"
                    placeholder="Subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    required
                  />
                  <Textarea
                    name="message"
                    placeholder="How can we help you?"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows={4}
                    required
                  />
                  <Button
                    type="submit"
                    className="w-full"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      "Sending..."
                    ) : (
                      <>
                        <Send className="w-4 h-4 mr-2" />
                        Send Message
                      </>
                    )}
                  </Button>
                </form>
              </div>
            </div>
          </ScrollArea>
        </TabsContent>

        <TabsContent value="faq" className="flex-1 mt-0">
          <ScrollArea className="h-[calc(600px-180px)] p-4">
            <div className="space-y-4">
              <div className="flex items-center gap-2 mb-4">
                <HelpCircle className="w-5 h-5 text-primary" />
                <h4 className="font-semibold">Frequently Asked Questions</h4>
              </div>
              {faqs.map((faq, index) => (
                <div
                  key={index}
                  className="bg-muted/30 rounded-lg p-3 space-y-2"
                >
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                    <div className="space-y-1">
                      <p className="font-medium text-sm">{faq.question}</p>
                      <p className="text-sm text-muted-foreground">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>
        </TabsContent>
      </Tabs>

      {/* Footer */}
      <div className="p-3 border-t bg-muted/30">
        <p className="text-xs text-center text-muted-foreground">
          We typically respond within 24 hours
        </p>
      </div>
    </Card>
  );
};
