import React, { lazy, Suspense } from 'react';
import { Helmet } from 'react-helmet-async';

// Main Components
import Hero from '../../components/home/Hero';
import TrustBar from '../../components/home/TrustBar';
import WhyChooseUs from '../../components/home/WhyChooseUs';
import Categories from '../../components/home/Categories';
import HowItWorks from '../../components/home/HowItWorks';
import RecommendationPreview from '../../components/home/RecommendationPreview';
import RoadmapPreview from '../../components/home/RoadmapPreview';
import JobsPreview from '../../components/home/JobsPreview';
import Metrics from '../../components/home/Metrics';
import Testimonials from '../../components/home/Testimonials';
import FAQ from '../../components/home/FAQ';
import FinalCTA from '../../components/home/FinalCTA';

export default function Home() {
  return (
    <>
      <Helmet>
        <title>CareerSarthi | AI Career Guidance for Students</title>
        <meta name="description" content="Get free AI-powered career guidance, personalized recommendations, roadmaps, salary insights, and jobs designed for students in India." />
        <meta property="og:title" content="CareerSarthi | Find Your Path with AI" />
        <meta property="og:description" content="AI career guidance for the next generation of professionals in India." />
      </Helmet>

      <div className="flex flex-col w-full">
        <Hero />
        <TrustBar />
        <WhyChooseUs />
        <Categories />
        <HowItWorks />
        <RecommendationPreview />
        <Metrics />
        <RoadmapPreview />
        <JobsPreview />
        <Testimonials />
        <FAQ />
        <FinalCTA />
      </div>
    </>
  );
}
