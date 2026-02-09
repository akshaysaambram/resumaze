import { Footer } from "@/components/footer";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";

export default function AboutPage() {
  return (
    <div className="h-full flex flex-col">
      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-20 rounded-b-3xl">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl font-bold mb-6">About Resumaze</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              We're on a mission to help job seekers create professional resumes
              that stand out and get them hired.
            </p>
          </div>
        </section>

        {/* Story Section */}
        <section className="py-20">
          <div className="container mx-auto max-w-3xl text-center px-4">
            <h2 className="text-3xl font-bold mb-6">Our Story</h2>
            <p className="text-muted-foreground mb-4">
              Founded in 2026, Resumaze is an open-source platform born from a
              simple observation: creating a professional resume shouldn't be
              complicated or time-consuming.
            </p>
            <p className="text-muted-foreground">
              Today, we've helped thousands of job seekers land their dream
              jobs, and we're just getting started.
            </p>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-20">
          <div className="container mx-auto px-4 max-w-3xl">
            <h2 className="text-3xl font-bold text-center mb-12">
              Frequently Asked Questions
            </h2>
            <Accordion type="single" collapsible>
              {faqs.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`}>
                  <AccordionTrigger>{faq.question}</AccordionTrigger>
                  <AccordionContent>{faq.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 mx-20 rounded-3xl bg-primary/25">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-6">
              Ready to Build Your Professional Resume?
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Join thousands of successful job seekers who trust Resumaze
            </p>
            <Button size="lg" className="text-lg">
              Start Building Now
            </Button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

const faqs = [
  {
    question: "How does Resumaze work?",
    answer:
      "Resumaze provides an intuitive step-by-step process to create your resume. Simply fill in your information, choose a template, and download your professionally formatted resume.",
  },
  {
    question: "Are the templates ATS-friendly?",
    answer:
      "Yes, all our templates are designed to be ATS (Applicant Tracking System) friendly, ensuring your resume gets past automated screening systems.",
  },
  {
    question: "Can I create multiple resumes?",
    answer:
      "Yes, you can create multiple versions of your resume to tailor them for different job applications.",
  },
  {
    question: "What format can I download my resume in?",
    answer:
      "You can download your resume in PDF format, which is the most widely accepted format for job applications.",
  },
  {
    question: "Is my information secure?",
    answer:
      "Yes, we do not store your data on our servers. Your information is stored locally in your browser, and we never share it with third parties.",
  },
];
