"use client";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";

export default function Services() {
  const services = [
    {
      title: "Catering",
      description: `Enjoy fresh, seasonal flavors crafted with care. Our catering services offer a curated menu blending local and international cuisine, served in a warm and inviting setting.

Be it party spreads, barbecues, event catering, buffets, or simply wholesome home-style meals for large groups — we’ve got it all covered. Our chefs come highly recommended, even by internationally acclaimed Michelin-starred chefs.`,
    },
    {
      title: "Housekeeping",
      description: `Eternelle has round-the-clock caretakers who attend to housekeeping and daily errands with warmth and efficiency. The staff takes pride in ensuring that every guest’s needs are met with care, so that nothing feels amiss during your stay.`,
    },
  ];

  return (
    <section className='py-20 mt-70 bg-background text-foreground'>
      <div className='max-w-6xl mx-auto px-6'>
        <h2 className='text-3xl md:text-5xl font-semibold text-center mb-16'>
          Our Services
        </h2>

        <div className='grid gap-8 md:grid-cols-2'>
          {services.map((service, index) => (
            <Card
              key={index}
              className='shadow-lg hover:shadow-xl transition-shadow'
            >
              <CardHeader>
                <CardTitle>{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>{service.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
