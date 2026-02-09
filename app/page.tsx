"use client";

import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle, FileText } from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <div className="h-full flex flex-col">
      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-20 bg-linear-to-b rounded-b-3xl">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <motion.h1
                className="text-4xl sm:text-6xl font-bold tracking-tight bg-linear-to-r from-primary to-primary-foreground bg-clip-text text-transparent"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                Create Your Professional Resume in Minutes
              </motion.h1>

              <motion.p
                className="mt-6 text-xl text-muted-foreground"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                Stand out from the crowd with our ATS-friendly resume builder.
                Choose from professional templates and get hired faster.
              </motion.p>

              <motion.div
                className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
              >
                <Link href="/builder">
                  <Button size="lg" className="text-lg">
                    Build Your Resume Now
                    <ArrowRight className="ml-2 size-5" />
                  </Button>
                </Link>
                <Link href="/templates">
                  <Button size="lg" variant="outline" className="text-lg">
                    View Templates
                  </Button>
                </Link>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12">
              Why Choose Resumaze?
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  className="p-6 rounded-lg border bg-card"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <feature.icon className="size-12 text-primary mb-4" />
                  <h3 className="text-xl font-semibold mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="container mx-auto p-20 text-center rounded-3xl bg-primary/25">
          <h2 className="text-3xl font-bold mb-6">
            Ready to Build Your Professional Resume?
          </h2>
          <p className="text-xl text-muted-foreground mb-8">
            Join thousands of job seekers who have successfully landed their
            dream jobs
          </p>
          <Link href="/builder">
            <Button size="lg" className="text-lg">
              Get Started Now
              <ArrowRight className="ml-2 size-5" />
            </Button>
          </Link>
        </section>
      </main>

      <Footer />
    </div>
  );
}

const features = [
  {
    title: "ATS-Friendly Templates",
    description:
      "Our templates are designed to pass Applicant Tracking Systems and reach human recruiters.",
    icon: CheckCircle,
  },
  {
    title: "Easy to Use",
    description:
      "Simple step-by-step process with real-time preview to create your perfect resume.",
    icon: FileText,
  },
  {
    title: "AI-Powered Suggestions",
    description:
      "Get smart suggestions to improve your resume content and stand out.",
    icon: FileText,
  },
];
