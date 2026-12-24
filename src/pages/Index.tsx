import DocNowLogo from "@/components/DocNowLogo";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { Video, Shield, Clock, CheckCircle, LogOut, User } from "lucide-react";
import { useTranslation } from "react-i18next";
import { PatientInformationLinks } from "./PatientInformation";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import BookingAvailability from "@/components/BookingAvailability";
import { CONSULTATION_PRICE_AED } from "@/lib/booking-intake";
import doctorVideoCall from "@/assets/doctor-video-call.jpg";
import { useAccount } from "@/components/AccountProvider";
import { accountDestination } from "@/lib/account-access";
import { supabase } from "@/integrations/supabase/client";

const Index = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { user, access } = useAccount();

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate("/");
  };

  const getPortalLabel = () => {
    if (access === "doctor") return t("header.doctorDashboard", "Doctor portal");
    if (access === "admin") return t("header.adminPortal", "Admin portal");
    return t("header.myVisits", "My visits");
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <DocNowLogo />
            <div className="flex flex-wrap items-center gap-2">
              <LanguageSwitcher />
              {user ? (
                <>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => navigate(accountDestination(access || "patient"))}
                    className="font-medium gap-1.5 shadow-sm"
                  >
                    <User className="h-4 w-4 text-primary-ink" />
                    {getPortalLabel()}
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={handleLogout}
                    className="text-muted-foreground hover:text-foreground"
                  >
                    <LogOut className="h-4 w-4 me-1" />
                    {t("header.logout")}
                  </Button>
                </>
              ) : (
                <Button variant="ghost" size="sm" onClick={() => navigate("/auth?as=patient")}>
                  {t("header.login")}
                </Button>
              )}
            </div>
          </div>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-card py-16 md:py-24">
          <div className="container mx-auto px-4 relative">
            <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
              {/* Copy */}
              <div className="text-center lg:text-start order-2 lg:order-1">
                <BookingAvailability />
                <h1 className="mb-6 max-w-[16ch] font-bold leading-[1.1] tracking-tight max-lg:mx-auto lg:text-6xl lg:leading-[1.05]">
                  {t("hero.title")}
                </h1>
                <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
                  <Button
                    onClick={() => navigate("/registration")}
                    size="lg"
                    className="px-8 shadow-sm"
                  >
                    <Video aria-hidden="true" className="w-5 h-5" />
                    {t("hero.bookButton")}
                  </Button>
                </div>
                <p className="mt-3 text-sm text-muted-foreground">
                  {t("hero.bookingFee", { amount: CONSULTATION_PRICE_AED })}
                </p>
              </div>

              {/* Image */}
              <div className="relative order-1 lg:order-2">
                <div className="relative rounded-2xl overflow-hidden border border-border shadow-xl bg-card">
                  <img
                    src={doctorVideoCall}
                    alt=""
                    width={1280}
                    height={896}
                    className="w-full h-auto object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="bg-background py-16">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-[932px]">
              <div className="grid gap-4 md:grid-cols-3">
                <div className="rounded-lg border bg-card p-6">
                  <Video aria-hidden="true" className="mb-4 size-6 text-primary-ink" />
                  <h3 className="text-xl font-semibold mb-3">{t("features.videoConsultation.title")}</h3>
                  <p className="text-muted-foreground leading-relaxed">{t("features.videoConsultation.description")}</p>
                </div>

                <div className="rounded-lg border bg-card p-6">
                  <Shield aria-hidden="true" className="mb-4 size-6 text-primary-ink" />
                  <h3 className="text-xl font-semibold mb-3">{t("features.licensedDoctors.title")}</h3>
                  <p className="text-muted-foreground leading-relaxed">{t("features.licensedDoctors.description")}</p>
                </div>

                <div className="rounded-lg border bg-card p-6">
                  <Clock aria-hidden="true" className="mb-4 size-6 text-primary-ink" />
                  <h3 className="text-xl font-semibold mb-3">{t("features.quickAccess.title")}</h3>
                  <p className="text-muted-foreground leading-relaxed">{t("features.quickAccess.description")}</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* How it works */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto">
              <h2 className="mb-12 text-center text-2xl font-bold">{t("howItWorks.title")}</h2>

              <div className="space-y-8">
                <div className="flex gap-6">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 rounded-lg bg-card text-foreground flex items-center justify-center font-bold text-lg">
                      1
                    </div>
                  </div>
                  <div>
                    <h4 className="text-xl font-semibold mb-2">{t("howItWorks.step1.title")}</h4>
                    <p className="text-muted-foreground">{t("howItWorks.step1.description")}</p>
                  </div>
                </div>

                <div className="flex gap-6">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 rounded-lg bg-card text-foreground flex items-center justify-center font-bold text-lg">
                      2
                    </div>
                  </div>
                  <div>
                    <h4 className="text-xl font-semibold mb-2">{t("howItWorks.step2.title")}</h4>
                    <p className="text-muted-foreground">{t("howItWorks.step2.description")}</p>
                  </div>
                </div>

                <div className="flex gap-6">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 rounded-lg bg-card text-foreground flex items-center justify-center font-bold text-lg">
                      3
                    </div>
                  </div>
                  <div>
                    <h4 className="text-xl font-semibold mb-2">{t("howItWorks.step3.title")}</h4>
                    <p className="text-muted-foreground">{t("howItWorks.step3.description")}</p>
                  </div>
                </div>
              </div>

              <div className="mt-12 p-6 bg-accent/50 rounded-xl border border-primary/20">
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-primary-ink flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold mb-2">{t("howItWorks.security.title")}</h4>
                    <p className="text-sm text-muted-foreground">{t("howItWorks.security.description")}</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 text-center">
                <Button onClick={() => navigate("/registration")} variant="outline" size="lg">
                  {t("howItWorks.getStarted")}
                </Button>
              </div>
            </div>
          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="border-t bg-card py-8">
        <div className="container mx-auto px-4">
          <div className="text-center text-sm text-muted-foreground">
            <p>{t("footer.copyright")}</p>
            <PatientInformationLinks />
            <p className="mt-2 flex flex-wrap items-center justify-center gap-x-2">
              {t("footer.tagline")
                .split("•")
                .map((part: string, i: number, arr: string[]) => (
                  <span key={i} className="flex items-center gap-x-2">
                    <span>{part.trim()}</span>
                    {i < arr.length - 1 && <span aria-hidden>•</span>}
                  </span>
                ))}
              <span aria-hidden>•</span>
              <button
                onClick={() => navigate("/auth?as=doctor")}
                className="hover:text-primary-ink underline-offset-4 hover:underline transition-colors"
              >
                {t("header.doctorPortal")}
              </button>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
