import { useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { AppointmentSection } from './components/AppointmentSection';
import { ContactSection } from './components/ContactSection';
import { DoctorsSection } from './components/DoctorsSection';
import { FloatingWhatsAppButton } from './components/FloatingWhatsAppButton';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { GoogleReviewsSection } from './components/GoogleReviewsSection';
import { HeroSection } from './components/HeroSection';
import { LegalDocType, LegalModal } from './components/LegalModal';
import { Navbar } from './components/Navbar';
import { TreatmentsSection } from './components/TreatmentsSection';
import { VideoShowcaseSection } from './components/VideoShowcaseSection';
import { WhyBeyazdentSection } from './components/WhyBeyazdentSection';

export default function App() {
  const [preselectedTreatmentId, setPreselectedTreatmentId] = useState('');
  const [activeLegalDoc, setActiveLegalDoc] = useState<LegalDocType | null>(
    null
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFB] text-[#111827] overflow-x-clip">
      <Navbar />

      <main className="flex-1">
        <HeroSection />
        <VideoShowcaseSection />
        <AboutSection />
        <DoctorsSection />
        <TreatmentsSection
          onSelectTreatmentForAppointment={(treatmentId) =>
            setPreselectedTreatmentId(treatmentId)
          }
        />
        <WhyBeyazdentSection />
        <GallerySection />
        <GoogleReviewsSection />
        <AppointmentSection
          preselectedTreatmentId={preselectedTreatmentId}
          onOpenLegalModal={(doc) => setActiveLegalDoc(doc)}
        />
        <ContactSection />
      </main>

      <Footer onOpenLegalModal={(doc) => setActiveLegalDoc(doc)} />
      <FloatingWhatsAppButton />
      <LegalModal
        docType={activeLegalDoc}
        onClose={() => setActiveLegalDoc(null)}
      />
    </div>
  );
}
